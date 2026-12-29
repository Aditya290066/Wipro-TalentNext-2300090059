package com.wipro.day13.marks.repository;

import com.wipro.day13.marks.entity.Mark;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MarkRepository extends JpaRepository<Mark, Long> {
    List<Mark> findByStudentId(Long studentId);
    List<Mark> findByCourseId(Long courseId);
}
