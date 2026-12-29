package com.wipro.talentnext.day03.manytomany.repository;

import com.wipro.talentnext.day03.manytomany.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
}
