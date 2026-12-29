package com.wipro.day11.student;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class StudentService {

    private static final Logger log = LoggerFactory.getLogger(StudentService.class);

    private final StudentRepository repository;
    private final CourseClient courseClient;

    public StudentService(StudentRepository repository, CourseClient courseClient) {
        this.repository = repository;
        this.courseClient = courseClient;
    }

    public List<Student> findAll() {
        return repository.findAll();
    }

    public Student findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Student not found with id: " + id));
    }

    @CircuitBreaker(name = "courseServiceCB", fallbackMethod = "getCourseFallback")
    public StudentCourseResponse getStudentWithCourse(Long studentId) {
        Student student = findById(studentId);
        CourseDto course = courseClient.getCourseById(student.getCourseId());
        return new StudentCourseResponse(
                student,
                course,
                false,
                "courseServiceCB",
                "Live course data fetched from COURSE-SERVICE via OpenFeign.",
                Instant.now().toString()
        );
    }

    public StudentCourseResponse getCourseFallback(Long studentId, Throwable ex) {
        log.warn("[Resilience4J] Fallback triggered for courseServiceCB (studentId={}): {}",
                studentId, ex.getMessage());
        Student student = findById(studentId);
        CourseDto fallbackCourse = new CourseDto(
                student.getCourseId(),
                "FALLBACK",
                "Course Service Temporarily Unavailable",
                "Cached / Default Info",
                0
        );
        return new StudentCourseResponse(
                student,
                fallbackCourse,
                true,
                "courseServiceCB",
                "Course service is unavailable (" + ex.getClass().getSimpleName()
                        + "). Returning graceful fallback response from Resilience4J.",
                Instant.now().toString()
        );
    }
}
