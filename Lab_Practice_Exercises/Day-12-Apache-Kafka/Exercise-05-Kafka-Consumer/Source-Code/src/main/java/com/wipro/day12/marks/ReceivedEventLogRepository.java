package com.wipro.day12.marks;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ReceivedEventLogRepository extends JpaRepository<ReceivedEventLog, Long> {
    boolean existsByEventId(String eventId);
}
