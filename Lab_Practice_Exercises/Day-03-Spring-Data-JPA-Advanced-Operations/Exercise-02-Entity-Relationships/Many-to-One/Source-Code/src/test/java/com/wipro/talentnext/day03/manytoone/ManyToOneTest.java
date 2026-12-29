package com.wipro.talentnext.day03.manytoone;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ManyToOneTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void shouldLinkManyStudentsToOneDepartment() throws Exception {
        String deptJson = mockMvc.perform(post("/departments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"departmentName\":\"ECE\",\"hodName\":\"Dr. Kavitha\"}"))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();

        Long deptId = objectMapper.readTree(deptJson).get("departmentId").asLong();

        String studentJson = mockMvc.perform(post("/students/department/" + deptId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"studentName\":\"Riya Gupta\",\"email\":\"riya.m2o@university.edu\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.department.departmentName").value("ECE"))
                .andReturn().getResponse().getContentAsString();

        Long studentId = objectMapper.readTree(studentJson).get("studentId").asLong();

        mockMvc.perform(get("/students/" + studentId + "/department"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.hodName").value("Dr. Kavitha"));
    }
}
