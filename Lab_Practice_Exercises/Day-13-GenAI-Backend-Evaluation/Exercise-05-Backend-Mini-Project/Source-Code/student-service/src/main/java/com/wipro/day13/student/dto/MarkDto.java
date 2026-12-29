package com.wipro.day13.student.dto;

public record MarkDto(
        Long id,
        Long studentId,
        Long courseId,
        Integer score,
        String grade,
        String examType
) {}
