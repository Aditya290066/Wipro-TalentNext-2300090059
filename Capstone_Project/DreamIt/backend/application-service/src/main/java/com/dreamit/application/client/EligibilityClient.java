package com.dreamit.application.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import java.util.Map;

@FeignClient(name = "eligibility-service")
public interface EligibilityClient {
    @GetMapping("/internal/eligibility/{studentId}/{driveId}")
    Map<String, Object> checkEligibility(
            @RequestHeader("X-Internal-Secret") String secret,
            @PathVariable("studentId") Long studentId,
            @PathVariable("driveId") Long driveId
    );
}
