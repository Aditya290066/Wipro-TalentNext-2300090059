package com.dreamit.eligibility.controller;

import com.dreamit.eligibility.entity.EligibilityCriteria;
import com.dreamit.eligibility.repository.EligibilityCriteriaRepository;
import com.dreamit.eligibility.service.EligibilityEvaluationService;
import com.dreamit.eligibility.service.EligibilityEvaluationService.EligibilityResult;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.*;

@RestController
public class EligibilityController {

    private final EligibilityCriteriaRepository criteriaRepo;
    private final EligibilityEvaluationService evalService;
    private final String internalSecret;

    public EligibilityController(
            EligibilityCriteriaRepository criteriaRepo,
            EligibilityEvaluationService evalService,
            @Value("${dreamit.internal-secret}") String internalSecret
    ) {
        this.criteriaRepo = criteriaRepo;
        this.evalService = evalService;
        this.internalSecret = internalSecret;
    }

    public record CriteriaRequest(
            @NotNull Long driveId,
            @NotNull @DecimalMin("0.0") @DecimalMax("10.0") BigDecimal minimumCgpa,
            @DecimalMin("0.0") @DecimalMax("100.0") BigDecimal minimumTenthPercentage,
            @DecimalMin("0.0") @DecimalMax("100.0") BigDecimal minimumTwelfthPercentage,
            @Min(0) int maximumActiveBacklogs,
            List<String> eligibleDepartments,
            List<Integer> eligibleGraduationYears,
            List<String> requiredSkills,
            boolean academicVerificationRequired
    ) {}

    @PostMapping("/api/eligibility/criteria")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public ResponseEntity<EligibilityCriteria> createOrUpdate(@Valid @RequestBody CriteriaRequest req) {
        EligibilityCriteria c = criteriaRepo.findByDriveId(req.driveId()).orElseGet(EligibilityCriteria::new);
        apply(c, req);
        return ResponseEntity.status(HttpStatus.CREATED).body(criteriaRepo.save(c));
    }

    @PutMapping("/api/eligibility/criteria/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public EligibilityCriteria update(@PathVariable Long id, @Valid @RequestBody CriteriaRequest req) {
        EligibilityCriteria c = criteriaRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Eligibility criteria not found."));
        apply(c, req);
        return criteriaRepo.save(c);
    }

    @GetMapping("/api/eligibility/criteria/drive/{driveId}")
    public EligibilityCriteria getByDrive(@PathVariable Long driveId) {
        return criteriaRepo.findByDriveId(driveId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No eligibility criteria for drive."));
    }

    @GetMapping("/api/eligibility/{studentId}/{driveId}")
    public EligibilityResult check(@PathVariable Long studentId, @PathVariable Long driveId) {
        return evalService.evaluate(studentId, driveId);
    }

    @GetMapping("/api/eligibility/drive/{driveId}/students")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public Map<String, Object> eligibleStudents(@PathVariable Long driveId) {
        EligibilityCriteria c = getByDrive(driveId);
        List<Map<String, Object>> all = evalService.fetchAllStudentsSafely();
        List<EligibilityResult> eligible = new ArrayList<>();
        List<EligibilityResult> ineligible = new ArrayList<>();
        for (Map<String, Object> stu : all) {
            Long id = stu.get("id") instanceof Number n ? n.longValue() : -1L;
            EligibilityResult res = evalService.evaluateStudentMap(id, driveId, stu, c);
            if (res.eligible()) eligible.add(res); else ineligible.add(res);
        }
        double pct = all.isEmpty() ? 0.0 : Math.round((eligible.size() * 1000.0) / all.size()) / 10.0;
        return Map.of(
                "totalStudents", all.size(),
                "eligibleCount", eligible.size(),
                "ineligibleCount", ineligible.size(),
                "eligibilityPercentage", pct,
                "eligible", eligible,
                "ineligible", ineligible
        );
    }

    @GetMapping("/internal/eligibility/{studentId}/{driveId}")
    public EligibilityResult internalCheck(
            @RequestHeader(value = "X-Internal-Secret", required = false) String secret,
            @PathVariable Long studentId,
            @PathVariable Long driveId
    ) {
        if (!internalSecret.equals(secret)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Forbidden internal endpoint.");
        }
        return evalService.evaluate(studentId, driveId);
    }

    private void apply(EligibilityCriteria c, CriteriaRequest req) {
        c.setDriveId(req.driveId());
        c.setMinimumCgpa(req.minimumCgpa());
        c.setMinimumTenthPercentage(req.minimumTenthPercentage() == null ? BigDecimal.ZERO : req.minimumTenthPercentage());
        c.setMinimumTwelfthPercentage(req.minimumTwelfthPercentage() == null ? BigDecimal.ZERO : req.minimumTwelfthPercentage());
        c.setMaximumActiveBacklogs(req.maximumActiveBacklogs());
        c.setEligibleDepartmentsCsv(req.eligibleDepartments() == null ? "" : String.join(",", req.eligibleDepartments()));
        c.setEligibleGraduationYearsCsv(req.eligibleGraduationYears() == null ? "" : String.join(",", req.eligibleGraduationYears().stream().map(String::valueOf).toList()));
        c.setRequiredSkillsCsv(req.requiredSkills() == null ? "" : String.join(",", req.requiredSkills()));
        c.setAcademicVerificationRequired(req.academicVerificationRequired());
    }
}
