package com.dreamit.application.repository;

import com.dreamit.application.entity.SelectionResult;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SelectionResultRepository extends JpaRepository<SelectionResult, Long> {
    Optional<SelectionResult> findByApplicationId(Long applicationId);
    List<SelectionResult> findByStudentIdAndPublishedTrue(Long studentId);
    List<SelectionResult> findByCompanyId(Long companyId);
    List<SelectionResult> findByPublishedTrue();
}
