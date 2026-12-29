package com.wipro.day13.student.dto;

public record CourseDto(
        Long id,
        String code,
        String title,
        Integer credits,
        String department
) {}
