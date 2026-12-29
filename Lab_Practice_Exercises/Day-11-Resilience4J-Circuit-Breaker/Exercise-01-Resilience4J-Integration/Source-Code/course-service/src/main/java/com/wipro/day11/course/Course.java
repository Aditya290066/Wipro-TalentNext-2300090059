package com.wipro.day11.course;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "courses")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(name = "course_code", unique = true, nullable = false)
    private String courseCode;

    @NotBlank
    private String title;

    @NotBlank
    private String department;

    @Min(1)
    private int credits;

    public Course() {}

    public Course(Long id, String courseCode, String title, String department, int credits) {
        this.id = id;
        this.courseCode = courseCode;
        this.title = title;
        this.department = department;
        this.credits = credits;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCourseCode() { return courseCode; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public int getCredits() { return credits; }
    public void setCredits(int credits) { this.credits = credits; }
}
