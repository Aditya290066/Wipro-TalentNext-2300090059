package com.wipro.day09.student.client;

import com.wipro.day09.student.dto.MarksDto;
import java.util.List;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "marks-service")
public interface MarksClient {

    @GetMapping("/api/marks/student/{studentId}")
    List<MarksDto> getMarksByStudentId(@PathVariable("studentId") Long studentId);
}
