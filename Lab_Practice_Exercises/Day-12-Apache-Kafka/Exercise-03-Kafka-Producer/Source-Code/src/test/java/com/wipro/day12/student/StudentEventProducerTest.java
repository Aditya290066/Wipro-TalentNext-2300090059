package com.wipro.day12.student;

import org.apache.kafka.clients.producer.ProducerRecord;
import org.apache.kafka.clients.producer.RecordMetadata;
import org.apache.kafka.common.TopicPartition;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.SendResult;

import java.util.concurrent.CompletableFuture;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentEventProducerTest {

    @Mock
    private KafkaTemplate<String, StudentEvent> kafkaTemplate;

    @Test
    void publishesStudentRegisteredEventSuccessfully() {
        Student student = new Student(10L, "Ananya Rao", "ananya@wipro.edu", "CS", 6);
        RecordMetadata metadata = new RecordMetadata(
                new TopicPartition("student-events", 1), 0L, 5, 0L, 0, 0);
        SendResult<String, StudentEvent> sendResult = new SendResult<>(
                new ProducerRecord<>("student-events", "10", null), metadata);

        when(kafkaTemplate.send(eq("student-events"), eq("10"), any(StudentEvent.class)))
                .thenReturn(CompletableFuture.completedFuture(sendResult));

        StudentEventProducer producer = new StudentEventProducer(kafkaTemplate, "student-events");
        StudentEventProducer.PublishResult result = producer.publishStudentRegisteredEvent(student);

        assertThat(result.published()).isTrue();
        assertThat(result.topic()).isEqualTo("student-events");
        assertThat(result.partition()).isEqualTo(1);
        assertThat(result.offset()).isEqualTo(5L);

        ArgumentCaptor<StudentEvent> captor = ArgumentCaptor.forClass(StudentEvent.class);
        verify(kafkaTemplate).send(eq("student-events"), eq("10"), captor.capture());
        assertThat(captor.getValue().eventType()).isEqualTo("STUDENT_REGISTERED");
        assertThat(captor.getValue().name()).isEqualTo("Ananya Rao");
        assertThat(captor.getValue().email()).isEqualTo("ananya@wipro.edu");
    }

    @Test
    void handlesBrokerOfflineGracefully() {
        Student student = new Student(11L, "Vikram Joshi", "vikram@wipro.edu", "IT", 4);
        when(kafkaTemplate.send(eq("student-events"), eq("11"), any(StudentEvent.class)))
                .thenReturn(CompletableFuture.failedFuture(new RuntimeException("Broker unavailable")));

        StudentEventProducer producer = new StudentEventProducer(kafkaTemplate, "student-events");
        StudentEventProducer.PublishResult result = producer.publishStudentRegisteredEvent(student);

        assertThat(result.published()).isFalse();
        assertThat(result.message()).contains("Kafka broker is unavailable");
        assertThat(result.event().studentId()).isEqualTo(11L);
    }
}
