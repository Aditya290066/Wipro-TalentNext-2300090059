package com.wipro.day13.student;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day13.student.event.StudentEvent;
import com.wipro.day13.student.event.StudentEventProducer;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.concurrent.CompletableFuture;

import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentEventProducerTest {

    @Mock
    private KafkaTemplate<String, String> kafkaTemplate;

    @Test
    void publishesStudentCreatedEventToTopic() {
        StudentEventProducer producer = new StudentEventProducer(kafkaTemplate, new ObjectMapper(), "student-events");
        ReflectionTestUtils.setField(producer, "kafkaEnabled", true);
        when(kafkaTemplate.send(eq("student-events"), eq("1"), anyString()))
                .thenReturn(CompletableFuture.completedFuture(null));

        producer.publish(new StudentEvent(1L, "Aarav Sharma", "aarav@wipro.edu", "STUDENT_CREATED"));

        verify(kafkaTemplate).send(eq("student-events"), eq("1"), anyString());
    }
}
