package com.wipro.day13.student.service;

import com.wipro.day13.student.client.CourseClient;
import com.wipro.day13.student.client.MarksClient;
import com.wipro.day13.student.dto.CourseDto;
import com.wipro.day13.student.dto.MarkDto;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AcademicClientService {

    private static final Logger log = LoggerFactory.getLogger(AcademicClientService.class);

    private final MarksClient marksClient;
    private final CourseClient courseClient;

    public AcademicClientService(MarksClient marksClient, CourseClient courseClient) {
        this.marksClient = marksClient;
        this.courseClient = courseClient;
    }

    @CircuitBreaker(name = "marksService", fallbackMethod = "marksFallback")
    public List<MarkDto> fetchMarks(Long studentId) {
        return marksClient.getMarksByStudentId(studentId);
    }

    public List<MarkDto> marksFallback(Long studentId, Throwable ex) {
        log.warn("Resilience4J fallback for marks-service (studentId={}): {}", studentId, ex.getMessage());
        return List.of();
    }

    @CircuitBreaker(name = "courseService", fallbackMethod = "courseFallback")
    public CourseDto fetchCourse(Long courseId) {
        return courseClient.getCourseById(courseId);
    }

    public CourseDto courseFallback(Long courseId, Throwable ex) {
        log.warn("Resilience4J fallback for course-service (courseId={}): {}", courseId, ex.getMessage());
        return new CourseDto(courseId, "UNAVAILABLE", "Course service temporarily unavailable", 0, "N/A");
    }
}
