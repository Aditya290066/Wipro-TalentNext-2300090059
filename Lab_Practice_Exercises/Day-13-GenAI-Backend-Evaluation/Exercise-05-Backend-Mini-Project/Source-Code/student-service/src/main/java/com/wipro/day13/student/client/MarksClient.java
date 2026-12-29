package com.wipro.day13.student.client;

import com.wipro.day13.student.dto.MarkDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "marks-service")
public interface MarksClient {
    @GetMapping("/api/marks/student/{studentId}")
    List<MarkDto> getMarksByStudentId(@PathVariable("studentId") Long studentId);
}
