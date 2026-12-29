-- Day 03: Foreign Key and JOIN verification queries

-- 1. Inspect all foreign keys created across wipro_day03_* schemas
SELECT
    TABLE_SCHEMA,
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA LIKE 'wipro_day03_%'
  AND REFERENCED_TABLE_NAME IS NOT NULL
ORDER BY TABLE_SCHEMA, TABLE_NAME;

-- 2. One-to-One JOIN verification (wipro_day03_onetoone)
SELECT s.student_id, s.student_name, s.email, a.city, a.state, a.pincode
FROM wipro_day03_onetoone.students s
JOIN wipro_day03_onetoone.addresses a ON s.address_id = a.address_id;

-- 3. One-to-Many JOIN verification (wipro_day03_onetomany)
SELECT d.department_id, d.department_name, s.student_id, s.student_name, s.email
FROM wipro_day03_onetomany.departments d
LEFT JOIN wipro_day03_onetomany.students s ON d.department_id = s.department_id
ORDER BY d.department_id, s.student_id;

-- 4. Many-to-One JOIN verification (wipro_day03_manytoone)
SELECT s.student_id, s.student_name, s.department_id, d.department_name, d.hod_name
FROM wipro_day03_manytoone.students s
JOIN wipro_day03_manytoone.departments d ON s.department_id = d.department_id;

-- 5. Many-to-Many JOIN verification (wipro_day03_manytomany)
SELECT s.student_name, c.course_code, c.course_title
FROM wipro_day03_manytomany.student_courses sc
JOIN wipro_day03_manytomany.students s ON sc.student_id = s.student_id
JOIN wipro_day03_manytomany.courses c ON sc.course_id = c.course_id
ORDER BY s.student_name, c.course_code;

-- 6. JPQL schema JOIN verification (wipro_day03_jpql)
SELECT s.student_name, s.department_code, s.marks, d.department_name
FROM wipro_day03_jpql.students s
JOIN wipro_day03_jpql.departments d ON s.department_id = d.department_id
ORDER BY s.marks DESC;
