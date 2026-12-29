package com.wipro.talentnext.day01.controller;

import com.wipro.talentnext.day01.model.Student;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final List<Student> students = new ArrayList<>();

    public StudentController() {
        students.add(new Student(1L, "Aarav Sharma", "CSE", "aarav@university.edu", 88.5));
        students.add(new Student(2L, "Diya Patel", "ECE", "diya@university.edu", 92.0));
        students.add(new Student(3L, "Kabir Mehta", "IT", "kabir@university.edu", 79.5));
    }

    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(new ArrayList<>(students));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {
        Optional<Student> match = findById(id);
        if (match.isPresent()) {
            return ResponseEntity.ok(match.get());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("error", "Student not found with id: " + id));
    }

    @PostMapping
    public ResponseEntity<?> createStudent(@RequestBody Student student) {
        if (student.getStudentId() == null) {
            long nextId = students.stream()
                    .mapToLong(Student::getStudentId)
                    .max()
                    .orElse(0L) + 1;
            student.setStudentId(nextId);
        } else if (findById(student.getStudentId()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Student already exists with id: " + student.getStudentId()));
        }
        students.add(student);
        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(@PathVariable Long id, @RequestBody Student updated) {
        Optional<Student> match = findById(id);
        if (match.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Student not found with id: " + id));
        }
        Student existing = match.get();
        existing.setStudentName(updated.getStudentName());
        existing.setDepartment(updated.getDepartment());
        existing.setEmail(updated.getEmail());
        existing.setMarks(updated.getMarks());
        return ResponseEntity.ok(existing);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable Long id) {
        boolean removed = students.removeIf(s -> s.getStudentId().equals(id));
        if (!removed) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Student not found with id: " + id));
        }
        return ResponseEntity.ok(Map.of("message", "Student deleted successfully with id: " + id));
    }

    private Optional<Student> findById(Long id) {
        return students.stream()
                .filter(s -> s.getStudentId().equals(id))
                .findFirst();
    }
}
