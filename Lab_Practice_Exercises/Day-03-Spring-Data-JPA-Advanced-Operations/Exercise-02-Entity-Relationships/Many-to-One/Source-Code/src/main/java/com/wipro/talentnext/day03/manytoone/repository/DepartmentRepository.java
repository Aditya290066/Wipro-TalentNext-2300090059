package com.wipro.talentnext.day03.manytoone.repository;

import com.wipro.talentnext.day03.manytoone.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
}
