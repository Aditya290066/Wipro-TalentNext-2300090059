package com.wipro.day09.marks.service;

import com.wipro.day09.marks.client.CourseClient;
import com.wipro.day09.marks.dto.CourseDto;
import com.wipro.day09.marks.dto.MarksDetailResponse;
import com.wipro.day09.marks.entity.Marks;
import com.wipro.day09.marks.exception.ResourceNotFoundException;
import com.wipro.day09.marks.repository.MarksRepository;
import feign.FeignException;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class MarksService {

    private final MarksRepository marksRepository;
    private final CourseClient courseClient;

    public MarksService(MarksRepository marksRepository, CourseClient courseClient) {
        this.marksRepository = marksRepository;
        this.courseClient = courseClient;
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

    @Transactional(readOnly = true)
    public List<MarksDetailResponse> findDetailsByStudentId(Long studentId) {
        List<Marks> records = marksRepository.findByStudentId(studentId);
        return records.stream().map(m -> {
            CourseDto course = null;
            try {
                course = courseClient.getCourseById(m.getCourseId());
            } catch (FeignException ex) {
                course = new CourseDto(m.getCourseId(), "UNAVAILABLE", "Course lookup unavailable", 0, "N/A");
            }
            return new MarksDetailResponse(m.getId(), m.getStudentId(), m.getScore(), m.getGrade(), m.getExamType(), course);
        }).toList();
    }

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
