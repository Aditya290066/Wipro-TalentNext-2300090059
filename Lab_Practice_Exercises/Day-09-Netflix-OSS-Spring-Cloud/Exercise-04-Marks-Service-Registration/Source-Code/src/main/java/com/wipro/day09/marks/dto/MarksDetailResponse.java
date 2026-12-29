package com.wipro.day09.marks.dto;

public record MarksDetailResponse(
        Long id,
        Long studentId,
        Integer score,
        String grade,
        String examType,
        CourseDto course
) {
}
