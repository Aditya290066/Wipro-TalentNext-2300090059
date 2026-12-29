package com.dreamit.eligibility.service;

import com.dreamit.eligibility.client.StudentClient;
import com.dreamit.eligibility.entity.EligibilityCriteria;
import com.dreamit.eligibility.repository.EligibilityCriteriaRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.*;

@Service
public class EligibilityEvaluationService {

    private static final Logger log = LoggerFactory.getLogger(EligibilityEvaluationService.class);

    private final EligibilityCriteriaRepository criteriaRepo;
    private final StudentClient studentClient;
    private final String internalSecret;

    public EligibilityEvaluationService(
            EligibilityCriteriaRepository criteriaRepo,
            StudentClient studentClient,
            @Value("${dreamit.internal-secret}") String internalSecret
    ) {
        this.criteriaRepo = criteriaRepo;
        this.studentClient = studentClient;
        this.internalSecret = internalSecret;
    }

    public record CriterionCheck(String criterion, Object required, Object actual, boolean passed) {}
    public record EligibilityResult(Long studentId, Long driveId, boolean eligible, List<String> reasons, List<CriterionCheck> checks) {}

    @CircuitBreaker(name = "studentServiceCB", fallbackMethod = "studentFallback")
    public Map<String, Object> fetchStudentSafely(Long studentId) {
        return studentClient.getStudent(internalSecret, studentId);
    }

    @SuppressWarnings("unused")
    private Map<String, Object> studentFallback(Long studentId, Throwable ex) {
        log.error("Circuit breaker fallback triggered for StudentService studentId={}: {}", studentId, ex.getMessage());
        throw new ResponseStatusException(
                HttpStatus.SERVICE_UNAVAILABLE,
                "StudentService is temporarily unavailable. Eligibility cannot be verified right now — please retry shortly."
        );
    }

    @CircuitBreaker(name = "studentServiceCB", fallbackMethod = "listStudentsFallback")
    public List<Map<String, Object>> fetchAllStudentsSafely() {
        return studentClient.listAllStudents(internalSecret);
    }

    @SuppressWarnings("unused")
    private List<Map<String, Object>> listStudentsFallback(Throwable ex) {
        log.error("Circuit breaker fallback triggered for StudentService listAll: {}", ex.getMessage());
        throw new ResponseStatusException(
                HttpStatus.SERVICE_UNAVAILABLE,
                "StudentService is temporarily unavailable. Please try again later."
        );
    }

    public EligibilityResult evaluate(Long studentId, Long driveId) {
        EligibilityCriteria criteria = criteriaRepo.findByDriveId(driveId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Eligibility criteria not configured for this drive."));
        Map<String, Object> student = fetchStudentSafely(studentId);
        return evaluateStudentMap(studentId, driveId, student, criteria);
    }

    @SuppressWarnings("unchecked")
    public EligibilityResult evaluateStudentMap(Long studentId, Long driveId, Map<String, Object> student, EligibilityCriteria c) {
        Map<String, Object> acad = (Map<String, Object>) student.getOrDefault("academics", Map.of());
        List<String> reasons = new ArrayList<>();
        List<CriterionCheck> checks = new ArrayList<>();

        BigDecimal cgpa = toDecimal(acad.get("cgpa"));
        boolean cgpaPass = cgpa.compareTo(c.getMinimumCgpa()) >= 0;
        checks.add(new CriterionCheck("CGPA", c.getMinimumCgpa(), cgpa, cgpaPass));
        if (!cgpaPass) reasons.add("Minimum required CGPA is " + c.getMinimumCgpa() + ", but student CGPA is " + cgpa);

        BigDecimal tenth = toDecimal(acad.get("tenthPercentage"));
        boolean tenthPass = tenth.compareTo(c.getMinimumTenthPercentage()) >= 0;
        checks.add(new CriterionCheck("10th Percentage", c.getMinimumTenthPercentage(), tenth, tenthPass));
        if (!tenthPass) reasons.add("10th percentage (" + tenth + "%) is below minimum " + c.getMinimumTenthPercentage() + "%.");

        BigDecimal twelfth = toDecimal(acad.get("twelfthPercentage"));
        boolean twelfthPass = twelfth.compareTo(c.getMinimumTwelfthPercentage()) >= 0;
        checks.add(new CriterionCheck("12th Percentage", c.getMinimumTwelfthPercentage(), twelfth, twelfthPass));
        if (!twelfthPass) reasons.add("12th percentage (" + twelfth + "%) is below minimum " + c.getMinimumTwelfthPercentage() + "%.");

        int backlogs = acad.get("activeBacklogs") instanceof Number n ? n.intValue() : 0;
        boolean backlogPass = backlogs <= c.getMaximumActiveBacklogs();
        checks.add(new CriterionCheck("Active Backlogs", c.getMaximumActiveBacklogs(), backlogs, backlogPass));
        if (!backlogPass) reasons.add("Active backlogs (" + backlogs + ") exceed maximum allowed (" + c.getMaximumActiveBacklogs() + ").");

        String dept = String.valueOf(student.getOrDefault("department", ""));
        List<String> allowedDepts = splitCsv(c.getEligibleDepartmentsCsv());
        boolean deptPass = allowedDepts.isEmpty() || allowedDepts.stream().anyMatch(d -> d.equalsIgnoreCase(dept));
        checks.add(new CriterionCheck("Department", allowedDepts.isEmpty() ? "ALL" : allowedDepts, dept, deptPass));
        if (!deptPass) reasons.add("Department (" + dept + ") is not eligible. Allowed: " + allowedDepts);

        Integer gradYear = student.get("graduationYear") instanceof Number n ? n.intValue() : null;
        List<String> allowedYears = splitCsv(c.getEligibleGraduationYearsCsv());
        boolean yearPass = allowedYears.isEmpty() || (gradYear != null && allowedYears.contains(String.valueOf(gradYear)));
        checks.add(new CriterionCheck("Graduation Year", allowedYears.isEmpty() ? "ALL" : allowedYears, gradYear, yearPass));
        if (!yearPass) reasons.add("Graduation year (" + gradYear + ") is not eligible. Allowed: " + allowedYears);

        if (c.isAcademicVerificationRequired()) {
            String verif = String.valueOf(acad.getOrDefault("verificationStatus", "PENDING"));
            boolean verifPass = "VERIFIED".equalsIgnoreCase(verif);
            checks.add(new CriterionCheck("Academic Verification", "VERIFIED", verif, verifPass));
            if (!verifPass) reasons.add("Academic records must be verified (current status: " + verif + ").");
        }

        List<String> requiredSkills = splitCsv(c.getRequiredSkillsCsv());
        if (!requiredSkills.isEmpty()) {
            List<String> studentSkills = ((List<String>) student.getOrDefault("technicalSkills", List.of()))
                    .stream().map(s -> s.trim().toLowerCase()).toList();
            List<String> missing = requiredSkills.stream().filter(req -> !studentSkills.contains(req.toLowerCase())).toList();
            boolean skillPass = missing.isEmpty();
            checks.add(new CriterionCheck("Required Skills", requiredSkills, skillPass ? "All matched" : "Missing: " + missing, skillPass));
            if (!skillPass) reasons.add("Missing required skill(s): " + missing);
        }

        return new EligibilityResult(studentId, driveId, reasons.isEmpty(), reasons, checks);
    }

    private BigDecimal toDecimal(Object val) {
        if (val == null) return BigDecimal.ZERO;
        if (val instanceof BigDecimal bd) return bd;
        return new BigDecimal(String.valueOf(val));
    }

    private List<String> splitCsv(String csv) {
        if (csv == null || csv.isBlank()) return List.of();
        return Arrays.stream(csv.split(",")).map(String::trim).filter(s -> !s.isEmpty()).toList();
    }
}
