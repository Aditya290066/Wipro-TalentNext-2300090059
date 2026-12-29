package com.wipro.talentnext.day03.manytoone.controller;

import com.wipro.talentnext.day03.manytoone.entity.Department;
import com.wipro.talentnext.day03.manytoone.entity.Student;
import com.wipro.talentnext.day03.manytoone.repository.DepartmentRepository;
import com.wipro.talentnext.day03.manytoone.repository.StudentRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
public class ManyToOneController {

    private final DepartmentRepository departmentRepository;
    private final StudentRepository studentRepository;

    public ManyToOneController(DepartmentRepository departmentRepository, StudentRepository studentRepository) {
        this.departmentRepository = departmentRepository;
        this.studentRepository = studentRepository;
    }

    @PostMapping("/departments")
    public ResponseEntity<?> createDepartment(@RequestBody Department department) {
        try {
            department.setDepartmentId(null);
            return ResponseEntity.status(HttpStatus.CREATED).body(departmentRepository.save(department));
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Department already exists or missing required fields"));
        }
    }

    @GetMapping("/departments")
    public ResponseEntity<List<Department>> getAllDepartments() {
        return ResponseEntity.ok(departmentRepository.findAll());
    }

    @PostMapping("/students/department/{departmentId}")
    public ResponseEntity<?> createStudentInDepartment(
            @PathVariable Long departmentId,
            @RequestBody Student student) {
        Optional<Department> deptOpt = departmentRepository.findById(departmentId);
        if (deptOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Department not found with id: " + departmentId));
        }
        try {
            student.setStudentId(null);
            student.setDepartment(deptOpt.get());
            return ResponseEntity.status(HttpStatus.CREATED).body(studentRepository.save(student));
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Duplicate email or invalid student data"));
        }
    }

    @GetMapping("/students")
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentRepository.findAll());
    }

    @GetMapping("/students/{studentId}/department")
    public ResponseEntity<?> getStudentDepartment(@PathVariable Long studentId) {
        return studentRepository.findById(studentId)
                .<ResponseEntity<?>>map(s -> ResponseEntity.ok(s.getDepartment()))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Student not found with id: " + studentId)));
    }
}
