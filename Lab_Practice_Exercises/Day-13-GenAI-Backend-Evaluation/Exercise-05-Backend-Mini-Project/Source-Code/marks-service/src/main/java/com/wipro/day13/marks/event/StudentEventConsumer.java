package com.wipro.day13.marks.event;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day13.marks.entity.StudentEventLog;
import com.wipro.day13.marks.repository.StudentEventLogRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);

    private final StudentEventLogRepository eventLogRepository;
    private final ObjectMapper objectMapper;

    public StudentEventConsumer(StudentEventLogRepository eventLogRepository, ObjectMapper objectMapper) {
        this.eventLogRepository = eventLogRepository;
        this.objectMapper = objectMapper;
    }

    @KafkaListener(topics = "${app.kafka.topic.student-events:student-events}", groupId = "day13-marks-group")
    public void consume(String rawPayload) {
        try {
            StudentEvent event = objectMapper.readValue(rawPayload, StudentEvent.class);
            long studentId = event.studentId() != null ? event.studentId() : 0L;
            String eventType = event.eventType() != null ? event.eventType() : "UNKNOWN";
            eventLogRepository.save(new StudentEventLog(studentId, eventType, truncate(rawPayload, 500)));
            log.info("Consumed Kafka student-event: studentId={} type={}", studentId, eventType);
        } catch (JsonProcessingException ex) {
            log.warn("Failed to parse Kafka student-event payload: {}", ex.getMessage());
            eventLogRepository.save(new StudentEventLog(0L, "PARSE_ERROR", truncate(rawPayload, 500)));
        }
    }

    private String truncate(String value, int maxLen) {
        if (value == null) return "";
        return value.length() <= maxLen ? value : value.substring(0, maxLen);
    }
}
