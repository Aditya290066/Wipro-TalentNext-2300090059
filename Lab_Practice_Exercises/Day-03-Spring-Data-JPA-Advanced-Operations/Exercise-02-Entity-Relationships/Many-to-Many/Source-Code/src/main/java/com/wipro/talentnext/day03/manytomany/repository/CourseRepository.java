package com.wipro.talentnext.day03.manytomany.repository;

import com.wipro.talentnext.day03.manytomany.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseRepository extends JpaRepository<Course, Long> {
}
