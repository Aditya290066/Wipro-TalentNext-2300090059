package com.wipro.talentnext.day03.paging;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class PaginationSortingTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void shouldReturnPagedStudents() throws Exception {
        mockMvc.perform(get("/students/page?page=0&size=3"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(3))
                .andExpect(jsonPath("$.totalElements").value(8))
                .andExpect(jsonPath("$.totalPages").value(3));
    }

    @Test
    void shouldSortByNameAscending() throws Exception {
        mockMvc.perform(get("/students/sort/name?direction=asc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].studentName").value("Aarav Sharma"));
    }

    @Test
    void shouldSortByMarksDescending() throws Exception {
        mockMvc.perform(get("/students/sort/marks?direction=desc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].marks").value(94.0));
    }

    @Test
    void shouldFilterByDepartmentPagedAndSorted() throws Exception {
        mockMvc.perform(get("/students/department/CSE?page=0&size=3&sortBy=marks&direction=desc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(3))
                .andExpect(jsonPath("$.content[0].department").value("CSE"))
                .andExpect(jsonPath("$.content[0].marks").value(94.0));
    }

    @Test
    void shouldReturnPagedAndSorted() throws Exception {
        mockMvc.perform(get("/students/paged-sorted?page=0&size=3&sortBy=studentName&direction=asc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(3))
                .andExpect(jsonPath("$.content[0].studentName").value("Aarav Sharma"));
    }
}
