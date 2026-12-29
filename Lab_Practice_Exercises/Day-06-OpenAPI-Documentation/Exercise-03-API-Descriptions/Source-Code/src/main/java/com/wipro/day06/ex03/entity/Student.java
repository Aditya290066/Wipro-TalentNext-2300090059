package com.wipro.day06.ex03.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "students")
@Schema(name = "Student", description = "Persisted university student entity")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "Auto-generated unique student identifier", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;

    @Column(name = "student_name", nullable = false, length = 100)
    @Schema(description = "Full name of the student", example = "Aarav Sharma")
    private String studentName;

    @Column(nullable = false, unique = true, length = 150)
    @Schema(description = "Unique institutional email address", example = "aarav.sharma@wipro.edu")
    private String email;

    @Column(nullable = false, length = 80)
    @Schema(description = "Academic department name", example = "Computer Science")
    private String department;

    @Column(nullable = false)
    @Schema(description = "Aggregate marks out of 100", example = "91", minimum = "0", maximum = "100")
    private Integer marks;

    public Student() {
    }

    public Student(Long id, String studentName, String email, String department, Integer marks) {
        this.id = id;
        this.studentName = studentName;
        this.email = email;
        this.department = department;
        this.marks = marks;
    }

    public Student(String studentName, String email, String department, Integer marks) {
        this(null, studentName, email, department, marks);
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public Integer getMarks() { return marks; }
    public void setMarks(Integer marks) { this.marks = marks; }
}
