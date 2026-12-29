package com.wipro.talentnext.day03.onetomany;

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
class OneToManyTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void shouldCreateDepartmentAndAssignStudentsWithoutJsonRecursion() throws Exception {
        String deptJson = mockMvc.perform(post("/departments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"departmentName\":\"Computer Science\"}"))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();

        Long deptId = objectMapper.readTree(deptJson).get("departmentId").asLong();

        mockMvc.perform(post("/departments/" + deptId + "/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"studentName\":\"Aarav Sharma\",\"email\":\"aarav.o2m@university.edu\"}"))
                .andExpect(status().isCreated());

        mockMvc.perform(post("/departments/" + deptId + "/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"studentName\":\"Diya Patel\",\"email\":\"diya.o2m@university.edu\"}"))
                .andExpect(status().isCreated());

        mockMvc.perform(get("/departments/" + deptId + "/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }
}
