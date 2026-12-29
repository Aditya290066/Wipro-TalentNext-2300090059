package com.wipro.talentnext.day03.onetoone.repository;

import com.wipro.talentnext.day03.onetoone.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
}
