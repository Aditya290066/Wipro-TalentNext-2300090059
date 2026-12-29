package com.wipro.day13.marks;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day13.marks.dto.MarkRequest;
import com.wipro.day13.marks.entity.Mark;
import com.wipro.day13.marks.repository.MarkRepository;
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
class MarkControllerIntegrationTest {

    @Autowired private MockMvc mockMvc;
    @Autowired private MarkRepository markRepository;
    @Autowired private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        markRepository.deleteAll();
        markRepository.save(new Mark(null, 1L, 1L, 92, "A+", "FINAL"));
    }

    @Test
    void getMarksByStudentReturnsRecords() throws Exception {
        mockMvc.perform(get("/api/marks/student/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].grade").value("A+"))
                .andExpect(jsonPath("$[0].score").value(92));
    }

    @Test
    void createMarkAutoComputesGrade() throws Exception {
        MarkRequest req = new MarkRequest(2L, 1L, 84, "midterm");
        mockMvc.perform(post("/api/marks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.grade").value("A"))
                .andExpect(jsonPath("$.examType").value("MIDTERM"));
    }

    @Test
    void createMarkOutOfRangeScoreReturns400() throws Exception {
        MarkRequest bad = new MarkRequest(1L, 1L, 105, "FINAL");
        mockMvc.perform(post("/api/marks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(bad)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.validationErrors.score").exists());
    }

    @Test
    void getMissingMarkReturns404() throws Exception {
        mockMvc.perform(get("/api/marks/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }
}
