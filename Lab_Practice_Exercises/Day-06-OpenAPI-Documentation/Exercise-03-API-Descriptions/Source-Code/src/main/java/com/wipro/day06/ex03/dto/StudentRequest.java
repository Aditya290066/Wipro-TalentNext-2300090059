package com.wipro.day06.ex03.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Schema(name = "StudentRequest", description = "Request payload for creating or updating a student record")
public class StudentRequest {

    @NotBlank(message = "Student name must not be blank")
    @Size(min = 2, max = 100, message = "Student name must be between 2 and 100 characters")
    @Schema(description = "Full name of the student", example = "Kavya Menon", requiredMode = Schema.RequiredMode.REQUIRED)
    private String studentName;

    @NotBlank(message = "Email must not be blank")
    @Email(message = "Email must be a valid email address")
    @Schema(description = "Unique institutional email address", example = "kavya.menon@wipro.edu", requiredMode = Schema.RequiredMode.REQUIRED)
    private String email;

    @NotBlank(message = "Department must not be blank")
    @Size(max = 80, message = "Department must not exceed 80 characters")
    @Schema(description = "Academic department name", example = "Computer Science", requiredMode = Schema.RequiredMode.REQUIRED)
    private String department;

    @NotNull(message = "Marks must not be null")
    @Min(value = 0, message = "Marks must be at least 0")
    @Max(value = 100, message = "Marks must not exceed 100")
    @Schema(description = "Aggregate marks obtained (0 to 100)", example = "92", minimum = "0", maximum = "100", requiredMode = Schema.RequiredMode.REQUIRED)
    private Integer marks;

    public StudentRequest() {
    }

    public StudentRequest(String studentName, String email, String department, Integer marks) {
        this.studentName = studentName;
        this.email = email;
        this.department = department;
        this.marks = marks;
    }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public Integer getMarks() { return marks; }
    public void setMarks(Integer marks) { this.marks = marks; }
}
