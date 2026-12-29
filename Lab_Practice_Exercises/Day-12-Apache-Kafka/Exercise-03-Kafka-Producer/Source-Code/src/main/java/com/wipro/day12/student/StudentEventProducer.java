package com.wipro.day12.student;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.SendResult;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;

@Service
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);

    private final KafkaTemplate<String, StudentEvent> kafkaTemplate;
    private final String topicName;

    public StudentEventProducer(
            KafkaTemplate<String, StudentEvent> kafkaTemplate,
            @Value("${app.kafka.topic:student-events}") String topicName) {
        this.kafkaTemplate = kafkaTemplate;
        this.topicName = topicName;
    }

    public PublishResult publishStudentRegisteredEvent(Student student) {
        StudentEvent event = new StudentEvent(
                UUID.randomUUID().toString(),
                "STUDENT_REGISTERED",
                student.getId(),
                student.getName(),
                student.getEmail(),
                student.getDepartment(),
                student.getSemester(),
                Instant.now().toString()
        );

        String key = String.valueOf(student.getId());
        try {
            CompletableFuture<SendResult<String, StudentEvent>> future =
                    kafkaTemplate.send(topicName, key, event);
            SendResult<String, StudentEvent> result = future.get(3, TimeUnit.SECONDS);
            int partition = result != null && result.getRecordMetadata() != null
                    ? result.getRecordMetadata().partition() : -1;
            long offset = result != null && result.getRecordMetadata() != null
                    ? result.getRecordMetadata().offset() : -1L;
            log.info("[Kafka Producer] Published event {} to topic={} partition={} offset={}",
                    event.eventId(), topicName, partition, offset);
            return new PublishResult(true, topicName, partition, offset, event, "Event published to Kafka broker.");
        } catch (Exception ex) {
            log.warn("[Kafka Producer] Could not publish event {} to topic={} (is Kafka running?): {}",
                    event.eventId(), topicName, ex.getMessage());
            return new PublishResult(false, topicName, -1, -1L, event,
                    "Student saved, but Kafka broker is unavailable: " + ex.getMessage());
        }
    }

    public record PublishResult(
            boolean published,
            String topic,
            int partition,
            long offset,
            StudentEvent event,
            String message
    ) {}
}
