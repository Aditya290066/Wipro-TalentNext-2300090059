package com.dreamit.auth.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;

import java.util.Map;

@FeignClient(name = "student-service")
public interface StudentClient {
    @PostMapping("/internal/students")
    Map<String, Object> createStudentProfile(
            @RequestHeader("X-Internal-Secret") String internalSecret,
            @RequestBody Map<String, Object> payload
    );
}
