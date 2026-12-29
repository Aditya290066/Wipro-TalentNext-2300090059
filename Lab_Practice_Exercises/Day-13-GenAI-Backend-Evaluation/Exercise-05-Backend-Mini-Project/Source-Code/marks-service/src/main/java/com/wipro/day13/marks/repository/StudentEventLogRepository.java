package com.wipro.day13.marks.repository;

import com.wipro.day13.marks.entity.StudentEventLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentEventLogRepository extends JpaRepository<StudentEventLog, Long> {
    List<StudentEventLog> findByStudentIdOrderByReceivedAtDesc(Long studentId);
}
