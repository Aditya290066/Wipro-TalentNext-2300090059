package com.wipro.talentnext.day02.custom.controller;

import com.wipro.talentnext.day02.custom.entity.Student;
import com.wipro.talentnext.day02.custom.service.StudentService;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @PostMapping
    public ResponseEntity<?> createStudent(@RequestBody Student student) {
        try {
            student.setStudentId(null);
            return ResponseEntity.status(HttpStatus.CREATED).body(studentService.saveStudent(student));
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Could not save student (duplicate email or missing required field)"));
        }
    }

    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {
        return studentService.getStudentById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Student not found with id: " + id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(@PathVariable Long id, @RequestBody Student updated) {
        try {
            return studentService.updateStudent(id, updated)
                    .<ResponseEntity<?>>map(ResponseEntity::ok)
                    .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                            .body(Map.of("error", "Student not found with id: " + id)));
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Update failed due to constraint violation"));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable Long id) {
        if (!studentService.deleteStudent(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Student not found with id: " + id));
        }
        return ResponseEntity.ok(Map.of("message", "Student deleted successfully with id: " + id));
    }

    @GetMapping("/department/{department}")
    public ResponseEntity<List<Student>> getStudentsByDepartment(@PathVariable String department) {
        return ResponseEntity.ok(studentService.getByDepartment(department));
    }

    @GetMapping("/name/{studentName}")
    public ResponseEntity<List<Student>> getStudentsByName(@PathVariable String studentName) {
        return ResponseEntity.ok(studentService.getByStudentName(studentName));
    }

    @GetMapping("/marks-greater-than/{marks}")
    public ResponseEntity<List<Student>> getStudentsWithMarksGreaterThan(@PathVariable Double marks) {
        return ResponseEntity.ok(studentService.getByMarksGreaterThan(marks));
    }
}
