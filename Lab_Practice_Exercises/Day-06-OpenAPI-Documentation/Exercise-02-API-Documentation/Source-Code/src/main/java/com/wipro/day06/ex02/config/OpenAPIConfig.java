package com.wipro.day06.ex02.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenAPIConfig {

    @Bean
    public OpenAPI studentManagementOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Student Management REST API")
                        .version("1.1.0")
                        .description("Wipro TalentNext Phase 2 — Day 06 Exercise 02: Documented with @Tag and @Operation annotations.")
                        .contact(new Contact()
                                .name("Wipro TalentNext Lab Team")
                                .email("support@wipro-lab.edu"))
                        .license(new License()
                                .name("Apache 2.0")
                                .url("https://www.apache.org/licenses/LICENSE-2.0")));
    }
}
