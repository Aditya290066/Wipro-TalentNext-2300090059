-- Day 03: Spring Data JPA Advanced Operations
-- Create isolated schemas (does not modify existing studentdb)

CREATE DATABASE IF NOT EXISTS wipro_day03_paging;
CREATE DATABASE IF NOT EXISTS wipro_day03_onetoone;
CREATE DATABASE IF NOT EXISTS wipro_day03_onetomany;
CREATE DATABASE IF NOT EXISTS wipro_day03_manytoone;
CREATE DATABASE IF NOT EXISTS wipro_day03_manytomany;
CREATE DATABASE IF NOT EXISTS wipro_day03_jpql;

SHOW DATABASES LIKE 'wipro_day03_%';
