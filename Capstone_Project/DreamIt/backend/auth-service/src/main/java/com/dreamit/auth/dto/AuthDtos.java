package com.dreamit.auth.dto;

import jakarta.validation.constraints.*;

public class AuthDtos {

    public record LoginRequest(
            @NotBlank @Email String email,
            @NotBlank String password
    ) {}

    public record StudentRegisterRequest(
            @NotBlank @Size(max = 150) String fullName,
            @NotBlank @Size(max = 50) String studentId,
            @NotBlank @Email String email,
            @NotBlank @Size(max = 25) String phone,
            @NotBlank String department,
            String specialization,
            @Min(2020) @Max(2035) Integer graduationYear,
            @NotBlank @Size(min = 8, max = 100) String password
    ) {}

    public record RecruiterRegisterRequest(
            @NotBlank @Size(max = 150) String name,
            @NotBlank @Size(max = 150) String companyName,
            @NotBlank @Email String email,
            @NotBlank @Size(max = 25) String phone,
            @NotBlank @Size(max = 100) String designation,
            String website,
            @NotBlank @Size(min = 8, max = 100) String password
    ) {}

    public record ChangePasswordRequest(
            @NotBlank String currentPassword,
            @NotBlank @Size(min = 8, max = 100) String newPassword
    ) {}

    public record UserStatusUpdateRequest(
            @NotBlank String accountStatus,
            Long companyId
    ) {}

    public record UserResponse(
            Long id,
            String email,
            String name,
            String role,
            String accountStatus,
            Long companyId
    ) {}

    public record AuthResponse(
            String accessToken,
            String tokenType,
            long expiresInSeconds,
            UserResponse user
    ) {}

    public record ApiMessage(
            boolean success,
            String message
    ) {}

    public record ApiError(
            boolean success,
            String code,
            String message,
            java.util.List<String> errors,
            String timestamp,
            String correlationId
    ) {}
}
