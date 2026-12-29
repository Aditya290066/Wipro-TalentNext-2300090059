package com.wipro.day08.marks.repository;

import com.wipro.day08.marks.entity.Marks;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MarksRepository extends JpaRepository<Marks, Long> {
    List<Marks> findByStudentId(Long studentId);
    List<Marks> findByCourseId(Long courseId);
}
