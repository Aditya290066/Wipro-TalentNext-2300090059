package com.dreamit.application.repository;

import com.dreamit.application.entity.TestResult;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TestResultRepository extends JpaRepository<TestResult, Long> {
    List<TestResult> findByStudentIdAndPublishedTrue(Long studentId);
    List<TestResult> findByCompanyId(Long companyId);
}
