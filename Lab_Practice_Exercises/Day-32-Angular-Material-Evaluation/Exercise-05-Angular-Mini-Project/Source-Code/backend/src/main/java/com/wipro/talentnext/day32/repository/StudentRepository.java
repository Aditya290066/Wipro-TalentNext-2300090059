package com.wipro.talentnext.day32.repository;

import com.wipro.talentnext.day32.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);

    @Query("""
            SELECT s FROM Student s
            WHERE LOWER(s.name) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(s.email) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(s.department) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(s.status) LIKE LOWER(CONCAT('%', :keyword, '%'))
            ORDER BY s.id ASC
            """)
    List<Student> searchByKeyword(@Param("keyword") String keyword);
}
