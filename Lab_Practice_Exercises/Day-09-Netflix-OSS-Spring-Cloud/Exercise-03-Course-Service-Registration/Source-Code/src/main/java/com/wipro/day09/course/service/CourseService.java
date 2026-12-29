package com.wipro.day09.course.service;

import com.wipro.day09.course.entity.Course;
import com.wipro.day09.course.exception.DuplicateResourceException;
import com.wipro.day09.course.exception.ResourceNotFoundException;
import com.wipro.day09.course.repository.CourseRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Transactional(readOnly = true)
    public List<Course> findAll() { return courseRepository.findAll(); }

    @Transactional(readOnly = true)
    public Course findById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));
    }

    public Course create(Course course) {
        if (courseRepository.existsByCourseCode(course.getCourseCode())) {
            throw new DuplicateResourceException("Course code already exists: " + course.getCourseCode());
        }
        return courseRepository.save(course);
    }

    public Course update(Long id, Course updated) {
        Course existing = findById(id);
        if (!existing.getCourseCode().equals(updated.getCourseCode())
                && courseRepository.existsByCourseCode(updated.getCourseCode())) {
            throw new DuplicateResourceException("Course code already exists: " + updated.getCourseCode());
        }
        existing.setCourseCode(updated.getCourseCode());
        existing.setTitle(updated.getTitle());
        existing.setCredits(updated.getCredits());
        existing.setInstructor(updated.getInstructor());
        return courseRepository.save(existing);
    }

    public void delete(Long id) {
        courseRepository.delete(findById(id));
    }
}
