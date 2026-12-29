package com.wipro.day13.marks.controller;

import com.wipro.day13.marks.dto.MarkRequest;
import com.wipro.day13.marks.dto.MarkResponse;
import com.wipro.day13.marks.entity.StudentEventLog;
import com.wipro.day13.marks.repository.StudentEventLogRepository;
import com.wipro.day13.marks.service.MarkService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
@Tag(name = "Marks", description = "Marks evaluation CRUD and Kafka event log endpoints")
public class MarkController {

    private final MarkService markService;
    private final StudentEventLogRepository eventLogRepository;

    public MarkController(MarkService markService, StudentEventLogRepository eventLogRepository) {
        this.markService = markService;
        this.eventLogRepository = eventLogRepository;
    }

    @GetMapping
    @Operation(summary = "List all mark records")
    public List<MarkResponse> getAll() {
        return markService.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a mark record by ID")
    public MarkResponse getById(@PathVariable Long id) {
        return markService.findById(id);
    }

    @GetMapping("/student/{studentId}")
    @Operation(summary = "List marks for a specific student")
    public List<MarkResponse> getByStudent(@PathVariable Long studentId) {
        return markService.findByStudentId(studentId);
    }

    @PostMapping
    @Operation(summary = "Record a new mark (auto-computes grade)")
    public ResponseEntity<MarkResponse> create(@Valid @RequestBody MarkRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(markService.create(request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing mark record")
    public MarkResponse update(@PathVariable Long id, @Valid @RequestBody MarkRequest request) {
        return markService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Delete a mark record")
    public void delete(@PathVariable Long id) {
        markService.delete(id);
    }

    @GetMapping("/events")
    @Operation(summary = "List consumed Kafka student-events stored in student_events_log")
    public List<StudentEventLog> getEvents() {
        return eventLogRepository.findAll();
    }
}
