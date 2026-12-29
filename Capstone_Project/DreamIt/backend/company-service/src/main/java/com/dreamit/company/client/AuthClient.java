package com.dreamit.company.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;

import java.util.Map;

@FeignClient(name = "auth-service")
public interface AuthClient {
    @PutMapping("/internal/users/{userId}/status")
    Map<String, Object> updateUserStatus(
            @RequestHeader("X-Internal-Secret") String internalSecret,
            @PathVariable("userId") Long userId,
            @RequestBody Map<String, Object> body
    );
}
