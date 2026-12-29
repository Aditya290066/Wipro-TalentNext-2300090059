package com.dreamit.auth.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;

import java.util.Map;

@FeignClient(name = "company-service")
public interface CompanyClient {
    @PostMapping("/internal/recruiters")
    Map<String, Object> registerRecruiter(
            @RequestHeader("X-Internal-Secret") String internalSecret,
            @RequestBody Map<String, Object> payload
    );
}
