package com.wipro.day07.monolith.marks;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record MarksRequest(
        @NotNull(message = "Student ID is required") Long studentId,
        @NotNull(message = "Course ID is required") Long courseId,
        @NotNull(message = "Score is required") @Min(0) @Max(100) Integer score,
        @NotBlank(message = "Exam type is required") @Size(max = 40) String examType
) {
}
