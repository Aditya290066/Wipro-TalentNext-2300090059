package com.wipro.day09.student.dto;

import com.wipro.day09.student.entity.Student;
import java.util.List;

public record StudentDetailsResponse(
        Student student,
        List<CourseDto> courses,
        List<MarksDto> marks
) {
}
