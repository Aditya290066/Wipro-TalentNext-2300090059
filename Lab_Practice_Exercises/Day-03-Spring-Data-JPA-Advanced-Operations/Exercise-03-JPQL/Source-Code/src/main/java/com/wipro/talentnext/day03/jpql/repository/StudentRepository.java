package com.wipro.talentnext.day03.jpql.repository;

import com.wipro.talentnext.day03.jpql.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    @Query("SELECT s FROM Student s WHERE s.departmentCode = :deptCode ORDER BY s.studentName ASC")
    List<Student> findByDepartmentCodeJpql(@Param("deptCode") String deptCode);

    @Query("SELECT s FROM Student s WHERE s.marks >= :minMarks ORDER BY s.marks DESC")
    List<Student> findByMarksAtLeastJpql(@Param("minMarks") Double minMarks);

    @Query("SELECT s FROM Student s WHERE s.marks BETWEEN :minMarks AND :maxMarks ORDER BY s.marks DESC")
    List<Student> findByMarksRangeJpql(@Param("minMarks") Double minMarks, @Param("maxMarks") Double maxMarks);

    @Query("SELECT s FROM Student s WHERE LOWER(s.studentName) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Student> findByNameContainingJpql(@Param("keyword") String keyword);

    @Query("SELECT AVG(s.marks) FROM Student s")
    Double calculateAverageMarks();

    @Query("SELECT COUNT(s) FROM Student s")
    Long countAllStudents();

    @Query("SELECT s FROM Student s JOIN s.department d WHERE d.departmentName = :deptName ORDER BY s.marks DESC")
    List<Student> findByDepartmentNameJoin(@Param("deptName") String deptName);
}
