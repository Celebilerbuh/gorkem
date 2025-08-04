-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS teminat_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE teminat_db;

-- Drop tables if they exist (in correct order due to foreign keys)
DROP TABLE IF EXISTS letters;
DROP TABLE IF EXISTS credits;
DROP TABLE IF EXISTS exchange_rates;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS banks;

-- Create banks table
CREATE TABLE banks (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(10) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL
);

-- Create projects table
CREATE TABLE projects (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL
);

-- Create letters table
CREATE TABLE letters (
  id VARCHAR(36) PRIMARY KEY,
  letter_number VARCHAR(100) NOT NULL,
  bank_id VARCHAR(36) NOT NULL,
  project_id VARCHAR(36) NOT NULL,
  amount DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  currency VARCHAR(3) NOT NULL DEFAULT 'TRY',
  issue_date DATE NOT NULL,
  expiry_date DATE NOT NULL,
  type VARCHAR(50) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
  FOREIGN KEY (bank_id) REFERENCES banks(id) ON DELETE CASCADE,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

-- Create credits table
CREATE TABLE credits (
  id VARCHAR(36) PRIMARY KEY,
  bank_id VARCHAR(36) NOT NULL,
  project_id VARCHAR(36) NOT NULL,
  amount DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  currency VARCHAR(3) NOT NULL DEFAULT 'TRY',
  interest_rate DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
  FOREIGN KEY (bank_id) REFERENCES banks(id) ON DELETE CASCADE,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

-- Create exchange_rates table
CREATE TABLE exchange_rates (
  id VARCHAR(36) PRIMARY KEY,
  from_currency VARCHAR(3) NOT NULL,
  to_currency VARCHAR(3) NOT NULL,
  rate DECIMAL(10,6) NOT NULL,
  date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Insert sample data
INSERT INTO banks (id, name, code) VALUES
(UUID(), 'Türkiye İş Bankası', 'ISBANK'),
(UUID(), 'Garanti BBVA', 'GARANTI'),
(UUID(), 'Yapı Kredi Bankası', 'YAPIKREDI'),
(UUID(), 'Akbank', 'AKBANK'),
(UUID(), 'Ziraat Bankası', 'ZIRAAT');

INSERT INTO projects (id, name, description) VALUES
(UUID(), 'Ankara Metro Projesi', 'Ankara metro hattı genişletme projesi'),
(UUID(), 'İstanbul Köprü Projesi', 'Yeni köprü inşaat projesi'),
(UUID(), 'İzmir Liman Projesi', 'Liman modernizasyon projesi'),
(UUID(), 'Bursa Hastane Projesi', 'Şehir hastanesi inşaat projesi');

-- Insert sample letters
INSERT INTO letters (id, letter_number, bank_id, project_id, amount, currency, issue_date, expiry_date, type, status)
SELECT 
  UUID(),
  CONCAT('TM-', LPAD(ROW_NUMBER() OVER (ORDER BY b.name), 4, '0')),
  b.id,
  p.id,
  ROUND(RAND() * 1000000 + 100000, 2),
  'TRY',
  DATE_SUB(CURDATE(), INTERVAL FLOOR(RAND() * 365) DAY),
  DATE_ADD(CURDATE(), INTERVAL FLOOR(RAND() * 365) + 30 DAY),
  CASE FLOOR(RAND() * 4)
    WHEN 0 THEN 'Teminat Mektubu'
    WHEN 1 THEN 'Avans Teminat Mektubu'
    WHEN 2 THEN 'Kesin Teminat Mektubu'
    ELSE 'Geçici Teminat Mektubu'
  END,
  CASE WHEN RAND() > 0.2 THEN 'active' ELSE 'inactive' END
FROM banks b
CROSS JOIN projects p
LIMIT 20;

-- Insert sample credits
INSERT INTO credits (id, bank_id, project_id, amount, currency, interest_rate, start_date, end_date, status)
SELECT 
  UUID(),
  b.id,
  p.id,
  ROUND(RAND() * 5000000 + 500000, 2),
  'TRY',
  ROUND(RAND() * 20 + 5, 2),
  DATE_SUB(CURDATE(), INTERVAL FLOOR(RAND() * 180) DAY),
  DATE_ADD(CURDATE(), INTERVAL FLOOR(RAND() * 1095) + 365 DAY),
  CASE WHEN RAND() > 0.3 THEN 'active' ELSE 'inactive' END
FROM banks b
CROSS JOIN projects p
LIMIT 15;

-- Insert sample exchange rates
INSERT INTO exchange_rates (id, from_currency, to_currency, rate, date) VALUES
(UUID(), 'USD', 'TRY', 32.50, CURDATE()),
(UUID(), 'EUR', 'TRY', 35.20, CURDATE()),
(UUID(), 'GBP', 'TRY', 40.80, CURDATE()),
(UUID(), 'TRY', 'USD', 0.0308, CURDATE()),
(UUID(), 'TRY', 'EUR', 0.0284, CURDATE());

-- Create indexes for better performance
CREATE INDEX idx_letters_bank_id ON letters(bank_id);
CREATE INDEX idx_letters_project_id ON letters(project_id);
CREATE INDEX idx_letters_status ON letters(status);
CREATE INDEX idx_letters_expiry_date ON letters(expiry_date);

CREATE INDEX idx_credits_bank_id ON credits(bank_id);
CREATE INDEX idx_credits_project_id ON credits(project_id);
CREATE INDEX idx_credits_status ON credits(status);
CREATE INDEX idx_credits_end_date ON credits(end_date);

CREATE INDEX idx_exchange_rates_currencies ON exchange_rates(from_currency, to_currency);
CREATE INDEX idx_exchange_rates_date ON exchange_rates(date);
