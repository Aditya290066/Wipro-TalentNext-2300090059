CREATE TABLE IF NOT EXISTS eligibility_criteria (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    drive_id BIGINT NOT NULL,
    minimum_cgpa DECIMAL(4,2) NOT NULL DEFAULT 0.00,
    minimum_tenth_percentage DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    minimum_twelfth_percentage DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    maximum_active_backlogs INT NOT NULL DEFAULT 0,
    eligible_departments_csv VARCHAR(300),
    eligible_graduation_years_csv VARCHAR(120),
    required_skills_csv VARCHAR(500),
    academic_verification_required BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uk_criteria_drive UNIQUE (drive_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
