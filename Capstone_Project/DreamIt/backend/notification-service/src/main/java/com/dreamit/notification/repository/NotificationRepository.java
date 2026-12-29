package com.dreamit.notification.repository;

import com.dreamit.notification.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    boolean existsByEventId(String eventId);
    List<Notification> findByRecipientUserIdOrderByCreatedAtDesc(Long recipientUserId);
    long countByRecipientUserIdAndReadStatusFalse(Long recipientUserId);

    @Modifying
    @Query("update Notification n set n.readStatus = true, n.readAt = CURRENT_TIMESTAMP where n.recipientUserId = :userId and n.readStatus = false")
    int markAllReadForUser(Long userId);
}
