package com.wipro.day13.course.dto;

public record CourseResponse(
        Long id,
        String code,
        String title,
        Integer credits,
        String department
) {}
