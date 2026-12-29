package com.dreamit.eligibility.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import java.util.List;
import java.util.Map;

@FeignClient(name = "student-service")
public interface StudentClient {
    @GetMapping("/internal/students/{id}")
    Map<String, Object> getStudent(@RequestHeader("X-Internal-Secret") String secret, @PathVariable("id") Long id);

    @GetMapping("/internal/students")
    List<Map<String, Object>> listAllStudents(@RequestHeader("X-Internal-Secret") String secret);
}
