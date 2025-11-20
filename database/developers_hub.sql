SET @team1 = 'a1b2c3d4-e5f6-4789-abcd-1234567890a1'; -- Frontend
SET @team2 = 'b2c3d4e5-f6a7-4890-bcde-234567890b22'; -- Backend
SET @team3 = 'c3d4e5f6-a7b8-4901-cdef-34567890c333'; -- DevOps
SET @team4 = 'd4e5f6a7-b8c9-4a12-def0-4567890d4444'; -- QA
SET @team5 = 'e5f6a7b8-c9d0-4b23-ef01-567890e55555'; -- Design

-- 1. Create Teams Table
CREATE TABLE IF NOT EXISTS teams (
    id CHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Create Meetings Table
CREATE TABLE IF NOT EXISTS meetings (
    id CHAR(36) PRIMARY KEY,
    team_id CHAR(36) NOT NULL,
    start_datetime DATETIME NOT NULL,
    end_datetime DATETIME NOT NULL,
    description TEXT NOT NULL,
    room VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE ON UPDATE CASCADE
);

-- 3. Seed Teams
INSERT INTO teams (id, name) VALUES
(@team1, 'Team Frontend'),
(@team2, 'Team Backend'),
(@team3, 'Team DevOps'),
(@team4, 'Team QA'),
(@team5, 'Team Design');

-- 4. Seed Meetings (2 per team)
INSERT INTO meetings (id, team_id, start_datetime, end_datetime, description, room) VALUES
(UUID(), @team1, '2025-12-01 09:00:00', '2025-12-01 10:00:00', 'React Component Review', 'Room A'),
(UUID(), @team1, '2025-12-01 14:00:00', '2025-12-01 15:00:00', 'CSS Architecture', 'Room B'),

(UUID(), @team2, '2025-12-02 10:00:00', '2025-12-02 11:00:00', 'API Schema Discussion', 'Room A'),
(UUID(), @team2, '2025-12-02 16:00:00', '2025-12-02 17:00:00', 'Database Optimization', 'Room C'),

(UUID(), @team3, '2025-12-03 11:00:00', '2025-12-03 12:00:00', 'Docker Pipeline Fixes', 'Zoom'),
(UUID(), @team3, '2025-12-03 13:00:00', '2025-12-03 13:30:00', 'AWS Credential Rotation', 'Room B'),

(UUID(), @team4, '2025-12-04 09:30:00', '2025-12-04 10:30:00', 'E2E Testing Strategy', 'Room A'),
(UUID(), @team4, '2025-12-04 15:30:00', '2025-12-04 16:00:00', 'Bug Triage', 'Room D'),

(UUID(), @team5, '2025-12-05 10:00:00', '2025-12-05 11:30:00', 'Figma Handoff', 'Room C'),
(UUID(), @team5, '2025-12-05 14:00:00', '2025-12-05 15:00:00', 'Logo Redesign', 'Room A');