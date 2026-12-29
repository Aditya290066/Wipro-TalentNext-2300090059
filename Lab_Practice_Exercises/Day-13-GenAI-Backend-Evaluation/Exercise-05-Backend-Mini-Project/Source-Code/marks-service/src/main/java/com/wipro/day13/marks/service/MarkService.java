package com.wipro.day13.marks.service;

import com.wipro.day13.marks.dto.MarkRequest;
import com.wipro.day13.marks.dto.MarkResponse;
import com.wipro.day13.marks.entity.Mark;
import com.wipro.day13.marks.exception.MarkNotFoundException;
import com.wipro.day13.marks.repository.MarkRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class MarkService {

    private static final Logger log = LoggerFactory.getLogger(MarkService.class);
    private final MarkRepository markRepository;

    public MarkService(MarkRepository markRepository) {
        this.markRepository = markRepository;
    }

    @Transactional(readOnly = true)
    public List<MarkResponse> findAll() {
        return markRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public MarkResponse findById(Long id) {
        return markRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new MarkNotFoundException("Mark record not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<MarkResponse> findByStudentId(Long studentId) {
        return markRepository.findByStudentId(studentId).stream().map(this::toResponse).toList();
    }

    @Transactional
    public MarkResponse create(MarkRequest request) {
        String examType = (request.examType() == null || request.examType().isBlank())
                ? "FINAL" : request.examType().trim().toUpperCase();
        String grade = computeGrade(request.score());
        Mark saved = markRepository.save(new Mark(null, request.studentId(), request.courseId(),
                request.score(), grade, examType));
        log.info("Recorded mark id={} studentId={} courseId={} score={} grade={}",
                saved.getId(), saved.getStudentId(), saved.getCourseId(), saved.getScore(), saved.getGrade());
        return toResponse(saved);
    }

    @Transactional
    public MarkResponse update(Long id, MarkRequest request) {
        Mark existing = markRepository.findById(id)
                .orElseThrow(() -> new MarkNotFoundException("Mark record not found with id: " + id));
        existing.setStudentId(request.studentId());
        existing.setCourseId(request.courseId());
        existing.setScore(request.score());
        existing.setGrade(computeGrade(request.score()));
        if (request.examType() != null && !request.examType().isBlank()) {
            existing.setExamType(request.examType().trim().toUpperCase());
        }
        return toResponse(markRepository.save(existing));
    }

    @Transactional
    public void delete(Long id) {
        if (!markRepository.existsById(id)) {
            throw new MarkNotFoundException("Mark record not found with id: " + id);
        }
        markRepository.deleteById(id);
        log.info("Deleted mark id={}", id);
    }

    public String computeGrade(int score) {
        if (score >= 90) return "A+";
        if (score >= 80) return "A";
        if (score >= 70) return "B+";
        if (score >= 60) return "B";
        if (score >= 50) return "C";
        return "F";
    }

    private MarkResponse toResponse(Mark mark) {
        return new MarkResponse(mark.getId(), mark.getStudentId(), mark.getCourseId(),
                mark.getScore(), mark.getGrade(), mark.getExamType());
    }
}
