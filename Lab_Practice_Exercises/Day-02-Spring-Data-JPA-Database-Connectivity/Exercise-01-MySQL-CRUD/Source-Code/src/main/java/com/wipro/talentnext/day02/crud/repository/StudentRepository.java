package com.wipro.talentnext.day02.crud.repository;

import com.wipro.talentnext.day02.crud.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
}
