package com.wipro.day13.student.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {
    @Bean
    public OpenAPI studentOpenAPI() {
        return new OpenAPI().info(new Info()
                .title("Day 13 Student Service API")
                .description("Student Registration, CRUD, OpenFeign + Resilience4J aggregation, and Kafka producer backed by wipro_day13_student.")
                .version("1.0.0"));
    }
}
