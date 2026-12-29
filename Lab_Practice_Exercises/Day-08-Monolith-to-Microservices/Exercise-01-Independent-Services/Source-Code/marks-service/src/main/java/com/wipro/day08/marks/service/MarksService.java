package com.wipro.day08.marks.service;

import com.wipro.day08.marks.entity.Marks;
import com.wipro.day08.marks.exception.ResourceNotFoundException;
import com.wipro.day08.marks.repository.MarksRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class MarksService {

    private final MarksRepository marksRepository;

    public MarksService(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    @Transactional(readOnly = true)
    public List<Marks> findAll() { return marksRepository.findAll(); }

    @Transactional(readOnly = true)
    public Marks findById(Long id) {
        return marksRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Marks record not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<Marks> findByStudentId(Long studentId) { return marksRepository.findByStudentId(studentId); }

    @Transactional(readOnly = true)
    public List<Marks> findByCourseId(Long courseId) { return marksRepository.findByCourseId(courseId); }

    public Marks create(Marks marks) {
        marks.setGrade(calculateGrade(marks.getScore()));
        return marksRepository.save(marks);
    }

    public Marks update(Long id, Marks updated) {
        Marks existing = findById(id);
        existing.setStudentId(updated.getStudentId());
        existing.setCourseId(updated.getCourseId());
        existing.setScore(updated.getScore());
        existing.setGrade(calculateGrade(updated.getScore()));
        existing.setExamType(updated.getExamType());
        return marksRepository.save(existing);
    }

    public void delete(Long id) {
        marksRepository.delete(findById(id));
    }

    public static String calculateGrade(int score) {
        if (score >= 90) return "A+";
        if (score >= 80) return "A";
        if (score >= 70) return "B+";
        if (score >= 60) return "B";
        if (score >= 50) return "C";
        return "F";
    }
}
