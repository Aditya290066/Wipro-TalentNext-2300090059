package com.wipro.day06.ex03;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day06.ex03.dto.StudentRequest;
import com.wipro.day06.ex03.repository.StudentRepository;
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
class OpenApiDescriptionsTest {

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
    @DisplayName("GET /v3/api-docs contains detailed schemas, examples, parameters, and response codes")
    void shouldExposeRichOpenApiSpec() throws Exception {
        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.openapi").exists())
                .andExpect(jsonPath("$.info.title").value("Student Management REST API"))
                .andExpect(jsonPath("$.info.version").value("2.0.0"))
                .andExpect(jsonPath("$.components.schemas.Student").exists())
                .andExpect(jsonPath("$.components.schemas.StudentRequest").exists())
                .andExpect(jsonPath("$.components.schemas.ErrorResponse").exists())
                .andExpect(jsonPath("$.paths['/api/students'].post.responses['201']").exists())
                .andExpect(jsonPath("$.paths['/api/students'].post.responses['400']").exists())
                .andExpect(jsonPath("$.paths['/api/students'].post.responses['409']").exists())
                .andExpect(jsonPath("$.paths['/api/students/{id}'].get.responses['404']").exists())
                .andExpect(jsonPath("$.paths['/api/students/{id}'].delete.responses['204']").exists())
                .andExpect(jsonPath("$.paths['/api/students/{id}'].get.parameters[0].name").value("id"));
    }

    @Test
    @DisplayName("Swagger UI HTML page responds with HTTP 200")
    void shouldServeSwaggerUi() throws Exception {
        mockMvc.perform(get("/swagger-ui/index.html"))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("Student CRUD lifecycle and error responses match documented contract")
    void shouldMatchDocumentedCrudContract() throws Exception {
        StudentRequest req = new StudentRequest("Kavya Menon", "kavya@wipro.edu", "Computer Science", 92);

        String body = mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andReturn().getResponse().getContentAsString();

        Long id = objectMapper.readTree(body).get("id").asLong();

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isConflict());

        StudentRequest updated = new StudentRequest("Kavya Menon", "kavya@wipro.edu", "AI & DS", 96);
        mockMvc.perform(put("/api/students/" + id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.marks").value(96));

        mockMvc.perform(delete("/api/students/" + id))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/students/" + id))
                .andExpect(status().isNotFound());
    }
}
