package com.wipro.day09.student.dto;

public record MarksDto(Long id, Long studentId, Long courseId, Integer score, String grade, String examType) {
}
