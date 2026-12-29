package com.dreamit.placement.controller;

import com.dreamit.placement.client.CompanyClient;
import com.dreamit.placement.entity.OutboxEvent;
import com.dreamit.placement.entity.PlacementDrive;
import com.dreamit.placement.repository.OutboxEventRepository;
import com.dreamit.placement.repository.PlacementDriveRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.*;

@RestController
public class PlacementController {

    private final PlacementDriveRepository driveRepo;
    private final OutboxEventRepository outboxRepo;
    private final CompanyClient companyClient;
    private final ObjectMapper objectMapper;
    private final String internalSecret;

    public PlacementController(
            PlacementDriveRepository driveRepo,
            OutboxEventRepository outboxRepo,
            CompanyClient companyClient,
            ObjectMapper objectMapper,
            @Value("${dreamit.internal-secret}") String internalSecret
    ) {
        this.driveRepo = driveRepo;
        this.outboxRepo = outboxRepo;
        this.companyClient = companyClient;
        this.objectMapper = objectMapper;
        this.internalSecret = internalSecret;
    }

    public record DriveRequest(
            @NotNull Long companyId,
            @NotBlank String title,
            @NotBlank String description,
            String responsibilities,
            String employmentType,
            @NotBlank String location,
            @NotNull @DecimalMin("0.1") BigDecimal ctcLpa,
            @Min(1) int vacancies,
            @NotNull LocalDate registrationStartDate,
            @NotNull LocalDate applicationDeadline,
            @NotNull LocalDate driveDate,
            List<String> requiredSkills,
            List<String> selectionRounds,
            String status
    ) {}

    public record StatusRequest(@NotBlank String status) {}

    @GetMapping("/api/placements")
    public List<PlacementDrive> list() {
        return driveRepo.findAll();
    }

    @GetMapping("/api/placements/active")
    public List<PlacementDrive> active() {
        return driveRepo.findByStatus(PlacementDrive.DriveStatus.ACTIVE);
    }

    @GetMapping("/api/placements/company/{companyId}")
    public List<PlacementDrive> byCompany(@PathVariable Long companyId) {
        return driveRepo.findByCompanyId(companyId);
    }

    @GetMapping("/api/placements/{id}")
    public PlacementDrive getById(@PathVariable Long id) {
        return findDrive(id);
    }

    @PostMapping("/api/placements")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    @Transactional
    public ResponseEntity<PlacementDrive> create(@Valid @RequestBody DriveRequest req, @AuthenticationPrincipal Jwt jwt) {
        enforceCompanyOwnership(jwt, req.companyId());
        if (req.applicationDeadline().isBefore(req.registrationStartDate()) || req.driveDate().isBefore(req.applicationDeadline())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid date ordering: registrationStartDate <= applicationDeadline <= driveDate.");
        }

        Map<String, Object> comp = companyClient.getCompany(internalSecret, req.companyId());
        String companyName = String.valueOf(comp.getOrDefault("companyName", "Company #" + req.companyId()));

        PlacementDrive d = new PlacementDrive();
        d.setCompanyId(req.companyId());
        d.setCompanyName(companyName);
        d.setCreatedBy(jwt.getClaimAsString("email"));
        d.setJobTitle(req.title().trim());
        d.setJobDescription(req.description().trim());
        d.setResponsibilities(req.responsibilities());
        d.setEmploymentType(req.employmentType() == null ? "Full-Time" : req.employmentType());
        d.setLocation(req.location().trim());
        d.setPackageLpa(req.ctcLpa());
        d.setVacancies(req.vacancies());
        d.setRegistrationStartDate(req.registrationStartDate());
        d.setApplicationDeadline(req.applicationDeadline());
        d.setDriveDate(req.driveDate());
        d.setRequiredSkillsCsv(req.requiredSkills() == null ? "" : String.join(",", req.requiredSkills()));
        d.setSelectionRoundsCsv(req.selectionRounds() == null ? "Aptitude Test,Technical Interview,HR Interview" : String.join(",", req.selectionRounds()));
        d.setStatus(parseStatus(req.status(), PlacementDrive.DriveStatus.ACTIVE));
        d = driveRepo.save(d);

        enqueueEvent("placement-created", "PLACEMENT_CREATED", d);
        if (d.getStatus() == PlacementDrive.DriveStatus.ACTIVE) {
            enqueueEvent("placement-activated", "PLACEMENT_ACTIVATED", d);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(d);
    }

    @PutMapping("/api/placements/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    @Transactional
    public PlacementDrive update(@PathVariable Long id, @Valid @RequestBody DriveRequest req, @AuthenticationPrincipal Jwt jwt) {
        PlacementDrive d = findDrive(id);
        enforceCompanyOwnership(jwt, d.getCompanyId());
        d.setJobTitle(req.title().trim());
        d.setJobDescription(req.description().trim());
        d.setResponsibilities(req.responsibilities());
        d.setLocation(req.location().trim());
        d.setPackageLpa(req.ctcLpa());
        d.setVacancies(req.vacancies());
        d.setRegistrationStartDate(req.registrationStartDate());
        d.setApplicationDeadline(req.applicationDeadline());
        d.setDriveDate(req.driveDate());
        if (req.status() != null) d.setStatus(parseStatus(req.status(), d.getStatus()));
        d = driveRepo.save(d);
        enqueueEvent("placement-updated", "PLACEMENT_UPDATED", d);
        return d;
    }

    @PutMapping("/api/placements/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    @Transactional
    public PlacementDrive updateStatus(@PathVariable Long id, @Valid @RequestBody StatusRequest req, @AuthenticationPrincipal Jwt jwt) {
        PlacementDrive d = findDrive(id);
        enforceCompanyOwnership(jwt, d.getCompanyId());
        d.setStatus(parseStatus(req.status(), d.getStatus()));
        d = driveRepo.save(d);
        if (d.getStatus() == PlacementDrive.DriveStatus.ACTIVE) enqueueEvent("placement-activated", "PLACEMENT_ACTIVATED", d);
        else if (d.getStatus() == PlacementDrive.DriveStatus.CANCELLED) enqueueEvent("placement-cancelled", "PLACEMENT_CANCELLED", d);
        else enqueueEvent("placement-updated", "PLACEMENT_UPDATED", d);
        return d;
    }

    @DeleteMapping("/api/placements/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public ResponseEntity<Void> archive(@PathVariable Long id) {
        PlacementDrive d = findDrive(id);
        d.setStatus(PlacementDrive.DriveStatus.ARCHIVED);
        driveRepo.save(d);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/internal/placements/{id}")
    public PlacementDrive internalGet(@RequestHeader(value = "X-Internal-Secret", required = false) String secret, @PathVariable Long id) {
        if (!internalSecret.equals(secret)) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Forbidden internal endpoint.");
        return findDrive(id);
    }

    private PlacementDrive findDrive(Long id) {
        return driveRepo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Placement drive not found."));
    }

    private PlacementDrive.DriveStatus parseStatus(String raw, PlacementDrive.DriveStatus fallback) {
        if (raw == null || raw.isBlank()) return fallback;
        String upper = raw.trim().toUpperCase();
        if ("OPEN".equals(upper)) return PlacementDrive.DriveStatus.ACTIVE;
        return PlacementDrive.DriveStatus.valueOf(upper);
    }

    private void enforceCompanyOwnership(Jwt jwt, Long companyId) {
        if ("RECRUITER".equalsIgnoreCase(jwt.getClaimAsString("role"))) {
            Object cid = jwt.getClaim("companyId");
            if (!(cid instanceof Number num) || !companyId.equals(num.longValue())) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Recruiters may only manage their own company drives.");
            }
        }
    }

    private void enqueueEvent(String topic, String eventType, PlacementDrive d) {
        try {
            String eventId = UUID.randomUUID().toString();
            Map<String, Object> envelope = Map.of(
                    "eventId", eventId,
                    "eventType", eventType,
                    "eventVersion", 1,
                    "occurredAt", Instant.now().toString(),
                    "payload", Map.of(
                            "driveId", d.getId(),
                            "companyId", d.getCompanyId(),
                            "companyName", d.getCompanyName(),
                            "jobTitle", d.getJobTitle(),
                            "packageLpa", d.getPackageLpa()
                    )
            );
            OutboxEvent outbox = new OutboxEvent();
            outbox.setEventId(eventId);
            outbox.setTopic(topic);
            outbox.setEventType(eventType);
            outbox.setPayloadJson(objectMapper.writeValueAsString(envelope));
            outboxRepo.save(outbox);
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to enqueue placement outbox event", ex);
        }
    }
}
