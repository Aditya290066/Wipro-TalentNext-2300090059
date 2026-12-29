package com.wipro.day06.ex02;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ApiDocumentationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    @DisplayName("GET /v3/api-docs includes @Tag and @Operation summaries for CRUD endpoints")
    void shouldExposeTagAndOperations() throws Exception {
        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.paths['/api/students'].get.summary").value("Get all students"))
                .andExpect(jsonPath("$.paths['/api/students'].post.summary").value("Create a new student"))
                .andExpect(jsonPath("$.paths['/api/students/{id}'].get.summary").value("Get student by ID"))
                .andExpect(jsonPath("$.paths['/api/students/{id}'].put.summary").value("Update an existing student"))
                .andExpect(jsonPath("$.paths['/api/students/{id}'].delete.summary").value("Delete a student"))
                .andExpect(jsonPath("$.paths['/api/students'].get.tags[0]").value("Student Management"));
    }
}
