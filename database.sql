CREATE DATABASE IF NOT EXISTS portfolio_db;

USE portfolio_db;

CREATE TABLE IF NOT EXISTS projects(
    id INT PRIMARY KEY AUTO_INCREMENT,
    project_name VARCHAR(100),
    technology VARCHAR(200),
    description TEXT
);

INSERT INTO projects(project_name, technology, description)
VALUES
(
    'Red Alert Manager',
    'HTML, CSS, JavaScript, Flask',
    'Emergency alert management system for sending real-time emergency notifications.'
),
(
    'Patient Monitoring System',
    'HTML, CSS, JavaScript, Flask',
    'Healthcare monitoring system for tracking patient health metrics in real time.'
);