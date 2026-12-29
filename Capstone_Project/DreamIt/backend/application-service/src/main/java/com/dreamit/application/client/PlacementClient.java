package com.dreamit.application.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import java.util.Map;

@FeignClient(name = "placement-service")
public interface PlacementClient {
    @GetMapping("/internal/placements/{id}")
    Map<String, Object> getDrive(@RequestHeader("X-Internal-Secret") String secret, @PathVariable("id") Long id);
}
