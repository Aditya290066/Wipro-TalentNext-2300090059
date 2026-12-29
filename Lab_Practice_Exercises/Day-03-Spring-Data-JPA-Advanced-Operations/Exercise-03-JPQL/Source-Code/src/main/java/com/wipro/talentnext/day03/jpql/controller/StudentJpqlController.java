package com.wipro.talentnext.day03.jpql.controller;

import com.wipro.talentnext.day03.jpql.entity.Student;
import com.wipro.talentnext.day03.jpql.repository.StudentRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/jpql/students")
public class StudentJpqlController {

    private final StudentRepository studentRepository;

    public StudentJpqlController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentRepository.findAll());
    }

    @GetMapping("/department/{deptCode}")
    public ResponseEntity<List<Student>> findByDepartment(@PathVariable String deptCode) {
        return ResponseEntity.ok(studentRepository.findByDepartmentCodeJpql(deptCode));
    }

    @GetMapping("/marks/{minMarks}")
    public ResponseEntity<List<Student>> findByMarksAtLeast(@PathVariable Double minMarks) {
        return ResponseEntity.ok(studentRepository.findByMarksAtLeastJpql(minMarks));
    }

    @GetMapping("/marks-range")
    public ResponseEntity<List<Student>> findByMarksRange(
            @RequestParam Double min,
            @RequestParam Double max) {
        return ResponseEntity.ok(studentRepository.findByMarksRangeJpql(min, max));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Student>> searchByPartialName(@RequestParam String name) {
        return ResponseEntity.ok(studentRepository.findByNameContainingJpql(name));
    }

    @GetMapping("/average-marks")
    public ResponseEntity<Map<String, Object>> getAverageMarks() {
        Double avg = studentRepository.calculateAverageMarks();
        double rounded = avg == null ? 0.0 : Math.round(avg * 100.0) / 100.0;
        return ResponseEntity.ok(Map.of("averageMarks", rounded));
    }

    @GetMapping("/count")
    public ResponseEntity<Map<String, Long>> getTotalStudentCount() {
        return ResponseEntity.ok(Map.of("totalStudents", studentRepository.countAllStudents()));
    }

    @GetMapping("/join/department-name")
    public ResponseEntity<List<Student>> findByDepartmentNameJoin(@RequestParam String name) {
        return ResponseEntity.ok(studentRepository.findByDepartmentNameJoin(name));
    }
}
