package com.dreamit.company.repository;

import com.dreamit.company.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CompanyRepository extends JpaRepository<Company, Long> {
    Optional<Company> findByCompanyNameIgnoreCase(String name);
    boolean existsByCompanyNameIgnoreCase(String name);
}
