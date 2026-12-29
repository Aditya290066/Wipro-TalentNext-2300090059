package com.dreamit.notification.consumer;

import com.dreamit.notification.entity.Notification;
import com.dreamit.notification.repository.NotificationRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Idempotent Kafka consumer listening to all DreamIT placement and application lifecycle topics.
 */
@Component
public class PlacementEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(PlacementEventConsumer.class);
    private final NotificationRepository repo;
    private final ObjectMapper objectMapper;

    public PlacementEventConsumer(NotificationRepository repo, ObjectMapper objectMapper) {
        this.repo = repo;
        this.objectMapper = objectMapper;
    }

    @KafkaListener(
            topics = {
                    "placement-created",
                    "placement-activated",
                    "placement-updated",
                    "placement-cancelled",
                    "application-submitted",
                    "application-status-updated",
                    "test-result-published",
                    "interview-scheduled",
                    "interview-rescheduled",
                    "interview-cancelled",
                    "selection-updated"
            },
            groupId = "dreamit-notification-group"
    )
    @Transactional
    public void onEvent(String rawMessage) {
        try {
            JsonNode root = objectMapper.readTree(rawMessage);
            String eventId = root.path("eventId").asText();
            if (eventId.isBlank() || repo.existsByEventId(eventId)) {
                log.info("Skipping duplicate or missing eventId={}", eventId);
                return;
            }
            String eventType = root.path("eventType").asText("INFO");
            JsonNode payload = root.path("payload");
            long recipientId = payload.has("recipientUserId") ? payload.get("recipientUserId").asLong() : 0L;
            if (recipientId == 0L) {
                log.info("Broadcast event logged without direct recipient eventType={} eventId={}", eventType, eventId);
                return;
            }

            Notification n = new Notification();
            n.setEventId(eventId);
            n.setRecipientUserId(recipientId);
            n.setNotificationType(eventType);
            n.setTitle(payload.path("title").asText(eventType.replace('_', ' ')));
            n.setMessage(payload.path("message").asText("You have a new placement update."));
            if (payload.has("applicationId")) n.setRelatedEntityId(payload.get("applicationId").asLong());
            repo.save(n);
            log.info("Persisted notification eventId={} recipientUserId={} type={}", eventId, recipientId, eventType);
        } catch (Exception ex) {
            log.error("Failed processing Kafka event: {}", ex.getMessage());
            throw new IllegalStateException("Kafka event processing error", ex);
        }
    }
}
