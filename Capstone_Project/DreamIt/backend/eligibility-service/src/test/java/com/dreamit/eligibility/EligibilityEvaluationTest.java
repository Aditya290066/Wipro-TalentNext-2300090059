package com.dreamit.eligibility;

import com.dreamit.eligibility.entity.EligibilityCriteria;
import com.dreamit.eligibility.service.EligibilityEvaluationService;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class EligibilityEvaluationTest {

    private final EligibilityEvaluationService service = new EligibilityEvaluationService(null, null, "test-secret");

    private EligibilityCriteria criteria7() {
        EligibilityCriteria c = new EligibilityCriteria();
        c.setDriveId(201L);
        c.setMinimumCgpa(new BigDecimal("7.00"));
        c.setMinimumTenthPercentage(new BigDecimal("60.00"));
        c.setMinimumTwelfthPercentage(new BigDecimal("60.00"));
        c.setMaximumActiveBacklogs(0);
        c.setEligibleDepartmentsCsv("CSE,IT");
        c.setEligibleGraduationYearsCsv("2027");
        c.setAcademicVerificationRequired(true);
        return c;
    }

    private Map<String, Object> student(String cgpa, String dept, int backlogs, String verif) {
        return Map.of(
                "id", 101L,
                "department", dept,
                "graduationYear", 2027,
                "technicalSkills", List.of("Java", "SQL"),
                "academics", Map.of(
                        "cgpa", new BigDecimal(cgpa),
                        "tenthPercentage", new BigDecimal("85.00"),
                        "twelfthPercentage", new BigDecimal("82.00"),
                        "activeBacklogs", backlogs,
                        "verificationStatus", verif
                )
        );
    }

    @Test
    void exactBoundarySevenPointZeroIsEligible() {
        var res = service.evaluateStudentMap(101L, 201L, student("7.00", "CSE", 0, "VERIFIED"), criteria7());
        assertTrue(res.eligible());
        assertTrue(res.reasons().isEmpty());
    }

    @Test
    void sixPointFiveIsRejectedWithReason() {
        var res = service.evaluateStudentMap(102L, 201L, student("6.50", "IT", 0, "VERIFIED"), criteria7());
        assertFalse(res.eligible());
        assertTrue(res.reasons().stream().anyMatch(r -> r.contains("6.50")));
    }

    @Test
    void rejectsBacklogsAndUnverifiedAcademicsAndIneligibleDepartment() {
        var res = service.evaluateStudentMap(103L, 201L, student("8.50", "EEE", 1, "PENDING"), criteria7());
        assertFalse(res.eligible());
        assertEquals(3, res.reasons().size());
    }
}
