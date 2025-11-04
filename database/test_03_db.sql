-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: db
-- Generation Time: Nov 04, 2025 at 10:19 AM
-- Server version: 9.4.0
-- PHP Version: 8.2.27

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `test_03_db`
--
CREATE DATABASE IF NOT EXISTS `test_03_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `test_03_db`;

-- --------------------------------------------------------

--
-- Table structure for table `dev_teams`
--

CREATE TABLE `dev_teams` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `dev_teams`
--

INSERT INTO `dev_teams` (`id`, `name`) VALUES
('1d1cf6a9-ffb0-4efb-9b49-c176bca83c71', 'Frontend Avengers'),
('2f7b417a-8e5f-45a1-b8a3-9f37edb9e8e4', 'Backend Ninjas'),
('3b4e1cf0-1e45-4f79-ae69-91389c9e8825', 'Mobile Masters'),
('4e7c57ac-bcb3-4a88-9f33-3f2f2e54a4f8', 'Data Wizards'),
('5a9b6c2e-f9c2-4ec1-a67d-9e643f624b54', 'QA Gurus');

-- --------------------------------------------------------

--
-- Table structure for table `meetings`
--

CREATE TABLE `meetings` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `dev_team_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `description` varchar(255) NOT NULL,
  `room` varchar(255) NOT NULL,
  `started_at` datetime NOT NULL,
  `ended_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `meetings`
--

INSERT INTO `meetings` (`id`, `dev_team_id`, `description`, `room`, `started_at`, `ended_at`) VALUES
('02c527c4-13dc-4a69-91ab-fd3a808782f8', '5a9b6c2e-f9c2-4ec1-a67d-9e643f624b54', 'Regression Sync', 'Room E2', '2025-11-04 10:00:00', '2025-11-04 11:00:00'),
('0d5c6a4f-1774-4b1f-96ac-8d5b12a65f1b', '5a9b6c2e-f9c2-4ec1-a67d-9e643f624b54', 'Test Plan Review', 'Room E1', '2025-11-03 11:00:00', '2025-11-03 12:00:00'),
('12a9c5f4-5b4e-495b-a4e4-937eb9efc7b9', '1d1cf6a9-ffb0-4efb-9b49-c176bca83c71', 'Frontend Sync', 'Room A2', '2025-11-05 09:00:00', '2025-11-05 09:45:00'),
('14cbcd89-86ff-4a43-b320-b8de84d382b7', '2f7b417a-8e5f-45a1-b8a3-9f37edb9e8e4', 'Service Integration', 'Room B3', '2025-11-05 14:00:00', '2025-11-05 15:30:00'),
('1efb22f4-fac0-45dc-bff1-bfd3019342a1', '2f7b417a-8e5f-45a1-b8a3-9f37edb9e8e4', 'API Planning', 'Room B1', '2025-11-03 09:30:00', '2025-11-03 10:30:00'),
('233bdf24-06b3-4c94-bc0c-94eacb402d15', '3b4e1cf0-1e45-4f79-ae69-91389c9e8825', 'Release Planning', 'Room C2', '2025-11-06 09:30:00', '2025-11-06 10:30:00'),
('35c5da41-1936-42b9-b5e6-30f76f927ca1', '2f7b417a-8e5f-45a1-b8a3-9f37edb9e8e4', 'bla bla', 'room 01', '2025-11-19 00:00:00', '2025-11-25 00:00:00'),
('3f1c8ae6-f37b-4cb6-be93-787974b59090', '1d1cf6a9-ffb0-4efb-9b49-c176bca83c71', 'Sprint Planning', 'Room A1', '2025-11-05 10:00:00', '2025-11-05 11:00:00'),
('42e0a447-7272-4aa2-a44d-933a4ad77c4d', '3b4e1cf0-1e45-4f79-ae69-91389c9e8825', 'Mobile QA Sync', 'Room C3', '2025-11-05 15:00:00', '2025-11-05 16:00:00'),
('6a3323b2-f3d7-4d08-8d23-94a6d4184e9a', '1d1cf6a9-ffb0-4efb-9b49-c176bca83c71', 'Sprint Planning', 'Room A1', '2025-11-03 10:00:00', '2025-11-03 11:00:00'),
('72ad7b2c-9616-4761-8e4a-61cc09318eb2', '2f7b417a-8e5f-45a1-b8a3-9f37edb9e8e4', 'Security Review', 'Room B2', '2025-11-06 10:00:00', '2025-11-06 11:30:00'),
('799314ae-7a94-4c08-9a47-b8797cd4a056', '4e7c57ac-bcb3-4a88-9f33-3f2f2e54a4f8', 'Data Pipeline Review', 'Room D1', '2025-11-03 09:00:00', '2025-11-03 10:30:00'),
('7a3b5c02-c67c-4f04-b86b-0c9a6b870e56', '5a9b6c2e-f9c2-4ec1-a67d-9e643f624b54', 'Bug Triage', 'Room E1', '2025-11-06 09:00:00', '2025-11-06 10:30:00'),
('88d1db37-c3ac-4804-8a57-cdbe681a2b91', '1d1cf6a9-ffb0-4efb-9b49-c176bca83c71', 'Accessibility Workshop', 'Room A3', '2025-11-06 11:00:00', '2025-11-06 12:30:00'),
('8a4a74a2-84ff-4b84-b415-90d44a8b1327', '3b4e1cf0-1e45-4f79-ae69-91389c9e8825', 'Mobile Demo', 'Room C1', '2025-11-07 11:00:00', '2025-11-07 12:00:00'),
('8e70af16-9093-4d77-a1b3-073d4a73476b', '2f7b417a-8e5f-45a1-b8a3-9f37edb9e8e4', 'Backend Retrospective', 'Room B1', '2025-11-07 15:00:00', '2025-11-07 16:00:00'),
('9d9e02a4-bd73-4a60-bf8e-993c8f75b0e1', '3b4e1cf0-1e45-4f79-ae69-91389c9e8825', 'Android Code Review', 'Room C2', '2025-11-04 09:00:00', '2025-11-04 10:15:00'),
('a1b97d38-7dc5-44f8-bbc3-18e205f2ef61', '4e7c57ac-bcb3-4a88-9f33-3f2f2e54a4f8', 'ETL Workshop', 'Room D2', '2025-11-04 14:00:00', '2025-11-04 15:30:00'),
('b3145e7a-14f1-4589-bc25-b3a2e5140bb8', '4e7c57ac-bcb3-4a88-9f33-3f2f2e54a4f8', 'Data Retrospective', 'Room D1', '2025-11-07 15:00:00', '2025-11-07 16:00:00'),
('b67b9bc7-8e1f-4cc7-8e8c-ff4b94d4cc31', '5a9b6c2e-f9c2-4ec1-a67d-9e643f624b54', 'Automation Demo', 'Room E3', '2025-11-05 14:00:00', '2025-11-05 15:00:00'),
('b7b9c04b-1cbb-4c2e-93d3-cbb13ab03a9e', '3b4e1cf0-1e45-4f79-ae69-91389c9e8825', 'iOS Sprint', 'Room C1', '2025-11-03 13:00:00', '2025-11-03 14:30:00'),
('c4c8acd6-3670-4152-ae74-7d05d1596eb8', '1d1cf6a9-ffb0-4efb-9b49-c176bca83c71', 'bla bla', 'room 01', '2025-11-06 00:00:00', '2025-11-26 00:00:00'),
('cd1c1b2e-7624-4140-b36c-8c0c03a6a730', '1d1cf6a9-ffb0-4efb-9b49-c176bca83c71', 'Retrospective', 'Room A2', '2025-11-07 16:00:00', '2025-11-07 17:00:00'),
('d9b08a6e-b7ef-4e7f-9c0c-61a9f47e49b0', '1d1cf6a9-ffb0-4efb-9b49-c176bca83c71', 'UI Design Review', 'Room A1', '2025-11-04 14:00:00', '2025-11-04 15:00:00'),
('db68984e-88c2-40cf-b3cf-b5742e7b1a0c', '4e7c57ac-bcb3-4a88-9f33-3f2f2e54a4f8', 'Model Deployment', 'Room D3', '2025-11-05 10:00:00', '2025-11-05 11:00:00'),
('e58422b5-2660-4c5c-b61d-073b87c65b26', '4e7c57ac-bcb3-4a88-9f33-3f2f2e54a4f8', 'BigQuery Cost Review', 'Room D2', '2025-11-06 13:00:00', '2025-11-06 14:00:00'),
('eaf0db44-68c3-4a32-8d9a-067d7a21b2f5', '2f7b417a-8e5f-45a1-b8a3-9f37edb9e8e4', 'Database Optimization', 'Room B2', '2025-11-04 11:00:00', '2025-11-04 12:30:00'),
('f2d3a6a9-4b4c-4b72-8f68-86a0ed44a36c', '5a9b6c2e-f9c2-4ec1-a67d-9e643f624b54', 'QA Retrospective', 'Room E2', '2025-11-07 15:30:00', '2025-11-07 16:30:00');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `dev_teams`
--
ALTER TABLE `dev_teams`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `meetings`
--
ALTER TABLE `meetings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dev_team_id` (`dev_team_id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `meetings`
--
ALTER TABLE `meetings`
  ADD CONSTRAINT `meetings_ibfk_1` FOREIGN KEY (`dev_team_id`) REFERENCES `dev_teams` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
