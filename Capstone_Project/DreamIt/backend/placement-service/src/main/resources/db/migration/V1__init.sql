CREATE TABLE IF NOT EXISTS placement_drives (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT NOT NULL,
    company_name VARCHAR(150) NOT NULL,
    created_by VARCHAR(190),
    job_title VARCHAR(180) NOT NULL,
    job_description TEXT NOT NULL,
    responsibilities TEXT,
    employment_type VARCHAR(50) NOT NULL DEFAULT 'Full-Time',
    location VARCHAR(120) NOT NULL,
    package_lpa DECIMAL(10,2) NOT NULL,
    vacancies INT NOT NULL,
    registration_start_date DATE NOT NULL,
    application_deadline DATE NOT NULL,
    drive_date DATE NOT NULL,
    required_skills_csv VARCHAR(500),
    selection_rounds_csv VARCHAR(500),
    status VARCHAR(30) NOT NULL DEFAULT 'DRAFT',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_drive_company (company_id),
    INDEX idx_drive_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS outbox_events (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_id VARCHAR(64) NOT NULL,
    topic VARCHAR(100) NOT NULL,
    event_type VARCHAR(80) NOT NULL,
    payload_json TEXT NOT NULL,
    published BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_placement_outbox_event UNIQUE (event_id),
    INDEX idx_placement_outbox_pub (published)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
