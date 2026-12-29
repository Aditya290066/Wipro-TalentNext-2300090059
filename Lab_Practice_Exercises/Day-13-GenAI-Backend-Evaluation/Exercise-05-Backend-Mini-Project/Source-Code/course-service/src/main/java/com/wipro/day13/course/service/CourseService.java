package com.wipro.day13.course.service;

import com.wipro.day13.course.dto.CourseRequest;
import com.wipro.day13.course.dto.CourseResponse;
import com.wipro.day13.course.entity.Course;
import com.wipro.day13.course.exception.CourseNotFoundException;
import com.wipro.day13.course.exception.DuplicateCourseException;
import com.wipro.day13.course.repository.CourseRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CourseService {

    private static final Logger log = LoggerFactory.getLogger(CourseService.class);
    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Transactional(readOnly = true)
    public List<CourseResponse> findAll() {
        return courseRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public CourseResponse findById(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException("Course not found with id: " + id));
        return toResponse(course);
    }

    @Transactional
    public CourseResponse create(CourseRequest request) {
        if (courseRepository.existsByCodeIgnoreCase(request.code().trim())) {
            throw new DuplicateCourseException("Course already exists with code: " + request.code());
        }
        Course course = new Course(null, request.code().trim().toUpperCase(),
                request.title().trim(), request.credits(), request.department().trim());
        Course saved = courseRepository.save(course);
        log.info("Created course id={} code={}", saved.getId(), saved.getCode());
        return toResponse(saved);
    }

    @Transactional
    public CourseResponse update(Long id, CourseRequest request) {
        Course existing = courseRepository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException("Course not found with id: " + id));
        String normalizedCode = request.code().trim().toUpperCase();
        if (!existing.getCode().equalsIgnoreCase(normalizedCode)
                && courseRepository.existsByCodeIgnoreCase(normalizedCode)) {
            throw new DuplicateCourseException("Course already exists with code: " + normalizedCode);
        }
        existing.setCode(normalizedCode);
        existing.setTitle(request.title().trim());
        existing.setCredits(request.credits());
        existing.setDepartment(request.department().trim());
        return toResponse(courseRepository.save(existing));
    }

    @Transactional
    public void delete(Long id) {
        if (!courseRepository.existsById(id)) {
            throw new CourseNotFoundException("Course not found with id: " + id);
        }
        courseRepository.deleteById(id);
        log.info("Deleted course id={}", id);
    }

    private CourseResponse toResponse(Course course) {
        return new CourseResponse(course.getId(), course.getCode(), course.getTitle(),
                course.getCredits(), course.getDepartment());
    }
}
