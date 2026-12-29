package com.wipro.day11.student;

public record StudentCourseResponse(
        Student student,
        CourseDto course,
        boolean fallback,
        String circuitBreakerName,
        String message,
        String timestamp
) {}
