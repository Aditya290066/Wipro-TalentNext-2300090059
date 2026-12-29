package com.wipro.talentnext.day03.manytomany.controller;

import com.wipro.talentnext.day03.manytomany.entity.Course;
import com.wipro.talentnext.day03.manytomany.entity.Student;
import com.wipro.talentnext.day03.manytomany.repository.CourseRepository;
import com.wipro.talentnext.day03.manytomany.repository.StudentRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
public class EnrollmentController {

    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    public EnrollmentController(StudentRepository studentRepository, CourseRepository courseRepository) {
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
    }

    @PostMapping("/courses")
    public ResponseEntity<?> createCourse(@RequestBody Course course) {
        try {
            course.setCourseId(null);
            return ResponseEntity.status(HttpStatus.CREATED).body(courseRepository.save(course));
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Course code already exists or invalid fields"));
        }
    }

    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getAllCourses() {
        return ResponseEntity.ok(courseRepository.findAll());
    }

    @PostMapping("/students")
    public ResponseEntity<?> createStudent(@RequestBody Student student) {
        try {
            student.setStudentId(null);
            return ResponseEntity.status(HttpStatus.CREATED).body(studentRepository.save(student));
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Student email already exists or invalid fields"));
        }
    }

    @GetMapping("/students")
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentRepository.findAll());
    }

    @PostMapping("/students/{studentId}/enroll/{courseId}")
    public ResponseEntity<?> enrollStudentInCourse(
            @PathVariable Long studentId,
            @PathVariable Long courseId) {
        Optional<Student> studentOpt = studentRepository.findById(studentId);
        Optional<Course> courseOpt = courseRepository.findById(courseId);
        if (studentOpt.isEmpty() || courseOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Student or Course not found"));
        }
        Student student = studentOpt.get();
        Course course = courseOpt.get();
        student.getCourses().add(course);
        Student saved = studentRepository.save(student);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/students/{studentId}/courses")
    public ResponseEntity<?> getCoursesForStudent(@PathVariable Long studentId) {
        return studentRepository.findById(studentId)
                .<ResponseEntity<?>>map(s -> ResponseEntity.ok(s.getCourses()))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Student not found with id: " + studentId)));
    }

    @GetMapping("/courses/{courseId}/students")
    public ResponseEntity<?> getStudentsInCourse(@PathVariable Long courseId) {
        return courseRepository.findById(courseId)
                .<ResponseEntity<?>>map(c -> ResponseEntity.ok(c.getStudents()))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Course not found with id: " + courseId)));
    }
}
