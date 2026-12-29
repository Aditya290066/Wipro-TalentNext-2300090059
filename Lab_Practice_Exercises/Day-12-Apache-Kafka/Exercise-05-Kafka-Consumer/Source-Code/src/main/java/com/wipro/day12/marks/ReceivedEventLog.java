package com.wipro.day12.marks;

import jakarta.persistence.*;

@Entity
@Table(name = "received_events")
public class ReceivedEventLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "event_id", unique = true, nullable = false)
    private String eventId;

    @Column(name = "event_type", nullable = false)
    private String eventType;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(name = "student_name", nullable = false)
    private String studentName;

    @Column(name = "student_email", nullable = false)
    private String studentEmail;

    private String department;

    private int semester;

    private String topic;

    @Column(name = "received_at", nullable = false)
    private String receivedAt;

    public ReceivedEventLog() {}

    public ReceivedEventLog(String eventId, String eventType, Long studentId, String studentName,
                            String studentEmail, String department, int semester, String topic, String receivedAt) {
        this.eventId = eventId;
        this.eventType = eventType;
        this.studentId = studentId;
        this.studentName = studentName;
        this.studentEmail = studentEmail;
        this.department = department;
        this.semester = semester;
        this.topic = topic;
        this.receivedAt = receivedAt;
    }

    public Long getId() { return id; }
    public String getEventId() { return eventId; }
    public String getEventType() { return eventType; }
    public Long getStudentId() { return studentId; }
    public String getStudentName() { return studentName; }
    public String getStudentEmail() { return studentEmail; }
    public String getDepartment() { return department; }
    public int getSemester() { return semester; }
    public String getTopic() { return topic; }
    public String getReceivedAt() { return receivedAt; }
}
