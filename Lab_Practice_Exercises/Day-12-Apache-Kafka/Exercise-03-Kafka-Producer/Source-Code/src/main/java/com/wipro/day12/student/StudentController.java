package com.wipro.day12.student;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository repository;
    private final StudentEventProducer producer;

    public StudentController(StudentRepository repository, StudentEventProducer producer) {
        this.repository = repository;
        this.producer = producer;
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> registerStudent(@Valid @RequestBody Student student) {
        Student saved = repository.save(student);
        StudentEventProducer.PublishResult result = producer.publishStudentRegisteredEvent(saved);

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("student", saved);
        response.put("eventPublished", result.published());
        response.put("topic", result.topic());
        response.put("partition", result.partition());
        response.put("offset", result.offset());
        response.put("event", result.event());
        response.put("message", result.message());

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/{id}/publish-event")
    public ResponseEntity<?> republishEvent(@PathVariable Long id) {
        return repository.findById(id)
                .map(student -> ResponseEntity.ok(producer.publishStudentRegisteredEvent(student)))
                .orElse(ResponseEntity.notFound().build());
    }
}
