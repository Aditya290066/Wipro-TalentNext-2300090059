package com.wipro.talentnext.day01;

import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    @Order(1)
    void shouldListPreSeededStudents() throws Exception {
        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3))
                .andExpect(jsonPath("$[0].studentName").value("Aarav Sharma"));
    }

    @Test
    @Order(2)
    void shouldCreateStudent() throws Exception {
        String body = """
                {
                  "studentId": 101,
                  "studentName": "Sneha Verma",
                  "department": "CSE",
                  "email": "sneha@university.edu",
                  "marks": 91.5
                }
                """;
        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").value(101))
                .andExpect(jsonPath("$.studentName").value("Sneha Verma"));
    }

    @Test
    @Order(3)
    void shouldRejectDuplicateStudentId() throws Exception {
        String body = """
                {
                  "studentId": 101,
                  "studentName": "Duplicate Student",
                  "department": "IT",
                  "email": "dup@university.edu",
                  "marks": 70.0
                }
                """;
        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.error").exists());
    }

    @Test
    @Order(4)
    void shouldGetStudentById() throws Exception {
        mockMvc.perform(get("/students/101"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("sneha@university.edu"));
    }

    @Test
    @Order(5)
    void shouldUpdateStudent() throws Exception {
        String body = """
                {
                  "studentName": "Sneha Verma Updated",
                  "department": "AI&ML",
                  "email": "sneha.updated@university.edu",
                  "marks": 95.0
                }
                """;
        mockMvc.perform(put("/students/101")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Sneha Verma Updated"))
                .andExpect(jsonPath("$.marks").value(95.0));
    }

    @Test
    @Order(6)
    void shouldDeleteStudent() throws Exception {
        mockMvc.perform(delete("/students/101"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").exists());
    }

    @Test
    @Order(7)
    void shouldReturnNotFoundForMissingStudent() throws Exception {
        mockMvc.perform(get("/students/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").exists());
    }
}
