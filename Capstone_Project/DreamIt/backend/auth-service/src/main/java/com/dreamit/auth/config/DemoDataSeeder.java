package com.dreamit.auth.config;

import com.dreamit.auth.entity.User;
import com.dreamit.auth.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Idempotent development demonstration account seeder.
 * Disabled in production by setting DREAMIT_DEMO_SEED_ENABLED=false.
 */
@Component
@ConditionalOnProperty(name = "dreamit.demo-seed-enabled", havingValue = "true")
public class DemoDataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DemoDataSeeder.class);
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DemoDataSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seed("student@dreamit.com", "Aarav Sharma", "Student@123", User.Role.STUDENT, User.AccountStatus.ACTIVE, null);
        seed("ineligible@dreamit.com", "Kabir Mehta", "Student@123", User.Role.STUDENT, User.AccountStatus.ACTIVE, null);
        seed("admin@dreamit.com", "Dr. Kavita Sundaram", "Admin@123", User.Role.ADMIN, User.AccountStatus.ACTIVE, null);
        seed("recruiter@dreamit.com", "Ananya Verma", "Recruiter@123", User.Role.RECRUITER, User.AccountStatus.ACTIVE, 1L);
        seed("pending.recruiter@dreamit.com", "Siddharth Bhatia", "Recruiter@123", User.Role.RECRUITER, User.AccountStatus.PENDING_APPROVAL, 7L);
        log.info("DreamIT AuthService demo seed verified.");
    }

    private void seed(String email, String name, String rawPassword, User.Role role, User.AccountStatus status, Long companyId) {
        if (userRepository.existsByEmailIgnoreCase(email)) return;
        User u = new User();
        u.setEmail(email);
        u.setFullName(name);
        u.setPasswordHash(passwordEncoder.encode(rawPassword));
        u.setRole(role);
        u.setAccountStatus(status);
        u.setEmailVerified(status == User.AccountStatus.ACTIVE);
        u.setCompanyId(companyId);
        userRepository.save(u);
    }
}
