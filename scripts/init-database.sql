-- Create database
CREATE DATABASE IF NOT EXISTS guarantee_letters;
USE guarantee_letters;

-- Create banks table
CREATE TABLE IF NOT EXISTS banks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) NOT NULL UNIQUE,
  contact_info TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create guarantee_letters table
CREATE TABLE IF NOT EXISTS guarantee_letters (
  id INT AUTO_INCREMENT PRIMARY KEY,
  letter_number VARCHAR(100) NOT NULL UNIQUE,
  bank_id INT NOT NULL,
  project_id INT NOT NULL,
  amount DECIMAL(15,2) NOT NULL,
  currency VARCHAR(3) NOT NULL DEFAULT 'TRY',
  issue_date DATE NOT NULL,
  expiry_date DATE NOT NULL,
  type VARCHAR(100) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (bank_id) REFERENCES banks(id) ON DELETE CASCADE,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

-- Create credits table
CREATE TABLE IF NOT EXISTS credits (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bank_id INT NOT NULL,
  project_id INT NOT NULL,
  amount DECIMAL(15,2) NOT NULL,
  currency VARCHAR(3) NOT NULL DEFAULT 'TRY',
  interest_rate DECIMAL(5,2) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (bank_id) REFERENCES banks(id) ON DELETE CASCADE,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

-- Insert sample data
INSERT INTO banks (name, code, contact_info) VALUES
('Türkiye İş Bankası', 'ISBANK', 'İstanbul Merkez Şube'),
('Garanti BBVA', 'GARANTI', 'Ankara Kızılay Şube'),
('Yapı Kredi Bankası', 'YAPIKREDI', 'İzmir Konak Şube');

INSERT INTO projects (name, description, start_date, end_date) VALUES
('Konut Projesi A', 'İstanbul Kadıköy konut projesi', '2024-01-01', '2025-12-31'),
('Alışveriş Merkezi B', 'Ankara AVM projesi', '2024-03-01', '2026-02-28'),
('Ofis Kompleksi C', 'İzmir ofis kompleksi', '2024-06-01', '2025-05-31');

INSERT INTO guarantee_letters (letter_number, bank_id, project_id, amount, currency, issue_date, expiry_date, type, status) VALUES
('TM-2024-001', 1, 1, 500000.00, 'TRY', '2024-01-15', '2025-01-15', 'Kesin Teminat', 'active'),
('TM-2024-002', 2, 2, 750000.00, 'TRY', '2024-02-01', '2025-02-01', 'Geçici Teminat', 'active'),
('TM-2024-003', 3, 3, 300000.00, 'TRY', '2024-03-15', '2024-12-15', 'İlk Teminat', 'active');

INSERT INTO credits (bank_id, project_id, amount, currency, interest_rate, start_date, end_date, status) VALUES
(1, 1, 2000000.00, 'TRY', 15.50, '2024-01-01', '2026-01-01', 'active'),
(2, 2, 3500000.00, 'TRY', 16.25, '2024-03-01', '2027-03-01', 'active'),
(3, 3, 1500000.00, 'TRY', 14.75, '2024-06-01', '2025-12-01', 'active');
