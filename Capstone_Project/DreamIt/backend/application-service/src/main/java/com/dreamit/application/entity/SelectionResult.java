package com.dreamit.application.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "selection_results")
public class SelectionResult {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "application_id", nullable = false, unique = true) private Long applicationId;
    @Column(name = "student_id", nullable = false) private Long studentId;
    private String department;
    @Column(name = "drive_id", nullable = false) private Long driveId;
    @Column(name = "company_id", nullable = false) private Long companyId;
    @Column(name = "company_name") private String companyName;
    @Column(name = "selection_status", nullable = false) private String selectionStatus;
    @Column(name = "offered_package_lpa", nullable = false, precision = 10, scale = 2) private BigDecimal offeredPackageLpa = BigDecimal.ZERO;
    @Column(name = "offer_status", nullable = false) private String offerStatus = "PENDING";
    @Column(columnDefinition = "TEXT") private String feedback;
    @Column(name = "selection_date", nullable = false) private LocalDate selectionDate;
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
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public Long getDriveId() { return driveId; }
    public void setDriveId(Long driveId) { this.driveId = driveId; }
    public Long getCompanyId() { return companyId; }
    public void setCompanyId(Long companyId) { this.companyId = companyId; }
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }
    public String getSelectionStatus() { return selectionStatus; }
    public void setSelectionStatus(String selectionStatus) { this.selectionStatus = selectionStatus; }
    public BigDecimal getOfferedPackageLpa() { return offeredPackageLpa; }
    public void setOfferedPackageLpa(BigDecimal offeredPackageLpa) { this.offeredPackageLpa = offeredPackageLpa; }
    public String getOfferStatus() { return offerStatus; }
    public void setOfferStatus(String offerStatus) { this.offerStatus = offerStatus; }
    public String getFeedback() { return feedback; }
    public void setFeedback(String feedback) { this.feedback = feedback; }
    public LocalDate getSelectionDate() { return selectionDate; }
    public void setSelectionDate(LocalDate selectionDate) { this.selectionDate = selectionDate; }
    public boolean isPublished() { return published; }
    public void setPublished(boolean published) { this.published = published; }
}
