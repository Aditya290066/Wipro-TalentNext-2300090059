package com.wipro.day13.student.controller;

import com.wipro.day13.student.dto.StudentDetailsResponse;
import com.wipro.day13.student.dto.StudentRequest;
import com.wipro.day13.student.dto.StudentResponse;
import com.wipro.day13.student.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@Tag(name = "Students", description = "Student registration, CRUD, and cross-service details endpoints")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    @Operation(summary = "List all registered students")
    public List<StudentResponse> getAll() {
        return studentService.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a student by ID")
    public StudentResponse getById(@PathVariable Long id) {
        return studentService.findById(id);
    }

    @GetMapping("/{id}/details")
    @Operation(summary = "Get combined Student + Marks + Courses via OpenFeign & Resilience4J")
    public StudentDetailsResponse getDetails(@PathVariable Long id) {
        return studentService.getStudentDetails(id);
    }

    @PostMapping
    @Operation(summary = "Register a new student (publishes Kafka STUDENT_CREATED event)")
    public ResponseEntity<StudentResponse> register(@Valid @RequestBody StudentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(studentService.register(request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing student")
    public StudentResponse update(@PathVariable Long id, @Valid @RequestBody StudentRequest request) {
        return studentService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Delete a student by ID")
    public void delete(@PathVariable Long id) {
        studentService.delete(id);
    }
}
