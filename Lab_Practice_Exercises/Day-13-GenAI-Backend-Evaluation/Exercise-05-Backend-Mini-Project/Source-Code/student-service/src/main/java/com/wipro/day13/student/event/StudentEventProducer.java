package com.wipro.day13.student.event;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);

    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;
    private final String topic;

    @Value("${app.kafka.enabled:true}")
    private boolean kafkaEnabled;

    public StudentEventProducer(
            KafkaTemplate<String, String> kafkaTemplate,
            ObjectMapper objectMapper,
            @Value("${app.kafka.topic.student-events:student-events}") String topic) {
        this.kafkaTemplate = kafkaTemplate;
        this.objectMapper = objectMapper;
        this.topic = topic;
    }

    public void publish(StudentEvent event) {
        if (!kafkaEnabled) {
            log.debug("Kafka publishing disabled; skipping event {} for studentId={}",
                    event.eventType(), event.studentId());
            return;
        }
        try {
            String json = objectMapper.writeValueAsString(event);
            kafkaTemplate.send(topic, String.valueOf(event.studentId()), json)
                    .whenComplete((result, ex) -> {
                        if (ex != null) {
                            log.warn("Kafka broker unavailable; could not publish event {} for studentId={}: {}",
                                    event.eventType(), event.studentId(), ex.getMessage());
                        } else {
                            log.info("Published Kafka event {} to topic={} studentId={}",
                                    event.eventType(), topic, event.studentId());
                        }
                    });
        } catch (JsonProcessingException | RuntimeException ex) {
            log.warn("Kafka publish skipped gracefully for studentId={}: {}",
                    event.studentId(), ex.getMessage());
        }
    }
}
