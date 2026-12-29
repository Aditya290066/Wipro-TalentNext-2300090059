package com.wipro.talentnext.day02.crud;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.talentnext.day02.crud.entity.Student;
import com.wipro.talentnext.day02.crud.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void setup() {
        studentRepository.deleteAll();
    }

    @Test
    void shouldPerformFullCrudLifecycle() throws Exception {
        Student student = new Student("Kiran Rao", "CSE", "kiran.test@university.edu", 86.5);

        String createdJson = mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(student)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").exists())
                .andExpect(jsonPath("$.studentName").value("Kiran Rao"))
                .andReturn().getResponse().getContentAsString();

        Long id = objectMapper.readTree(createdJson).get("studentId").asLong();

        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));

        mockMvc.perform(get("/students/" + id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("kiran.test@university.edu"));

        student.setMarks(92.0);
        mockMvc.perform(put("/students/" + id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(student)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.marks").value(92.0));

        mockMvc.perform(delete("/students/" + id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").exists());

        mockMvc.perform(get("/students/" + id))
                .andExpect(status().isNotFound());
    }

    @Test
    void shouldRejectDuplicateEmail() throws Exception {
        studentRepository.save(new Student("First", "IT", "dup@university.edu", 75.0));

        Student duplicate = new Student("Second", "ECE", "dup@university.edu", 80.0);
        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(duplicate)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.error").exists());
    }
}
