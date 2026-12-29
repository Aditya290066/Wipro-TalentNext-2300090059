package com.wipro.talentnext.day03.jpql;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class StudentJpqlTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void shouldFindByDepartment() throws Exception {
        mockMvc.perform(get("/jpql/students/department/CSE"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3));
    }

    @Test
    void shouldFindByMarksAtLeast() throws Exception {
        mockMvc.perform(get("/jpql/students/marks/88.5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3));
    }

    @Test
    void shouldFindByMarksRange() throws Exception {
        mockMvc.perform(get("/jpql/students/marks-range?min=75&max=90"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(4));
    }

    @Test
    void shouldSearchPartialName() throws Exception {
        mockMvc.perform(get("/jpql/students/search?name=sharma"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].studentName").value("Aarav Sharma"));
    }

    @Test
    void shouldReturnAverageMarksAndCount() throws Exception {
        mockMvc.perform(get("/jpql/students/average-marks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.averageMarks").value(83.08));

        mockMvc.perform(get("/jpql/students/count"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalStudents").value(6));
    }

    @Test
    void shouldQueryUsingJpqlJoin() throws Exception {
        mockMvc.perform(get("/jpql/students/join/department-name?name=Computer Science"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3))
                .andExpect(jsonPath("$[0].department.departmentName").value("Computer Science"));
    }
}
