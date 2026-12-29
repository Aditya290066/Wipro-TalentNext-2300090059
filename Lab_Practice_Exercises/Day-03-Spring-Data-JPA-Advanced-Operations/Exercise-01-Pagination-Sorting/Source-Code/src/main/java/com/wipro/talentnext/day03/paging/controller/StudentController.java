package com.wipro.talentnext.day03.paging.controller;

import com.wipro.talentnext.day03.paging.entity.Student;
import com.wipro.talentnext.day03.paging.repository.StudentRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/students")
public class StudentController {

    private static final Set<String> ALLOWED_SORT_FIELDS =
            Set.of("studentId", "studentName", "department", "email", "marks");

    private final StudentRepository studentRepository;

    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @PostMapping
    public ResponseEntity<?> createStudent(@RequestBody Student student) {
        try {
            student.setStudentId(null);
            return ResponseEntity.status(HttpStatus.CREATED).body(studentRepository.save(student));
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Duplicate email or invalid student data"));
        }
    }

    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {
        return studentRepository.findById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Student not found with id: " + id)));
    }

    @GetMapping("/page")
    public ResponseEntity<Page<Student>> getStudentsPage(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "3") int size) {
        Pageable pageable = PageRequest.of(Math.max(page, 0), Math.max(size, 1));
        return ResponseEntity.ok(studentRepository.findAll(pageable));
    }

    @GetMapping("/sort/name")
    public ResponseEntity<List<Student>> sortByName(
            @RequestParam(defaultValue = "asc") String direction) {
        Sort sort = buildSort("studentName", direction);
        return ResponseEntity.ok(studentRepository.findAll(sort));
    }

    @GetMapping("/sort/marks")
    public ResponseEntity<List<Student>> sortByMarks(
            @RequestParam(defaultValue = "desc") String direction) {
        Sort sort = buildSort("marks", direction);
        return ResponseEntity.ok(studentRepository.findAll(sort));
    }

    @GetMapping("/department/{department}")
    public ResponseEntity<Page<Student>> getByDepartmentPagedAndSorted(
            @PathVariable String department,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "3") int size,
            @RequestParam(defaultValue = "marks") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {
        Pageable pageable = PageRequest.of(
                Math.max(page, 0),
                Math.max(size, 1),
                buildSort(sortBy, direction)
        );
        return ResponseEntity.ok(studentRepository.findByDepartment(department, pageable));
    }

    @GetMapping("/paged-sorted")
    public ResponseEntity<Page<Student>> getPagedAndSorted(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "3") int size,
            @RequestParam(defaultValue = "studentName") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {
        Pageable pageable = PageRequest.of(
                Math.max(page, 0),
                Math.max(size, 1),
                buildSort(sortBy, direction)
        );
        return ResponseEntity.ok(studentRepository.findAll(pageable));
    }

    private Sort buildSort(String sortBy, String direction) {
        String field = ALLOWED_SORT_FIELDS.contains(sortBy) ? sortBy : "studentId";
        return "desc".equalsIgnoreCase(direction)
                ? Sort.by(field).descending()
                : Sort.by(field).ascending();
    }
}
