package com.wipro.day12.marks;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);
    static final String TOPIC_NAME = "student-events";
    static final String DEFAULT_COURSE_CODE = "ORIENTATION";

    private final MarkRepository markRepository;
    private final ReceivedEventLogRepository eventLogRepository;

    public StudentEventConsumer(MarkRepository markRepository,
                                ReceivedEventLogRepository eventLogRepository) {
        this.markRepository = markRepository;
        this.eventLogRepository = eventLogRepository;
    }

    @KafkaListener(topics = "${app.kafka.topic:student-events}", groupId = "${spring.kafka.consumer.group-id:marks-service-group}")
    @Transactional
    public void consumeStudentEvent(StudentEvent event) {
        log.info("[Kafka Consumer] Received {} eventId={} studentId={} name={}",
                event.eventType(), event.eventId(), event.studentId(), event.name());

        if (eventLogRepository.existsByEventId(event.eventId())) {
            log.info("[Kafka Consumer] Duplicate eventId={} ignored for idempotency.", event.eventId());
            return;
        }

        ReceivedEventLog logEntry = new ReceivedEventLog(
                event.eventId(),
                event.eventType(),
                event.studentId(),
                event.name(),
                event.email(),
                event.department(),
                event.semester(),
                TOPIC_NAME,
                Instant.now().toString()
        );
        eventLogRepository.save(logEntry);

        if (!markRepository.existsByStudentIdAndCourseCode(event.studentId(), DEFAULT_COURSE_CODE)) {
            Mark pendingMark = new Mark(
                    null,
                    event.studentId(),
                    event.name(),
                    DEFAULT_COURSE_CODE,
                    0,
                    "N/A",
                    "PENDING"
            );
            markRepository.save(pendingMark);
            log.info("[Kafka Consumer] Created initial PENDING mark record for studentId={}", event.studentId());
        }
    }
}
