package com.wipro.day13.gateway;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.cloud.gateway.route.RouteDefinition;
import org.springframework.cloud.gateway.route.RouteDefinitionLocator;
import reactor.core.publisher.Flux;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(properties = {
        "eureka.client.enabled=false",
        "eureka.client.register-with-eureka=false",
        "eureka.client.fetch-registry=false"
})
class ApiGatewayApplicationTest {

    @Autowired
    private RouteDefinitionLocator routeDefinitionLocator;

    @Test
    void contextLoadsAndConfiguresAllThreeRoutes() {
        Flux<RouteDefinition> definitions = routeDefinitionLocator.getRouteDefinitions();
        List<String> routeIds = definitions.map(RouteDefinition::getId).collectList().block();
        assertThat(routeIds).contains("student-service", "course-service", "marks-service");
    }
}
