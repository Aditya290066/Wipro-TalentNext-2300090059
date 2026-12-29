package com.dreamit.auth.service;

import com.dreamit.auth.client.CompanyClient;
import com.dreamit.auth.client.StudentClient;
import com.dreamit.auth.dto.AuthDtos.*;
import com.dreamit.auth.entity.RefreshToken;
import com.dreamit.auth.entity.User;
import com.dreamit.auth.repository.RefreshTokenRepository;
import com.dreamit.auth.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;
    private final StudentClient studentClient;
    private final CompanyClient companyClient;
    private final String internalSecret;
    private final long refreshTokenDays;

    public AuthService(
            UserRepository userRepository,
            RefreshTokenRepository refreshTokenRepository,
            PasswordEncoder passwordEncoder,
            TokenService tokenService,
            StudentClient studentClient,
            CompanyClient companyClient,
            @Value("${dreamit.internal-secret}") String internalSecret,
            @Value("${dreamit.jwt.refresh-token-days:7}") long refreshTokenDays
    ) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenService = tokenService;
        this.studentClient = studentClient;
        this.companyClient = companyClient;
        this.internalSecret = internalSecret;
        this.refreshTokenDays = refreshTokenDays;
    }

    public record LoginBundle(AuthResponse response, String rawRefreshToken) {}

    @Transactional
    public LoginBundle login(LoginRequest req) {
        User user = userRepository.findByEmailIgnoreCase(req.email().trim())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email address or password."));

        if (!passwordEncoder.matches(req.password(), user.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email address or password.");
        }

        if (user.getAccountStatus() == User.AccountStatus.PENDING_APPROVAL) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Your recruiter account is pending approval by the Placement Officer.");
        }
        if (user.getAccountStatus() == User.AccountStatus.REJECTED) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Your recruiter account registration was rejected.");
        }
        if (user.getAccountStatus() == User.AccountStatus.SUSPENDED) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Your account is currently suspended.");
        }

        return issueBundle(user);
    }

    @Transactional
    public LoginBundle registerStudent(StudentRegisterRequest req) {
        String email = req.email().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email address already exists.");
        }

        User user = new User();
        user.setFullName(req.fullName().trim());
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setRole(User.Role.STUDENT);
        user.setAccountStatus(User.AccountStatus.ACTIVE);
        user.setEmailVerified(false);
        user = userRepository.save(user);

        Map<String, Object> profile = new HashMap<>();
        profile.put("authUserId", user.getId());
        profile.put("studentId", req.studentId().trim().toUpperCase());
        profile.put("fullName", user.getFullName());
        profile.put("email", email);
        profile.put("phoneNumber", req.phone().trim());
        profile.put("department", req.department());
        profile.put("specialization", req.specialization() == null ? "General" : req.specialization());
        profile.put("graduationYear", req.graduationYear() == null ? 2027 : req.graduationYear());
        try {
            studentClient.createStudentProfile(internalSecret, profile);
        } catch (Exception ex) {
            log.warn("Downstream student profile creation failed for userId={}: {}", user.getId(), ex.getMessage());
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Student registration service temporarily unavailable. Please retry.");
        }

        return issueBundle(user);
    }

    @Transactional
    public ApiMessage registerRecruiter(RecruiterRegisterRequest req) {
        String email = req.email().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email address already exists.");
        }

        User user = new User();
        user.setFullName(req.name().trim());
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setRole(User.Role.RECRUITER);
        user.setAccountStatus(User.AccountStatus.PENDING_APPROVAL);
        user = userRepository.save(user);

        Map<String, Object> payload = new HashMap<>();
        payload.put("authUserId", user.getId());
        payload.put("fullName", req.name().trim());
        payload.put("companyName", req.companyName().trim());
        payload.put("email", email);
        payload.put("phoneNumber", req.phone().trim());
        payload.put("designation", req.designation().trim());
        payload.put("website", req.website() == null ? "" : req.website().trim());
        try {
            Map<String, Object> created = companyClient.registerRecruiter(internalSecret, payload);
            if (created != null && created.get("companyId") instanceof Number num) {
                user.setCompanyId(num.longValue());
                userRepository.save(user);
            }
        } catch (Exception ex) {
            log.warn("Downstream recruiter registration failed for userId={}: {}", user.getId(), ex.getMessage());
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Company registration service temporarily unavailable. Please retry.");
        }

        return new ApiMessage(true, "Recruiter registration submitted. Account is pending approval by the Placement Officer.");
    }

    @Transactional
    public LoginBundle refresh(String rawRefreshToken) {
        if (rawRefreshToken == null || rawRefreshToken.isBlank()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Refresh token is missing.");
        }
        String hash = tokenService.hashRefreshToken(rawRefreshToken);
        RefreshToken token = refreshTokenRepository.findByTokenHash(hash)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid refresh token."));

        if (token.isRevoked() || token.getExpiresAt().isBefore(Instant.now())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Refresh token has expired or been revoked.");
        }

        // Rotate token on every refresh
        token.setRevoked(true);
        refreshTokenRepository.save(token);
        return issueBundle(token.getUser());
    }

    @Transactional
    public void logout(String rawRefreshToken) {
        if (rawRefreshToken == null || rawRefreshToken.isBlank()) return;
        String hash = tokenService.hashRefreshToken(rawRefreshToken);
        refreshTokenRepository.findByTokenHash(hash).ifPresent(rt -> {
            rt.setRevoked(true);
            refreshTokenRepository.save(rt);
        });
    }

    @Transactional(readOnly = true)
    public UserResponse getMe(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found."));
        return toResponse(user);
    }

    @Transactional
    public void changePassword(Long userId, ChangePasswordRequest req) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found."));
        if (!passwordEncoder.matches(req.currentPassword(), user.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Current password is incorrect.");
        }
        user.setPasswordHash(passwordEncoder.encode(req.newPassword()));
        userRepository.save(user);
        refreshTokenRepository.revokeAllForUser(user);
    }

    @Transactional
    public UserResponse updateUserStatus(Long userId, UserStatusUpdateRequest req) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found."));
        user.setAccountStatus(User.AccountStatus.valueOf(req.accountStatus().toUpperCase()));
        if (req.companyId() != null) {
            user.setCompanyId(req.companyId());
        }
        user = userRepository.save(user);
        if (user.getAccountStatus() == User.AccountStatus.SUSPENDED || user.getAccountStatus() == User.AccountStatus.REJECTED) {
            refreshTokenRepository.revokeAllForUser(user);
        }
        return toResponse(user);
    }

    private LoginBundle issueBundle(User user) {
        String access = tokenService.issueAccessToken(user);
        String rawRefresh = tokenService.generateOpaqueRefreshToken();

        RefreshToken entity = new RefreshToken();
        entity.setUser(user);
        entity.setTokenHash(tokenService.hashRefreshToken(rawRefresh));
        entity.setExpiresAt(Instant.now().plus(refreshTokenDays, ChronoUnit.DAYS));
        entity.setRevoked(false);
        refreshTokenRepository.save(entity);

        AuthResponse resp = new AuthResponse(access, "Bearer", tokenService.getAccessTokenTtlSeconds(), toResponse(user));
        return new LoginBundle(resp, rawRefresh);
    }

    private UserResponse toResponse(User u) {
        return new UserResponse(
                u.getId(),
                u.getEmail(),
                u.getFullName(),
                u.getRole().name().toLowerCase(),
                u.getAccountStatus().name(),
                u.getCompanyId()
        );
    }
}
