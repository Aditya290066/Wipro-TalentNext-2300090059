package com.dreamit.application.repository;

import com.dreamit.application.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    Optional<Application> findByStudentIdAndDriveId(Long studentId, Long driveId);
    List<Application> findByStudentId(Long studentId);
    List<Application> findByDriveId(Long driveId);
    List<Application> findByCompanyId(Long companyId);
}
