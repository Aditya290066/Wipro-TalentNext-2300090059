package com.wipro.day05.ex04;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day05.ex04.entity.Student;
import com.wipro.day05.ex04.repository.StudentRepository;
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
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class StudentApiIntegrationMockMvcTest {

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
    @DisplayName("Full CRUD lifecycle against isolated H2 in-memory database via MockMvc")
    void shouldExecuteFullCrudLifecycle() throws Exception {
        Student input = new Student("Sneha Kulkarni", "sneha@wipro.edu", "Computer Science", 94);

        // CREATE
        String responseJson = mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(input)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.studentName").value("Sneha Kulkarni"))
                .andReturn().getResponse().getContentAsString();

        Long createdId = objectMapper.readTree(responseJson).get("id").asLong();

        // READ ALL
        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(createdId));

        // READ BY ID
        mockMvc.perform(get("/students/" + createdId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("sneha@wipro.edu"));

        // UPDATE
        Student updated = new Student("Sneha Kulkarni", "sneha@wipro.edu", "Data Science", 97);
        mockMvc.perform(put("/students/" + createdId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.department").value("Data Science"))
                .andExpect(jsonPath("$.marks").value(97));

        // DELETE
        mockMvc.perform(delete("/students/" + createdId))
                .andExpect(status().isNoContent());

        // VERIFY 404 AFTER DELETE
        mockMvc.perform(get("/students/" + createdId))
                .andExpect(status().isNotFound());
    }
}
