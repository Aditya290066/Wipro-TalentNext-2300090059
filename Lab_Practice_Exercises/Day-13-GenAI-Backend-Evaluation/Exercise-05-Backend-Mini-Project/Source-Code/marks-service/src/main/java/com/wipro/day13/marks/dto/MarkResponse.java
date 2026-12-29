package com.wipro.day13.marks.dto;

public record MarkResponse(
        Long id,
        Long studentId,
        Long courseId,
        Integer score,
        String grade,
        String examType
) {}
