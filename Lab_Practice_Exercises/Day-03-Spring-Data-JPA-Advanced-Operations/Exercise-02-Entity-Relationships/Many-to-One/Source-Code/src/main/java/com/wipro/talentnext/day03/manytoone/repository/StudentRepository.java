package com.wipro.talentnext.day03.manytoone.repository;

import com.wipro.talentnext.day03.manytoone.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
}
