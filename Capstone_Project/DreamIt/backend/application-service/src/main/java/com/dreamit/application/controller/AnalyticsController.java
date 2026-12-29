package com.dreamit.application.controller;

import com.dreamit.application.client.StudentClient;
import com.dreamit.application.entity.Application;
import com.dreamit.application.entity.SelectionResult;
import com.dreamit.application.repository.ApplicationRepository;
import com.dreamit.application.repository.SelectionResultRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private final ApplicationRepository appRepo;
    private final SelectionResultRepository selectionRepo;
    private final StudentClient studentClient;
    private final String internalSecret;

    public AnalyticsController(
            ApplicationRepository appRepo,
            SelectionResultRepository selectionRepo,
            StudentClient studentClient,
            @Value("${dreamit.internal-secret}") String internalSecret
    ) {
        this.appRepo = appRepo;
        this.selectionRepo = selectionRepo;
        this.studentClient = studentClient;
        this.internalSecret = internalSecret;
    }

    @GetMapping("/overview")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public Map<String, Object> overview() {
        List<SelectionResult> selected = selectionRepo.findByPublishedTrue().stream()
                .filter(s -> "SELECTED".equalsIgnoreCase(s.getSelectionStatus())).toList();
        long uniquePlaced = selected.stream().map(SelectionResult::getStudentId).distinct().count();
        long totalStudents = 0;
        try {
            totalStudents = studentClient.listAll(internalSecret).size();
        } catch (Exception ignored) {
            totalStudents = appRepo.findAll().stream().map(Application::getStudentId).distinct().count();
        }
        double pct = totalStudents == 0 ? 0.0 : Math.round((uniquePlaced * 1000.0) / totalStudents) / 10.0;
        List<BigDecimal> pkgs = selected.stream().map(SelectionResult::getOfferedPackageLpa).filter(p -> p != null && p.compareTo(BigDecimal.ZERO) > 0).sorted().toList();
        BigDecimal highest = pkgs.isEmpty() ? BigDecimal.ZERO : pkgs.get(pkgs.size() - 1);
        BigDecimal avg = pkgs.isEmpty() ? BigDecimal.ZERO : pkgs.stream().reduce(BigDecimal.ZERO, BigDecimal::add).divide(BigDecimal.valueOf(pkgs.size()), 2, RoundingMode.HALF_UP);
        BigDecimal median = pkgs.isEmpty() ? BigDecimal.ZERO : pkgs.get(pkgs.size() / 2);

        return Map.of(
                "totalStudents", totalStudents,
                "placedStudents", uniquePlaced,
                "unplacedStudents", Math.max(0, totalStudents - uniquePlaced),
                "totalOffers", selected.size(),
                "totalApplications", appRepo.count(),
                "placementPercentage", pct,
                "highestPackage", highest,
                "averagePackage", avg,
                "medianPackage", median
        );
    }

    @GetMapping("/departments")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public List<Map<String, Object>> departments() {
        Map<String, Long> placedByDept = selectionRepo.findByPublishedTrue().stream()
                .filter(s -> "SELECTED".equalsIgnoreCase(s.getSelectionStatus()))
                .collect(Collectors.groupingBy(s -> s.getDepartment() == null ? "Other" : s.getDepartment(),
                        Collectors.mapping(SelectionResult::getStudentId, Collectors.collectingAndThen(Collectors.toSet(), s -> (long) s.size()))));
        return placedByDept.entrySet().stream()
                .map(e -> Map.<String, Object>of("department", e.getKey(), "placed", e.getValue()))
                .toList();
    }

    @GetMapping("/companies")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public List<Map<String, Object>> companies() {
        Map<String, Long> byComp = selectionRepo.findByPublishedTrue().stream()
                .filter(s -> "SELECTED".equalsIgnoreCase(s.getSelectionStatus()))
                .collect(Collectors.groupingBy(s -> s.getCompanyName() == null ? "Unknown" : s.getCompanyName(), Collectors.counting()));
        return byComp.entrySet().stream()
                .map(e -> Map.<String, Object>of("company", e.getKey(), "selections", e.getValue()))
                .toList();
    }

    @GetMapping("/placement-trends")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public List<Map<String, Object>> trends() {
        Map<String, Long> byMonth = selectionRepo.findByPublishedTrue().stream()
                .filter(s -> "SELECTED".equalsIgnoreCase(s.getSelectionStatus()) && s.getSelectionDate() != null)
                .collect(Collectors.groupingBy(s -> s.getSelectionDate().toString().substring(0, 7), Collectors.counting()));
        return byMonth.entrySet().stream()
                .sorted(Map.Entry.comparingByKey())
                .map(e -> Map.<String, Object>of("month", e.getKey(), "selections", e.getValue()))
                .toList();
    }
}
