package com.wipro.day12.student;

public record StudentEvent(
        String eventId,
        String eventType,
        Long studentId,
        String name,
        String email,
        String department,
        int semester,
        String timestamp
) {}
