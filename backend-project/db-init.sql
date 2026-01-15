-- DB initialization script for EPMS sample app
-- Run this once to create tables expected by the code.

CREATE DATABASE IF NOT EXISTS epms;
USE epms;

-- Departments
CREATE TABLE IF NOT EXISTS Departments (
  DepartmentCode VARCHAR(16) PRIMARY KEY,
  DepartmentName VARCHAR(128) NOT NULL,
  GrossSalary DECIMAL(12,2) DEFAULT 0
);

-- Employeesa
CREATE TABLE IF NOT EXISTS Employees (
  employeeNumber INT AUTO_INCREMENT PRIMARY KEY,
  FirstName VARCHAR(100),
  LastName VARCHAR(100),
  Position VARCHAR(100),
  Address VARCHAR(255),
  Telephone VARCHAR(50),
  Gender VARCHAR(16),
  hiredDate DATE,
  DepartmentCode VARCHAR(16),
  FOREIGN KEY (DepartmentCode) REFERENCES Departments(DepartmentCode)
);

-- Salary
CREATE TABLE IF NOT EXISTS Salary (
  salaryId INT AUTO_INCREMENT PRIMARY KEY,
  employeeNumber INT NOT NULL,
  month VARCHAR(7) NOT NULL, -- YYYY-MM
  GrossSalary DECIMAL(12,2) DEFAULT 0,
  TotalDeduction DECIMAL(12,2) DEFAULT 0,
  NetSalary DECIMAL(12,2) DEFAULT 0,
  FOREIGN KEY (employeeNumber) REFERENCES Employees(employeeNumber)
);

-- Users (auth)
CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

-- Helpful sample data (optional)
INSERT IGNORE INTO Departments (DepartmentCode, DepartmentName, GrossSalary) VALUES
('HR','Human Resources', 50000.00),
('IT','Information Technology', 60000.00);
