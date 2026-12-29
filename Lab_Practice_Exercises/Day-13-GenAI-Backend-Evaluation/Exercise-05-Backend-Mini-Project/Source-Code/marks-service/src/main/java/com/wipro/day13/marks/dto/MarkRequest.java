package com.wipro.day13.marks.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record MarkRequest(
        @NotNull(message = "studentId is required")
        @Min(value = 1, message = "studentId must be positive")
        Long studentId,

        @NotNull(message = "courseId is required")
        @Min(value = 1, message = "courseId must be positive")
        Long courseId,

        @NotNull(message = "score is required")
        @Min(value = 0, message = "score must be between 0 and 100")
        @Max(value = 100, message = "score must be between 0 and 100")
        Integer score,

        @Size(max = 30, message = "examType must be at most 30 characters")
        String examType
) {}
