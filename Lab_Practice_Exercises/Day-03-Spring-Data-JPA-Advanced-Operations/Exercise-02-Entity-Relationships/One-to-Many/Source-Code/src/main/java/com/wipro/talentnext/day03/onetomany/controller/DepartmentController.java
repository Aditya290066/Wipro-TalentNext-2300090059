package com.wipro.talentnext.day03.onetomany.controller;

import com.wipro.talentnext.day03.onetomany.entity.Department;
import com.wipro.talentnext.day03.onetomany.entity.Student;
import com.wipro.talentnext.day03.onetomany.repository.DepartmentRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/departments")
public class DepartmentController {

    private final DepartmentRepository departmentRepository;

    public DepartmentController(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    @PostMapping
    public ResponseEntity<?> createDepartment(@RequestBody Department department) {
        try {
            department.setDepartmentId(null);
            if (department.getStudents() != null) {
                for (Student s : department.getStudents()) {
                    s.setStudentId(null);
                    s.setDepartment(department);
                }
            }
            return ResponseEntity.status(HttpStatus.CREATED).body(departmentRepository.save(department));
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Constraint violation (check unique department name or student email)"));
        }
    }

    @PostMapping("/{departmentId}/students")
    public ResponseEntity<?> addStudentToDepartment(
            @PathVariable Long departmentId,
            @RequestBody Student student) {
        Optional<Department> deptOpt = departmentRepository.findById(departmentId);
        if (deptOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Department not found with id: " + departmentId));
        }
        try {
            Department department = deptOpt.get();
            student.setStudentId(null);
            department.addStudent(student);
            Department saved = departmentRepository.save(department);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Duplicate student email or invalid data"));
        }
    }

    @GetMapping
    public ResponseEntity<List<Department>> getAllDepartments() {
        return ResponseEntity.ok(departmentRepository.findAll());
    }

    @GetMapping("/{departmentId}/students")
    public ResponseEntity<?> getStudentsByDepartment(@PathVariable Long departmentId) {
        return departmentRepository.findById(departmentId)
                .<ResponseEntity<?>>map(d -> ResponseEntity.ok(d.getStudents()))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Department not found with id: " + departmentId)));
    }
}
