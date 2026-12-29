package com.dreamit.placement.event;

import com.dreamit.placement.entity.OutboxEvent;
import com.dreamit.placement.repository.OutboxEventRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Reliable transactional outbox publisher for PlacementService Kafka topics.
 */
@Component
public class OutboxPublisher {
    private static final Logger log = LoggerFactory.getLogger(OutboxPublisher.class);
    private final OutboxEventRepository outboxRepo;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public OutboxPublisher(OutboxEventRepository outboxRepo, KafkaTemplate<String, String> kafkaTemplate) {
        this.outboxRepo = outboxRepo;
        this.kafkaTemplate = kafkaTemplate;
    }

    @Scheduled(fixedDelay = 5000)
    @Transactional
    public void publishPending() {
        List<OutboxEvent> pending = outboxRepo.findTop50ByPublishedFalseOrderByIdAsc();
        for (OutboxEvent evt : pending) {
            try {
                kafkaTemplate.send(evt.getTopic(), evt.getEventId(), evt.getPayloadJson()).get();
                evt.setPublished(true);
                outboxRepo.save(evt);
                log.info("Published Kafka event topic={} eventId={} type={}", evt.getTopic(), evt.getEventId(), evt.getEventType());
            } catch (Exception ex) {
                log.warn("Kafka publish deferred for eventId={}: {}", evt.getEventId(), ex.getMessage());
                break;
            }
        }
    }
}
