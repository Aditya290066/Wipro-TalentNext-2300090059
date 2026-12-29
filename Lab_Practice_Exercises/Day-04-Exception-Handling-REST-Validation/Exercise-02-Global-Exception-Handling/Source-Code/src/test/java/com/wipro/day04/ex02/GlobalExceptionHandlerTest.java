package com.wipro.day04.ex02;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day04.ex02.entity.Student;
import com.wipro.day04.ex02.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class GlobalExceptionHandlerTest {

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
    @DisplayName("Returns 404 ErrorResponse JSON when student is missing")
    void shouldReturn404JsonForMissingStudent() throws Exception {
        mockMvc.perform(get("/api/students/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.error").value("Not Found"))
                .andExpect(jsonPath("$.message").value("Student not found with id: 999"))
                .andExpect(jsonPath("$.path").value("/api/students/999"))
                .andExpect(jsonPath("$.timestamp").exists());
    }

    @Test
    @DisplayName("Returns 409 ErrorResponse JSON for duplicate email")
    void shouldReturn409JsonForDuplicateEmail() throws Exception {
        studentRepository.save(new Student("Aarav", "aarav@wipro.edu", "CSE", 85));

        Student duplicate = new Student("Aarav Two", "aarav@wipro.edu", "IT", 90);
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(duplicate)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409))
                .andExpect(jsonPath("$.error").value("Conflict"))
                .andExpect(jsonPath("$.path").value("/api/students"));
    }

    @Test
    @DisplayName("Returns 400 ErrorResponse JSON for invalid marks")
    void shouldReturn400JsonForInvalidMarks() throws Exception {
        Student invalid = new Student("Rohan", "rohan@wipro.edu", "ECE", 120);
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.error").value("Bad Request"))
                .andExpect(jsonPath("$.message").value("Invalid marks: 120. Marks must be between 0 and 100."));
    }

    @Test
    @DisplayName("Returns 400 ErrorResponse JSON for non-numeric path ID")
    void shouldReturn400ForTypeMismatch() throws Exception {
        mockMvc.perform(get("/api/students/abc"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.error").value("Bad Request"));
    }
}
