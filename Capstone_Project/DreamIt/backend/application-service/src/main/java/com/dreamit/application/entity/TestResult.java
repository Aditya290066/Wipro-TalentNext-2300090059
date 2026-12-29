package com.dreamit.application.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "test_results")
public class TestResult {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "application_id", nullable = false) private Long applicationId;
    @Column(name = "student_id", nullable = false) private Long studentId;
    @Column(name = "drive_id", nullable = false) private Long driveId;
    @Column(name = "company_id", nullable = false) private Long companyId;
    @Column(name = "test_type", nullable = false) private String testType;
    @Column(name = "test_date", nullable = false) private LocalDate testDate;
    @Column(nullable = false, precision = 6, scale = 2) private BigDecimal score;
    @Column(name = "maximum_marks", nullable = false, precision = 6, scale = 2) private BigDecimal maximumMarks;
    @Column(name = "qualifying_marks", nullable = false, precision = 6, scale = 2) private BigDecimal qualifyingMarks;
    @Column(name = "qualification_status", nullable = false) private String qualificationStatus;
    @Column(columnDefinition = "TEXT") private String feedback;
    @Column(nullable = false) private boolean published = true;
    @Column(name = "created_at", nullable = false, updatable = false) private Instant createdAt;
    @Column(name = "updated_at", nullable = false) private Instant updatedAt;

    @PrePersist void onCreate() { createdAt = updatedAt = Instant.now(); }
    @PreUpdate void onUpdate() { updatedAt = Instant.now(); }

    public Long getId() { return id; }
    public Long getApplicationId() { return applicationId; }
    public void setApplicationId(Long applicationId) { this.applicationId = applicationId; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public Long getDriveId() { return driveId; }
    public void setDriveId(Long driveId) { this.driveId = driveId; }
    public Long getCompanyId() { return companyId; }
    public void setCompanyId(Long companyId) { this.companyId = companyId; }
    public String getTestType() { return testType; }
    public void setTestType(String testType) { this.testType = testType; }
    public LocalDate getTestDate() { return testDate; }
    public void setTestDate(LocalDate testDate) { this.testDate = testDate; }
    public BigDecimal getScore() { return score; }
    public void setScore(BigDecimal score) { this.score = score; }
    public BigDecimal getMaximumMarks() { return maximumMarks; }
    public void setMaximumMarks(BigDecimal maximumMarks) { this.maximumMarks = maximumMarks; }
    public BigDecimal getQualifyingMarks() { return qualifyingMarks; }
    public void setQualifyingMarks(BigDecimal qualifyingMarks) { this.qualifyingMarks = qualifyingMarks; }
    public String getQualificationStatus() { return qualificationStatus; }
    public void setQualificationStatus(String qualificationStatus) { this.qualificationStatus = qualificationStatus; }
    public String getFeedback() { return feedback; }
    public void setFeedback(String feedback) { this.feedback = feedback; }
    public boolean isPublished() { return published; }
    public void setPublished(boolean published) { this.published = published; }
}
