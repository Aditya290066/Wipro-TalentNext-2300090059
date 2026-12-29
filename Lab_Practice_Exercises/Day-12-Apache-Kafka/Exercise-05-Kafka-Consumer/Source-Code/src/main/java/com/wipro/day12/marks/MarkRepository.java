package com.wipro.day12.marks;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MarkRepository extends JpaRepository<Mark, Long> {
    List<Mark> findByStudentId(Long studentId);
    boolean existsByStudentIdAndCourseCode(Long studentId, String courseCode);
}
