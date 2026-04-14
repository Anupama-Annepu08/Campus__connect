-- CampusConnect MySQL Setup Script
-- Run this ONCE in MySQL Workbench or MySQL CLI before starting the app

CREATE DATABASE IF NOT EXISTS campusconnect;
USE campusconnect;

-- Tables are auto-created by Hibernate (spring.jpa.hibernate.ddl-auto=update)
-- This script just ensures the database exists.

-- ──────────────────────────────────────────
-- Optional: Insert a default admin account
-- (password: admin123)
-- ──────────────────────────────────────────
INSERT IGNORE INTO users (full_name, email, password, role, college_name, phone_number, created_at)
VALUES ('Admin User', 'admin@campusconnect.com', 'admin123', 'ADMIN', 'Campus College', '9999999999', NOW());
