CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    auth_user_id BIGINT UNIQUE,
    student_id VARCHAR(50) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(190) NOT NULL,
    phone_number VARCHAR(30),
    department VARCHAR(50) NOT NULL,
    specialization VARCHAR(120),
    graduation_year INT NOT NULL,
    career_objective TEXT,
    github_url VARCHAR(255),
    linkedin_url VARCHAR(255),
    portfolio_url VARCHAR(255),
    resume_reference VARCHAR(255),
    resume_original_name VARCHAR(255),
    archived BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uk_students_roll UNIQUE (student_id),
    CONSTRAINT uk_students_email UNIQUE (email),
    INDEX idx_students_dept (department),
    INDEX idx_students_year (graduation_year)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS academic_details (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_pk BIGINT NOT NULL,
    tenth_board VARCHAR(80),
    tenth_percentage DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    twelfth_board VARCHAR(80),
    twelfth_percentage DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    cgpa DECIMAL(4,2) NOT NULL DEFAULT 0.00,
    active_backlogs INT NOT NULL DEFAULT 0,
    cleared_backlogs INT NOT NULL DEFAULT 0,
    verification_status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    verified_by VARCHAR(150),
    verified_at TIMESTAMP NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_academics_student FOREIGN KEY (student_pk) REFERENCES students (id) ON DELETE CASCADE,
    CONSTRAINT uk_academics_student UNIQUE (student_pk),
    INDEX idx_academics_cgpa (cgpa),
    INDEX idx_academics_verif (verification_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS student_skills (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_pk BIGINT NOT NULL,
    skill_name VARCHAR(100) NOT NULL,
    skill_type VARCHAR(20) NOT NULL DEFAULT 'TECHNICAL',
    CONSTRAINT fk_skills_student FOREIGN KEY (student_pk) REFERENCES students (id) ON DELETE CASCADE,
    INDEX idx_skills_student (student_pk)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS semester_results (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_pk BIGINT NOT NULL,
    semester_number INT NOT NULL,
    sgpa DECIMAL(4,2) NOT NULL,
    CONSTRAINT fk_sem_student FOREIGN KEY (student_pk) REFERENCES students (id) ON DELETE CASCADE,
    CONSTRAINT uk_sem_student UNIQUE (student_pk, semester_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
