package com.dreamit.notification.controller;

import com.dreamit.notification.entity.Notification;
import com.dreamit.notification.repository.NotificationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationRepository repo;

    public NotificationController(NotificationRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Notification> myNotifications(@AuthenticationPrincipal Jwt jwt) {
        return repo.findByRecipientUserIdOrderByCreatedAtDesc(Long.parseLong(jwt.getSubject()));
    }

    @GetMapping("/unread-count")
    public Map<String, Long> unreadCount(@AuthenticationPrincipal Jwt jwt) {
        return Map.of("unreadCount", repo.countByRecipientUserIdAndReadStatusFalse(Long.parseLong(jwt.getSubject())));
    }

    @PutMapping("/{id}/read")
    @Transactional
    public Notification markRead(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
        Notification n = repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Notification not found."));
        if (!n.getRecipientUserId().equals(Long.parseLong(jwt.getSubject()))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You may only update your own notifications.");
        }
        n.setReadStatus(true);
        n.setReadAt(Instant.now());
        return repo.save(n);
    }

    @PutMapping("/read-all")
    @Transactional
    public Map<String, Object> markAllRead(@AuthenticationPrincipal Jwt jwt) {
        int updated = repo.markAllReadForUser(Long.parseLong(jwt.getSubject()));
        return Map.of("success", true, "updated", updated);
    }
}
