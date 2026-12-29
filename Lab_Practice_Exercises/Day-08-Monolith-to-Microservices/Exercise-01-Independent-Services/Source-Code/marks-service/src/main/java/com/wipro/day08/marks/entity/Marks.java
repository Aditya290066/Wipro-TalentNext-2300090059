package com.wipro.day08.marks.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Stores studentId and courseId as primitive IDs rather than JPA entity references
 * so Marks Service stays decoupled from Student Service and Course Service databases.
 */
@Entity
@Table(name = "marks")
public class Marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Student ID is required")
    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @NotNull(message = "Course ID is required")
    @Column(name = "course_id", nullable = false)
    private Long courseId;

    @NotNull(message = "Score is required")
    @Min(0)
    @Max(100)
    @Column(nullable = false)
    private Integer score;

    @Column(nullable = false, length = 5)
    private String grade;

    @NotBlank(message = "Exam type is required")
    @Size(max = 40)
    @Column(name = "exam_type", nullable = false, length = 40)
    private String examType;

    public Marks() {}

    public Marks(Long studentId, Long courseId, Integer score, String grade, String examType) {
        this.studentId = studentId;
        this.courseId = courseId;
        this.score = score;
        this.grade = grade;
        this.examType = examType;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public Integer getScore() { return score; }
    public void setScore(Integer score) { this.score = score; }
    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }
    public String getExamType() { return examType; }
    public void setExamType(String examType) { this.examType = examType; }
}
