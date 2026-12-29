package com.wipro.day10.gateway;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.cloud.gateway.route.RouteDefinitionLocator;
import reactor.core.publisher.Flux;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(properties = {
        "eureka.client.enabled=false"
})
class ApiGatewayApplicationTest {

    @Autowired
    private RouteDefinitionLocator routeDefinitionLocator;

    @Test
    void configuredRoutesAreLoaded() {
        List<String> routeIds = Flux.from(routeDefinitionLocator.getRouteDefinitions())
                .map(def -> def.getId())
                .collectList()
                .block();

        assertThat(routeIds).contains(
                "student-service-route",
                "course-service-route",
                "marks-service-route",
                "student-rewrite-route",
                "course-rewrite-route",
                "marks-rewrite-route"
        );
    }
}
