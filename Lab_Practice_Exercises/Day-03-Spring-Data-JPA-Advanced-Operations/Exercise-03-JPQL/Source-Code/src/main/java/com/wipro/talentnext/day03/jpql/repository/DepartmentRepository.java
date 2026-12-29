package com.wipro.talentnext.day03.jpql.repository;

import com.wipro.talentnext.day03.jpql.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
}
