package com.dreamit.company.repository;

import com.dreamit.company.entity.Recruiter;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface RecruiterRepository extends JpaRepository<Recruiter, Long> {
    Optional<Recruiter> findByAuthUserId(Long authUserId);
    List<Recruiter> findByApprovalStatus(Recruiter.ApprovalStatus status);
    boolean existsByEmailIgnoreCase(String email);
}
