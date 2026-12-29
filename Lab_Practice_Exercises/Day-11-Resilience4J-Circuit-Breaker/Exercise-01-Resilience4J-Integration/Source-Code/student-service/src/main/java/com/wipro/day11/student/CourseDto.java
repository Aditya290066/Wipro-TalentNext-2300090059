package com.wipro.day11.student;

public record CourseDto(
        Long id,
        String courseCode,
        String title,
        String department,
        int credits
) {}
