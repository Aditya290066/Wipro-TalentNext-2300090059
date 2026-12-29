package com.wipro.talentnext.day03.paging.repository;

import com.wipro.talentnext.day03.paging.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {

    Page<Student> findByDepartment(String department, Pageable pageable);
}
