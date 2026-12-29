package com.wipro.day13.student.dto;

import java.time.Instant;

public record StudentResponse(
        Long id,
        String name,
        String email,
        String department,
        Integer semester,
        Instant createdAt
) {}
