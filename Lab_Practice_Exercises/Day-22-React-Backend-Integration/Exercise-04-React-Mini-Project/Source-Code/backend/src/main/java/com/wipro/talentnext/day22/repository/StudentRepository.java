package com.wipro.talentnext.day22.repository;

import com.wipro.talentnext.day22.entity.Student;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCaseAndStudentIdNot(String email, Long studentId);

    @Query("""
            SELECT s FROM Student s
            WHERE LOWER(s.studentName) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(s.department) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(s.email) LIKE LOWER(CONCAT('%', :keyword, '%'))
            ORDER BY s.studentId ASC
            """)
    List<Student> searchByKeyword(@Param("keyword") String keyword);
}
