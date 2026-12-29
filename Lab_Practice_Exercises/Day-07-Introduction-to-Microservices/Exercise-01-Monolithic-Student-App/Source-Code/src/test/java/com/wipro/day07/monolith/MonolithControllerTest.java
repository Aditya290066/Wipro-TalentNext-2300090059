package com.wipro.day07.monolith;

import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
class MonolithControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void seededDataIsAccessibleAcrossAllFourModules() throws Exception {
        mockMvc.perform(get("/api/departments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(3))));

        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(3))));

        mockMvc.perform(get("/api/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(3))));

        mockMvc.perform(get("/api/marks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(4))));
    }

    @Test
    void fullCrudFlowAcrossDepartmentStudentCourseAndMarks() throws Exception {
        MvcResult deptRes = mockMvc.perform(post("/api/departments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"code\":\"AIML\",\"name\":\"AI and Machine Learning\",\"headOfDepartment\":\"Dr. Kiran Rao\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.code", is("AIML")))
                .andReturn();
        long deptId = readId(deptRes);

        MvcResult studentRes = mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"rollNumber\":\"AI2026-010\",\"fullName\":\"Diya Nair\",\"email\":\"diya.nair@wipro.edu\",\"semester\":5,\"departmentId\":" + deptId + "}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.department.code", is("AIML")))
                .andReturn();
        long studentId = readId(studentRes);

        MvcResult courseRes = mockMvc.perform(post("/api/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"courseCode\":\"AI301\",\"title\":\"Deep Learning\",\"credits\":4,\"instructor\":\"Prof. Neha Jain\"}"))
                .andExpect(status().isCreated())
                .andReturn();
        long courseId = readId(courseRes);

        MvcResult marksRes = mockMvc.perform(post("/api/marks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"studentId\":" + studentId + ",\"courseId\":" + courseId + ",\"score\":94,\"examType\":\"FINAL\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.grade", is("A+")))
                .andReturn();
        long marksId = readId(marksRes);

        mockMvc.perform(put("/api/marks/" + marksId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"studentId\":" + studentId + ",\"courseId\":" + courseId + ",\"score\":76,\"examType\":\"FINAL\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.grade", is("B+")));

        mockMvc.perform(get("/api/marks/student/" + studentId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));

        mockMvc.perform(delete("/api/marks/" + marksId)).andExpect(status().isNoContent());
        mockMvc.perform(delete("/api/students/" + studentId)).andExpect(status().isNoContent());
        mockMvc.perform(delete("/api/courses/" + courseId)).andExpect(status().isNoContent());
        mockMvc.perform(delete("/api/departments/" + deptId)).andExpect(status().isNoContent());
    }

    @Test
    void returnsNotFoundForMissingStudentAndBadRequestForInvalidPayload() throws Exception {
        mockMvc.perform(get("/api/students/99999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status", is(404)));

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"rollNumber\":\"\",\"fullName\":\"\",\"email\":\"invalid-email\",\"semester\":12,\"departmentId\":null}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error", is("Validation Failed")));
    }

    private long readId(MvcResult result) throws Exception {
        JsonNode node = objectMapper.readTree(result.getResponse().getContentAsString());
        return node.get("id").asLong();
    }
}
