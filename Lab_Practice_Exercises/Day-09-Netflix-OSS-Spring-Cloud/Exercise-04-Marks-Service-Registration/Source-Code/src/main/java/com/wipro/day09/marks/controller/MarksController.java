package com.wipro.day09.marks.controller;

import com.wipro.day09.marks.dto.MarksDetailResponse;
import com.wipro.day09.marks.entity.Marks;
import com.wipro.day09.marks.service.MarksService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @GetMapping
    public List<Marks> getAllMarks() { return marksService.findAll(); }

    @GetMapping("/{id}")
    public Marks getMarksById(@PathVariable Long id) { return marksService.findById(id); }

    @GetMapping("/student/{studentId}")
    public List<Marks> getMarksByStudent(@PathVariable Long studentId) { return marksService.findByStudentId(studentId); }

    @GetMapping("/student/{studentId}/details")
    public List<MarksDetailResponse> getMarksDetailsByStudent(@PathVariable Long studentId) {
        return marksService.findDetailsByStudentId(studentId);
    }

    @GetMapping("/course/{courseId}")
    public List<Marks> getMarksByCourse(@PathVariable Long courseId) { return marksService.findByCourseId(courseId); }

    @PostMapping
    public ResponseEntity<Marks> createMarks(@Valid @RequestBody Marks marks) {
        return ResponseEntity.status(HttpStatus.CREATED).body(marksService.create(marks));
    }

    @PutMapping("/{id}")
    public Marks updateMarks(@PathVariable Long id, @Valid @RequestBody Marks marks) {
        return marksService.update(id, marks);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMarks(@PathVariable Long id) {
        marksService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
