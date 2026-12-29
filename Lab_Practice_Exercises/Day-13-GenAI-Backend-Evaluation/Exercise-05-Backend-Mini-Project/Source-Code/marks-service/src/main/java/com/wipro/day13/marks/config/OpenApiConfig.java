package com.wipro.day13.marks.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {
    @Bean
    public OpenAPI marksOpenAPI() {
        return new OpenAPI().info(new Info()
                .title("Day 13 Marks Service API")
                .description("Marks CRUD and Kafka student-events consumer microservice backed by wipro_day13_marks.")
                .version("1.0.0"));
    }
}
