CREATE DATABASE IF NOT EXISTS study_summary CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE study_summary;

CREATE TABLE IF NOT EXISTS study_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date DATE NOT NULL UNIQUE,
    study_time DECIMAL(4, 2) NOT NULL COMMENT '学习时间（小时）',
    content TEXT NOT NULL COMMENT '学习内容',
    self_criticism TEXT COMMENT '自我批评',
    personal_progress TEXT COMMENT '个人进步',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_date (date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
