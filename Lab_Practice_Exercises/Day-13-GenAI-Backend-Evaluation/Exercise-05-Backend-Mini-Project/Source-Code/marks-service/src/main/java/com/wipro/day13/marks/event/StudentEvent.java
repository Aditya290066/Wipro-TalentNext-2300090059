package com.wipro.day13.marks.event;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public record StudentEvent(
        Long studentId,
        String name,
        String email,
        String eventType
) {}
