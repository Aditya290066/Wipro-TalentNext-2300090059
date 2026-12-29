package com.wipro.day13.course.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {
    @Bean
    public OpenAPI courseOpenAPI() {
        return new OpenAPI().info(new Info()
                .title("Day 13 Course Service API")
                .description("Course catalog CRUD microservice backed by wipro_day13_course.")
                .version("1.0.0"));
    }
}
