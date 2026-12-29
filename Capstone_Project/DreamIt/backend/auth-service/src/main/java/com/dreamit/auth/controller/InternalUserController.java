package com.dreamit.auth.controller;

import com.dreamit.auth.dto.AuthDtos.UserResponse;
import com.dreamit.auth.dto.AuthDtos.UserStatusUpdateRequest;
import com.dreamit.auth.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/internal/users")
public class InternalUserController {

    private final AuthService authService;
    private final String internalSecret;

    public InternalUserController(
            AuthService authService,
            @Value("${dreamit.internal-secret}") String internalSecret
    ) {
        this.authService = authService;
        this.internalSecret = internalSecret;
    }

    @PutMapping("/{userId}/status")
    public UserResponse updateStatus(
            @RequestHeader(value = "X-Internal-Secret", required = false) String secret,
            @PathVariable Long userId,
            @Valid @RequestBody UserStatusUpdateRequest request
    ) {
        if (!internalSecret.equals(secret)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Forbidden internal endpoint.");
        }
        return authService.updateUserStatus(userId, request);
    }
}
