package com.wipro.day10.marks;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
public class MarkController {

    private final MarkRepository repository;

    public MarkController(MarkRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Mark> getAllMarks() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Mark> getMarkById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/student/{studentId}")
    public List<Mark> getMarksByStudentId(@PathVariable Long studentId) {
        return repository.findByStudentId(studentId);
    }

    @PostMapping
    public ResponseEntity<Mark> createMark(@Valid @RequestBody Mark mark) {
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(mark));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMark(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
