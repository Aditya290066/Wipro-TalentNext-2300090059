package com.wipro.day12.marks;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarkRepository markRepository;
    private final ReceivedEventLogRepository eventLogRepository;

    public MarksController(MarkRepository markRepository,
                           ReceivedEventLogRepository eventLogRepository) {
        this.markRepository = markRepository;
        this.eventLogRepository = eventLogRepository;
    }

    @GetMapping
    public List<Mark> getAllMarks() {
        return markRepository.findAll();
    }

    @GetMapping("/student/{studentId}")
    public List<Mark> getMarksByStudentId(@PathVariable Long studentId) {
        return markRepository.findByStudentId(studentId);
    }

    @GetMapping("/events")
    public List<ReceivedEventLog> getReceivedEvents() {
        return eventLogRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Mark> createMark(@RequestBody Mark mark) {
        return ResponseEntity.status(HttpStatus.CREATED).body(markRepository.save(mark));
    }
}
