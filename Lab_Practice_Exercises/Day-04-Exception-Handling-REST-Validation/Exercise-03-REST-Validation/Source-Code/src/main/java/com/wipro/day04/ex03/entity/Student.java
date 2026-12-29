package com.wipro.day04.ex03.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Student name must not be blank")
    @Size(min = 2, max = 100, message = "Student name must be between 2 and 100 characters")
    @Column(name = "student_name", nullable = false, length = 100)
    private String studentName;

    @NotBlank(message = "Email must not be blank")
    @Email(message = "Email must be a valid email address")
    @Column(nullable = false, unique = true, length = 150)
    private String email;

    @NotBlank(message = "Department must not be blank")
    @Size(max = 80, message = "Department must not exceed 80 characters")
    @Column(nullable = false, length = 80)
    private String department;

    @NotNull(message = "Marks must not be null")
    @Min(value = 0, message = "Marks must be at least 0")
    @Max(value = 100, message = "Marks must not exceed 100")
    @Column(nullable = false)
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

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public Integer getMarks() {
        return marks;
    }

    public void setMarks(Integer marks) {
        this.marks = marks;
    }
}
