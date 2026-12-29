package com.dreamit.student.repository;

import com.dreamit.student.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByAuthUserId(Long authUserId);
    Optional<Student> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);
    boolean existsByStudentIdIgnoreCase(String studentId);

    List<Student> findByArchivedFalse();

    @Query("""
        SELECT s FROM Student s
        LEFT JOIN s.academicDetails a
        WHERE s.archived = false
          AND (:department IS NULL OR s.department = :department)
          AND (:graduationYear IS NULL OR s.graduationYear = :graduationYear)
          AND (:minCgpa IS NULL OR a.cgpa >= :minCgpa)
          AND (:maxBacklogs IS NULL OR a.activeBacklogs <= :maxBacklogs)
          AND (:q IS NULL OR LOWER(s.fullName) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(s.studentId) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(s.email) LIKE LOWER(CONCAT('%', :q, '%')))
    """)
    Page<Student> search(
            @Param("department") String department,
            @Param("graduationYear") Integer graduationYear,
            @Param("minCgpa") BigDecimal minCgpa,
            @Param("maxBacklogs") Integer maxBacklogs,
            @Param("q") String q,
            Pageable pageable
    );
}
