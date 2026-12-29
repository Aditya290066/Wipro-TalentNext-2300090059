package com.dreamit.placement.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import java.util.Map;

@FeignClient(name = "company-service")
public interface CompanyClient {
    @GetMapping("/internal/companies/{id}")
    Map<String, Object> getCompany(
            @RequestHeader("X-Internal-Secret") String internalSecret,
            @PathVariable("id") Long id
    );
}
