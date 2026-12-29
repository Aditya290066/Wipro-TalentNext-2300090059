package com.wipro.day13.student.dto;

import java.util.List;

public record StudentDetailsResponse(
        StudentResponse student,
        List<MarkDto> marks,
        List<CourseDto> courses,
        boolean marksServiceAvailable,
        boolean courseServiceAvailable
) {}
