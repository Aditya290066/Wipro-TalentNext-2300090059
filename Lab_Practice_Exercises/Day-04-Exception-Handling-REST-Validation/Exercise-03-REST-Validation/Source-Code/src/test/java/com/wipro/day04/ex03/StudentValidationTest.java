package com.wipro.day04.ex03;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day04.ex03.entity.Student;
import com.wipro.day04.ex03.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class StudentValidationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        studentRepository.deleteAll();
    }

    @Test
    @DisplayName("POST /api/students with valid payload returns 201 Created")
    void shouldCreateValidStudent() throws Exception {
        Student student = new Student("Aarav Sharma", "aarav@wipro.edu", "Computer Science", 88);
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(student)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.studentName").value("Aarav Sharma"))
                .andExpect(jsonPath("$.email").value("aarav@wipro.edu"))
                .andExpect(jsonPath("$.marks").value(88));
    }

    @Test
    @DisplayName("POST /api/students with blank name and department returns 400 with field errors")
    void shouldRejectBlankNameAndDepartment() throws Exception {
        Student invalid = new Student("   ", "valid@wipro.edu", "", 80);
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.validationErrors.studentName").exists())
                .andExpect(jsonPath("$.validationErrors.department").value("Department must not be blank"));
    }

    @Test
    @DisplayName("POST /api/students with invalid email returns 400")
    void shouldRejectInvalidEmail() throws Exception {
        Student invalid = new Student("Priya Patel", "not-an-email", "IT", 90);
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.validationErrors.email").value("Email must be a valid email address"));
    }

    @Test
    @DisplayName("POST /api/students with marks < 0 or > 100 returns 400")
    void shouldRejectOutOfRangeMarks() throws Exception {
        Student negativeMarks = new Student("Rohan", "rohan@wipro.edu", "ECE", -10);
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(negativeMarks)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.validationErrors.marks").value("Marks must be at least 0"));

        Student highMarks = new Student("Rohan", "rohan@wipro.edu", "ECE", 150);
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(highMarks)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.validationErrors.marks").value("Marks must not exceed 100"));
    }

    @Test
    @DisplayName("POST /api/students duplicate email returns 409 Conflict")
    void shouldReturn409ForDuplicateEmail() throws Exception {
        studentRepository.save(new Student("Sneha", "sneha@wipro.edu", "CSE", 95));
        Student duplicate = new Student("Sneha Copy", "sneha@wipro.edu", "CSE", 85);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(duplicate)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409));
    }

    @Test
    @DisplayName("GET /api/students/{id} missing student returns 404 Not Found")
    void shouldReturn404ForMissingStudent() throws Exception {
        mockMvc.perform(get("/api/students/9999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    @DisplayName("PATCH /api/students/{id}/marks out of range triggers InvalidMarksException (400)")
    void shouldTriggerServiceLayerInvalidMarksException() throws Exception {
        Student saved = studentRepository.save(new Student("Vikram", "vikram@wipro.edu", "MECH", 72));
        mockMvc.perform(patch("/api/students/" + saved.getId() + "/marks").param("marks", "125"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Invalid marks: 125. Marks must be between 0 and 100."));
    }

    @Test
    @DisplayName("PUT and DELETE student lifecycle works cleanly")
    void shouldUpdateAndDeleteStudent() throws Exception {
        Student saved = studentRepository.save(new Student("Ananya", "ananya@wipro.edu", "CSE", 82));
        Student updated = new Student("Ananya Rao", "ananya@wipro.edu", "AI & DS", 94);

        mockMvc.perform(put("/api/students/" + saved.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Ananya Rao"))
                .andExpect(jsonPath("$.marks").value(94));

        mockMvc.perform(delete("/api/students/" + saved.getId()))
                .andExpect(status().isNoContent());
    }
}
