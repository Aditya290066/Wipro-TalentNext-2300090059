package com.wipro.day13.marks;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day13.marks.entity.StudentEventLog;
import com.wipro.day13.marks.event.StudentEventConsumer;
import com.wipro.day13.marks.repository.StudentEventLogRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class StudentEventConsumerTest {

    @Mock
    private StudentEventLogRepository eventLogRepository;

    @Test
    void consumesValidStudentCreatedEventAndPersistsLog() {
        StudentEventConsumer consumer = new StudentEventConsumer(eventLogRepository, new ObjectMapper());
        String payload = "{\"studentId\":7,\"name\":\"Meera Rao\",\"email\":\"meera@wipro.edu\",\"eventType\":\"STUDENT_CREATED\"}";

        consumer.consume(payload);

        ArgumentCaptor<StudentEventLog> captor = ArgumentCaptor.forClass(StudentEventLog.class);
        verify(eventLogRepository).save(captor.capture());
        assertThat(captor.getValue().getStudentId()).isEqualTo(7L);
        assertThat(captor.getValue().getEventType()).isEqualTo("STUDENT_CREATED");
    }

    @Test
    void handlesMalformedJsonPayloadGracefully() {
        StudentEventConsumer consumer = new StudentEventConsumer(eventLogRepository, new ObjectMapper());

        consumer.consume("{not-valid-json");

        ArgumentCaptor<StudentEventLog> captor = ArgumentCaptor.forClass(StudentEventLog.class);
        verify(eventLogRepository).save(captor.capture());
        assertThat(captor.getValue().getEventType()).isEqualTo("PARSE_ERROR");
    }
}
