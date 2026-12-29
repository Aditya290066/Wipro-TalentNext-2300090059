package com.dreamit.auth;

import com.dreamit.auth.config.JwtConfig;
import com.dreamit.auth.entity.User;
import com.dreamit.auth.service.TokenService;
import com.nimbusds.jose.jwk.RSAKey;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.jwt.Jwt;

import static org.junit.jupiter.api.Assertions.*;

class TokenServiceTest {

    @Test
    void issuesAndDecodesRsaJwtWithRoleAndCompanyClaims() {
        JwtConfig config = new JwtConfig();
        RSAKey key = config.rsaKey();
        TokenService tokenService = new TokenService(config.jwtEncoder(key), "dreamit-auth-service", "dreamit-platform", 15);

        User user = new User();
        user.setId(42L);
        user.setEmail("recruiter@dreamit.com");
        user.setFullName("Ananya Verma");
        user.setRole(User.Role.RECRUITER);
        user.setCompanyId(1L);

        String token = tokenService.issueAccessToken(user);
        Jwt decoded = config.jwtDecoder(key).decode(token);

        assertEquals("42", decoded.getSubject());
        assertEquals("RECRUITER", decoded.getClaimAsString("role"));
        assertEquals(1L, ((Number) decoded.getClaim("companyId")).longValue());
        assertEquals("dreamit-auth-service", decoded.getClaimAsString("iss"));
    }

    @Test
    void hashesRefreshTokensDeterministicallyWithSha256() {
        JwtConfig config = new JwtConfig();
        RSAKey key = config.rsaKey();
        TokenService tokenService = new TokenService(config.jwtEncoder(key), "dreamit-auth-service", "dreamit-platform", 15);

        String raw = tokenService.generateOpaqueRefreshToken();
        assertNotEquals(raw, tokenService.hashRefreshToken(raw));
        assertEquals(tokenService.hashRefreshToken(raw), tokenService.hashRefreshToken(raw));
    }

    @Test
    void bcryptEncodesAndVerifiesPasswords() {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String hash = encoder.encode("Student@123");
        assertNotEquals("Student@123", hash);
        assertTrue(encoder.matches("Student@123", hash));
        assertFalse(encoder.matches("WrongPass", hash));
    }
}
