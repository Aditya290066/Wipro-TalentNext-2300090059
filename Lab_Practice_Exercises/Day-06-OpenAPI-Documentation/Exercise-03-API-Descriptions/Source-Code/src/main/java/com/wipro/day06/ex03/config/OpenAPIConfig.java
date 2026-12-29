package com.wipro.day06.ex03.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenAPIConfig {

    @Bean
    public OpenAPI studentManagementOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Student Management REST API")
                        .version("2.0.0")
                        .description("Wipro TalentNext Phase 2 — Day 06 complete OpenAPI 3 specification with rich @Operation descriptions, @Parameter metadata, @ApiResponses status documentation, and @Schema request/response examples.")
                        .contact(new Contact()
                                .name("Wipro TalentNext Lab Team")
                                .email("support@wipro-lab.edu")
                                .url("https://example.edu/wipro-lab"))
                        .license(new License()
                                .name("Apache 2.0")
                                .url("https://www.apache.org/licenses/LICENSE-2.0")))
                .servers(List.of(
                        new Server().url("http://localhost:8080").description("Default Local Server"),
                        new Server().url("http://localhost:8104").description("Alternate Lab Verification Server (Jenkins-safe)")
                ));
    }
}
