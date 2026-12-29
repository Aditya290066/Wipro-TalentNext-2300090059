package com.dreamit.company.controller;

import com.dreamit.company.client.AuthClient;
import com.dreamit.company.entity.Company;
import com.dreamit.company.entity.Recruiter;
import com.dreamit.company.repository.CompanyRepository;
import com.dreamit.company.repository.RecruiterRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@RestController
public class CompanyController {

    private final CompanyRepository companyRepository;
    private final RecruiterRepository recruiterRepository;
    private final AuthClient authClient;
    private final String internalSecret;

    public CompanyController(
            CompanyRepository companyRepository,
            RecruiterRepository recruiterRepository,
            AuthClient authClient,
            @Value("${dreamit.internal-secret}") String internalSecret
    ) {
        this.companyRepository = companyRepository;
        this.recruiterRepository = recruiterRepository;
        this.authClient = authClient;
        this.internalSecret = internalSecret;
    }

    public record CompanyRequest(@NotBlank String name, String industry, String website, String headquarters, String description, String email, String phone, String status) {}
    public record ApprovalRequest(@NotBlank String approvalStatus) {}
    public record InternalRecruiterRequest(Long authUserId, String fullName, String companyName, String email, String phoneNumber, String designation, String website) {}

    @GetMapping("/api/companies")
    public List<Company> list() {
        return companyRepository.findAll();
    }

    @GetMapping("/api/companies/{id}")
    public Company getById(@PathVariable Long id) {
        return companyRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Company not found."));
    }

    @PostMapping("/api/companies")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Company> create(@Valid @RequestBody CompanyRequest req) {
        if (companyRepository.existsByCompanyNameIgnoreCase(req.name())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Company already exists.");
        }
        Company c = new Company();
        c.setCompanyName(req.name().trim());
        c.setIndustry(req.industry());
        c.setWebsite(req.website());
        c.setHeadquarters(req.headquarters());
        c.setDescription(req.description());
        c.setContactEmail(req.email());
        c.setContactPhone(req.phone());
        c.setStatus(req.status() == null ? "ACTIVE" : req.status().toUpperCase());
        return ResponseEntity.status(HttpStatus.CREATED).body(companyRepository.save(c));
    }

    @PutMapping("/api/companies/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public Company update(@PathVariable Long id, @Valid @RequestBody CompanyRequest req, @AuthenticationPrincipal Jwt jwt) {
        String role = jwt.getClaimAsString("role");
        if ("RECRUITER".equalsIgnoreCase(role)) {
            Object cid = jwt.getClaim("companyId");
            if (!(cid instanceof Number num) || num.longValue() != id) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Recruiters may only update their own company profile.");
            }
        }
        Company c = getById(id);
        c.setCompanyName(req.name().trim());
        c.setIndustry(req.industry());
        c.setWebsite(req.website());
        c.setHeadquarters(req.headquarters());
        c.setDescription(req.description());
        c.setContactEmail(req.email());
        c.setContactPhone(req.phone());
        if (req.status() != null) c.setStatus(req.status().toUpperCase());
        return companyRepository.save(c);
    }

    @DeleteMapping("/api/companies/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deactivate(@PathVariable Long id) {
        Company c = getById(id);
        // Safe archival instead of destructive deletion
        c.setStatus("INACTIVE");
        companyRepository.save(c);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/api/companies/recruiters/pending")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Recruiter> pending() {
        return recruiterRepository.findAll();
    }

    @GetMapping("/api/companies/recruiters/me")
    @PreAuthorize("hasRole('RECRUITER')")
    public Recruiter me(@AuthenticationPrincipal Jwt jwt) {
        return recruiterRepository.findByAuthUserId(Long.parseLong(jwt.getSubject()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Recruiter profile not found."));
    }

    @PutMapping("/api/companies/recruiters/{id}/approval")
    @PreAuthorize("hasRole('ADMIN')")
    public Recruiter updateApproval(@PathVariable Long id, @Valid @RequestBody ApprovalRequest req, @AuthenticationPrincipal Jwt jwt) {
        Recruiter r = recruiterRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Recruiter not found."));
        Recruiter.ApprovalStatus next = Recruiter.ApprovalStatus.valueOf(req.approvalStatus().toUpperCase());
        r.setApprovalStatus(next);
        r.setApprovedBy(jwt.getClaimAsString("email"));
        r.setApprovedAt(Instant.now());
        r = recruiterRepository.save(r);

        if (r.getAuthUserId() != null) {
            String authStatus = switch (next) {
                case APPROVED -> "ACTIVE";
                case REJECTED -> "REJECTED";
                case SUSPENDED -> "SUSPENDED";
                case PENDING -> "PENDING_APPROVAL";
            };
            authClient.updateUserStatus(internalSecret, r.getAuthUserId(),
                    Map.of("accountStatus", authStatus, "companyId", r.getCompany().getId()));
        }
        return r;
    }

    @PostMapping("/internal/recruiters")
    public ResponseEntity<Map<String, Object>> internalRegisterRecruiter(
            @RequestHeader(value = "X-Internal-Secret", required = false) String secret,
            @RequestBody InternalRecruiterRequest req
    ) {
        assertInternal(secret);
        Company company = companyRepository.findByCompanyNameIgnoreCase(req.companyName())
                .orElseGet(() -> {
                    Company c = new Company();
                    c.setCompanyName(req.companyName().trim());
                    c.setWebsite(req.website());
                    c.setContactEmail(req.email());
                    c.setContactPhone(req.phoneNumber());
                    c.setStatus("ACTIVE");
                    return companyRepository.save(c);
                });

        Recruiter r = new Recruiter();
        r.setAuthUserId(req.authUserId());
        r.setCompany(company);
        r.setFullName(req.fullName());
        r.setDesignation(req.designation());
        r.setEmail(req.email().trim().toLowerCase());
        r.setPhoneNumber(req.phoneNumber());
        r.setApprovalStatus(Recruiter.ApprovalStatus.PENDING);
        r = recruiterRepository.save(r);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "recruiterId", r.getId(),
                "companyId", company.getId(),
                "approvalStatus", r.getApprovalStatus().name()
        ));
    }

    @GetMapping("/internal/companies/{id}")
    public Company internalGetCompany(
            @RequestHeader(value = "X-Internal-Secret", required = false) String secret,
            @PathVariable Long id
    ) {
        assertInternal(secret);
        return getById(id);
    }

    private void assertInternal(String secret) {
        if (!internalSecret.equals(secret)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Forbidden internal endpoint.");
        }
    }
}
