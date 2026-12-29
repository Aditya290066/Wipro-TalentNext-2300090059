package com.wipro.day12.marks;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentEventConsumerTest {

    @Mock
    private MarkRepository markRepository;

    @Mock
    private ReceivedEventLogRepository eventLogRepository;

    @InjectMocks
    private StudentEventConsumer consumer;

    @Test
    void consumesNewStudentEventAndCreatesPendingMark() {
        StudentEvent event = new StudentEvent(
                "evt-101", "STUDENT_REGISTERED", 5L,
                "Meera Nair", "meera@wipro.edu", "CS", 6, "2026-12-29T06:00:00Z");

        when(eventLogRepository.existsByEventId("evt-101")).thenReturn(false);
        when(markRepository.existsByStudentIdAndCourseCode(5L, "ORIENTATION")).thenReturn(false);

        consumer.consumeStudentEvent(event);

        ArgumentCaptor<ReceivedEventLog> logCaptor = ArgumentCaptor.forClass(ReceivedEventLog.class);
        verify(eventLogRepository).save(logCaptor.capture());
        assertThat(logCaptor.getValue().getEventId()).isEqualTo("evt-101");
        assertThat(logCaptor.getValue().getStudentName()).isEqualTo("Meera Nair");

        ArgumentCaptor<Mark> markCaptor = ArgumentCaptor.forClass(Mark.class);
        verify(markRepository).save(markCaptor.capture());
        assertThat(markCaptor.getValue().getStudentId()).isEqualTo(5L);
        assertThat(markCaptor.getValue().getStatus()).isEqualTo("PENDING");
        assertThat(markCaptor.getValue().getGrade()).isEqualTo("N/A");
    }

    @Test
    void ignoresDuplicateEventIdForIdempotency() {
        StudentEvent event = new StudentEvent(
                "evt-dup", "STUDENT_REGISTERED", 5L,
                "Meera Nair", "meera@wipro.edu", "CS", 6, "2026-12-29T06:00:00Z");

        when(eventLogRepository.existsByEventId("evt-dup")).thenReturn(true);

        consumer.consumeStudentEvent(event);

        verify(eventLogRepository, never()).save(any());
        verify(markRepository, never()).save(any());
    }
}
