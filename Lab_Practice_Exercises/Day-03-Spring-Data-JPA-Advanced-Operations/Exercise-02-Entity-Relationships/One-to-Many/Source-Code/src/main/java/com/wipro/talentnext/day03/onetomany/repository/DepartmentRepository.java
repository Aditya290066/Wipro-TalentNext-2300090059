package com.wipro.talentnext.day03.onetomany.repository;

import com.wipro.talentnext.day03.onetomany.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
}
