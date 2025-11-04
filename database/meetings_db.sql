CREATE DATABASE IF NOT EXISTS meetings_db;
USE meetings_db;


CREATE TABLE IF NOT EXISTS teams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS meetings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    team_id INT NOT NULL,
    start_datetime DATETIME NOT NULL,
    end_datetime DATETIME NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE
);


INSERT INTO teams (name) VALUES 
('Team UI'),
('Team Mobile'),
('Team React'),
('Team Backend'),
('Team DevOps');


INSERT INTO meetings (team_id, start_datetime, end_datetime, description) VALUES
(1, '2025-11-05 09:00:00', '2025-11-05 10:00:00', 'Sprint planning meeting'),
(1, '2025-11-05 14:00:00', '2025-11-05 15:00:00', 'Design review'),
(2, '2025-11-05 10:00:00', '2025-11-05 11:30:00', 'iOS app architecture discussion'),
(2, '2025-11-06 13:00:00', '2025-11-06 14:00:00', 'Testing strategy meeting'),
(3, '2025-11-05 11:00:00', '2025-11-05 12:00:00', 'Component library review'),
(3, '2025-11-07 09:00:00', '2025-11-07 10:30:00', 'React 19 migration planning'),
(4, '2025-11-05 15:00:00', '2025-11-05 16:00:00', 'API design meeting'),
(5, '2025-11-06 10:00:00', '2025-11-06 11:00:00', 'CI/CD pipeline improvements');
