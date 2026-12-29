-- DreamIT illustrative development seed data (class of 2027).
-- Note: AuthService seeds BCrypt-hashed demo accounts idempotently on startup when
-- DREAMIT_DEMO_SEED_ENABLED=true.

USE dreamit_company;
INSERT IGNORE INTO companies (id, company_name, industry, headquarters, description, contact_email, status) VALUES
(1, 'Microsoft', 'Software & Cloud', 'Hyderabad / Bengaluru', 'Sample campus record for capstone demonstration.', 'campus@microsoft-demo.example', 'ACTIVE'),
(2, 'Amazon', 'E-Commerce & Cloud', 'Bengaluru', 'Sample campus record for capstone demonstration.', 'campus@amazon-demo.example', 'ACTIVE'),
(3, 'Cisco', 'Networking & Security', 'Bengaluru', 'Sample campus record for capstone demonstration.', 'campus@cisco-demo.example', 'ACTIVE'),
(4, 'Infosys', 'IT Services', 'Pune', 'Sample campus record for capstone demonstration.', 'campus@infosys-demo.example', 'ACTIVE'),
(5, 'Wipro', 'IT Services', 'Bengaluru', 'Sample campus record for capstone demonstration.', 'campus@wipro-demo.example', 'ACTIVE'),
(6, 'Tech Mahindra', 'Digital IT', 'Pune', 'Sample campus record for capstone demonstration.', 'campus@techm-demo.example', 'ACTIVE'),
(7, 'Accenture', 'Consulting', 'Mumbai', 'Sample campus record for capstone demonstration.', 'campus@accenture-demo.example', 'ACTIVE'),
(8, 'Capgemini', 'IT Consulting', 'Mumbai', 'Sample campus record for capstone demonstration.', 'campus@capgemini-demo.example', 'ACTIVE'),
(9, 'TCS', 'IT Services', 'Chennai', 'Sample campus record for capstone demonstration.', 'campus@tcs-demo.example', 'ACTIVE'),
(10, 'Cognizant', 'IT Services', 'Coimbatore', 'Sample campus record for capstone demonstration.', 'campus@cognizant-demo.example', 'ACTIVE');

USE dreamit_placement;
INSERT IGNORE INTO placement_drives (id, company_id, company_name, job_title, job_description, employment_type, location, package_lpa, vacancies, registration_start_date, application_deadline, drive_date, status) VALUES
(1, 1, 'Microsoft', 'Software Engineering Intern + PPO', 'Cloud-native platform engineering (sample drive).', 'Internship + PPO', 'Hyderabad', 25.00, 10, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 14 DAY), DATE_ADD(CURDATE(), INTERVAL 21 DAY), 'ACTIVE'),
(2, 2, 'Amazon', 'SDE-1 (University Graduate)', 'Distributed systems engineering (sample drive).', 'Full-Time', 'Bengaluru', 22.00, 8, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 10 DAY), DATE_ADD(CURDATE(), INTERVAL 18 DAY), 'ACTIVE'),
(3, 3, 'Cisco', 'Network & Security Engineer', 'Security telemetry and networking (sample drive).', 'Full-Time', 'Bengaluru', 18.00, 12, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 12 DAY), DATE_ADD(CURDATE(), INTERVAL 24 DAY), 'ACTIVE');

USE dreamit_eligibility;
INSERT IGNORE INTO eligibility_criteria (drive_id, minimum_cgpa, minimum_tenth_percentage, minimum_twelfth_percentage, maximum_active_backlogs, eligible_departments_csv, eligible_graduation_years_csv, academic_verification_required) VALUES
(1, 7.00, 70.00, 70.00, 0, 'CSE,CSIT,IT,AI & ML,AI & DS', '2026,2027', TRUE),
(2, 7.50, 75.00, 75.00, 0, 'CSE,CSIT,IT,AI & ML,ECE', '2026,2027', TRUE),
(3, 7.00, 65.00, 65.00, 0, 'CSE,CSIT,IT,ECE,EEE', '2026,2027', FALSE);
