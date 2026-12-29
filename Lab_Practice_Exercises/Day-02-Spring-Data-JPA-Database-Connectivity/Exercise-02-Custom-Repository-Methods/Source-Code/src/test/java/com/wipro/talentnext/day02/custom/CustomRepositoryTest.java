package com.wipro.talentnext.day02.custom;

import com.wipro.talentnext.day02.custom.entity.Student;
import com.wipro.talentnext.day02.custom.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class CustomRepositoryTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private StudentRepository studentRepository;

    @BeforeEach
    void seed() {
        studentRepository.deleteAll();
        studentRepository.save(new Student("Aarav Sharma", "CSE", "aarav.c@university.edu", 88.5));
        studentRepository.save(new Student("Diya Patel", "CSE", "diya.c@university.edu", 94.0));
        studentRepository.save(new Student("Kabir Mehta", "IT", "kabir.c@university.edu", 68.0));
    }

    @Test
    void shouldFindByDepartment() throws Exception {
        mockMvc.perform(get("/students/department/CSE"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }

    @Test
    void shouldFindByStudentName() throws Exception {
        mockMvc.perform(get("/students/name/Diya Patel"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].department").value("CSE"));
    }

    @Test
    void shouldFindByMarksGreaterThan() throws Exception {
        mockMvc.perform(get("/students/marks-greater-than/85"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }
}
