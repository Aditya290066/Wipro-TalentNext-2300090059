package com.dreamit.eligibility.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "eligibility_criteria")
public class EligibilityCriteria {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "drive_id", nullable = false, unique = true)
    private Long driveId;

    @Column(name = "minimum_cgpa", nullable = false, precision = 4, scale = 2)
    private BigDecimal minimumCgpa = BigDecimal.ZERO;

    @Column(name = "minimum_tenth_percentage", nullable = false, precision = 5, scale = 2)
    private BigDecimal minimumTenthPercentage = BigDecimal.ZERO;

    @Column(name = "minimum_twelfth_percentage", nullable = false, precision = 5, scale = 2)
    private BigDecimal minimumTwelfthPercentage = BigDecimal.ZERO;

    @Column(name = "maximum_active_backlogs", nullable = false)
    private int maximumActiveBacklogs = 0;

    @Column(name = "eligible_departments_csv", length = 300)
    private String eligibleDepartmentsCsv;

    @Column(name = "eligible_graduation_years_csv", length = 120)
    private String eligibleGraduationYearsCsv;

    @Column(name = "required_skills_csv", length = 500)
    private String requiredSkillsCsv;

    @Column(name = "academic_verification_required", nullable = false)
    private boolean academicVerificationRequired = false;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist void onCreate() { createdAt = updatedAt = Instant.now(); }
    @PreUpdate void onUpdate() { updatedAt = Instant.now(); }

    public Long getId() { return id; }
    public Long getDriveId() { return driveId; }
    public void setDriveId(Long driveId) { this.driveId = driveId; }
    public BigDecimal getMinimumCgpa() { return minimumCgpa; }
    public void setMinimumCgpa(BigDecimal minimumCgpa) { this.minimumCgpa = minimumCgpa; }
    public BigDecimal getMinimumTenthPercentage() { return minimumTenthPercentage; }
    public void setMinimumTenthPercentage(BigDecimal minimumTenthPercentage) { this.minimumTenthPercentage = minimumTenthPercentage; }
    public BigDecimal getMinimumTwelfthPercentage() { return minimumTwelfthPercentage; }
    public void setMinimumTwelfthPercentage(BigDecimal minimumTwelfthPercentage) { this.minimumTwelfthPercentage = minimumTwelfthPercentage; }
    public int getMaximumActiveBacklogs() { return maximumActiveBacklogs; }
    public void setMaximumActiveBacklogs(int maximumActiveBacklogs) { this.maximumActiveBacklogs = maximumActiveBacklogs; }
    public String getEligibleDepartmentsCsv() { return eligibleDepartmentsCsv; }
    public void setEligibleDepartmentsCsv(String eligibleDepartmentsCsv) { this.eligibleDepartmentsCsv = eligibleDepartmentsCsv; }
    public String getEligibleGraduationYearsCsv() { return eligibleGraduationYearsCsv; }
    public void setEligibleGraduationYearsCsv(String eligibleGraduationYearsCsv) { this.eligibleGraduationYearsCsv = eligibleGraduationYearsCsv; }
    public String getRequiredSkillsCsv() { return requiredSkillsCsv; }
    public void setRequiredSkillsCsv(String requiredSkillsCsv) { this.requiredSkillsCsv = requiredSkillsCsv; }
    public boolean isAcademicVerificationRequired() { return academicVerificationRequired; }
    public void setAcademicVerificationRequired(boolean academicVerificationRequired) { this.academicVerificationRequired = academicVerificationRequired; }
}
