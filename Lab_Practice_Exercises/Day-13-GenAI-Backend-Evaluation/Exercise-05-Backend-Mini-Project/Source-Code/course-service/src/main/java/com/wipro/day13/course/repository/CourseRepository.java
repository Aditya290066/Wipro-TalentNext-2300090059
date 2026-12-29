package com.wipro.day13.course.repository;

import com.wipro.day13.course.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {
    Optional<Course> findByCode(String code);
    boolean existsByCodeIgnoreCase(String code);
}
