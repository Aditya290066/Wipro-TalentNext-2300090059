package com.wipro.day13.student.event;

public record StudentEvent(
        Long studentId,
        String name,
        String email,
        String eventType
) {}
