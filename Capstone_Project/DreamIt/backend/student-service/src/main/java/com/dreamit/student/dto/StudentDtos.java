package com.dreamit.student.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.List;

public class StudentDtos {

    public record AcademicsDto(
            String tenthBoard,
            @DecimalMin("0.0") @DecimalMax("100.0") BigDecimal tenthPercentage,
            String twelfthBoard,
            @DecimalMin("0.0") @DecimalMax("100.0") BigDecimal twelfthPercentage,
            @DecimalMin("0.0") @DecimalMax("10.0") BigDecimal cgpa,
            @Min(0) int activeBacklogs,
            @Min(0) int clearedBacklogs,
            Integer graduationYear,
            String verificationStatus,
            String verifiedBy,
            String verifiedAt
    ) {}

    public record StudentResponse(
            Long id,
            Long authUserId,
            String studentId,
            String fullName,
            String email,
            String phone,
            String department,
            String specialization,
            Integer graduationYear,
            String careerObjective,
            List<String> technicalSkills,
            List<String> softSkills,
            String githubUrl,
            String linkedinUrl,
            String portfolioUrl,
            String resumeName,
            AcademicsDto academics
    ) {}

    public record StudentCreateRequest(
            Long authUserId,
            @NotBlank @Size(max = 50) String studentId,
            @NotBlank @Size(max = 150) String fullName,
            @NotBlank @Email String email,
            String phoneNumber,
            @NotBlank String department,
            String specialization,
            @NotNull @Min(2020) @Max(2035) Integer graduationYear,
            BigDecimal cgpa,
            BigDecimal tenthPercentage,
            BigDecimal twelfthPercentage,
            Integer activeBacklogs
    ) {}

    public record StudentUpdateRequest(
            String fullName,
            String phoneNumber,
            String department,
            String specialization,
            Integer graduationYear,
            String careerObjective,
            List<String> technicalSkills,
            List<String> softSkills,
            String githubUrl,
            String linkedinUrl,
            String portfolioUrl
    ) {}

    public record AcademicsUpdateRequest(
            @NotBlank String tenthBoard,
            @NotNull @DecimalMin("0.0") @DecimalMax("100.0") BigDecimal tenthPercentage,
            @NotBlank String twelfthBoard,
            @NotNull @DecimalMin("0.0") @DecimalMax("100.0") BigDecimal twelfthPercentage,
            @NotNull @DecimalMin("0.0") @DecimalMax("10.0") BigDecimal cgpa,
            @Min(0) int activeBacklogs,
            @Min(0) int clearedBacklogs
    ) {}

    public record VerifyRequest(
            @NotBlank String status
    ) {}
}
