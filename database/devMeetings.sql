-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: db
-- Generation Time: Nov 04, 2025 at 07:49 AM
-- Server version: 9.4.0
-- PHP Version: 8.2.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `devMeetings`
--

-- --------------------------------------------------------

--
-- Table structure for table `development_groups`
--

CREATE TABLE `development_groups` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(32) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `development_groups`
--

INSERT INTO `development_groups` (`id`, `name`, `created_at`, `updated_at`) VALUES
('a6f2b3c1-58ad-4f19-9de1-8c92a1b4f312', 'Frontend Team', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('b9d7c8e2-73ff-4e22-a183-29f7d3e5c4aa', 'Backend Team', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('c3a1e4b5-27da-4c13-bf62-91b5a9d2e6cc', 'DevOps Team', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('d8e9f2c4-12bc-4a88-91dd-63e7f5c9b721', 'Mobile Team', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('e1f7a9b6-5d11-4f04-8e8c-37b9f2d5c983', 'QA Team', '2025-11-04 07:33:47', '2025-11-04 07:33:47');

-- --------------------------------------------------------

--
-- Table structure for table `meetings`
--

CREATE TABLE `meetings` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) NOT NULL,
  `dev_group_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `start_date` datetime NOT NULL,
  `end_date` datetime NOT NULL,
  `description` varchar(256) NOT NULL,
  `room` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `meetings`
--

INSERT INTO `meetings` (`id`, `name`, `dev_group_id`, `start_date`, `end_date`, `description`, `room`, `created_at`, `updated_at`) VALUES
('93c42299-2a1a-40e0-b379-c863b7ffe672', 'Mobile Sprint Planning', 'd8e9f2c4-12bc-4a88-91dd-63e7f5c9b721', '2025-11-10 09:00:00', '2025-11-10 11:00:00', 'Sprint planning session for upcoming mobile release.', 'Room 401', '2025-11-04 07:43:59', '2025-11-04 07:43:59'),
('99d8666c-b950-11f0-9bef-1e63e4e4b76b', 'Frontend Sprint Planning', 'a6f2b3c1-58ad-4f19-9de1-8c92a1b4f312', '2025-11-10 09:00:00', '2025-11-10 11:00:00', 'Sprint planning for UI and component updates', 'Room 101', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d86aae-b950-11f0-9bef-1e63e4e4b76b', 'Frontend Retrospective', 'a6f2b3c1-58ad-4f19-9de1-8c92a1b4f312', '2025-11-17 10:00:00', '2025-11-17 11:30:00', 'Discuss what worked and what didn’t in last sprint', 'Room 102', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d86be2-b950-11f0-9bef-1e63e4e4b76b', 'Frontend Daily Sync', 'a6f2b3c1-58ad-4f19-9de1-8c92a1b4f312', '2025-11-04 10:00:00', '2025-11-04 10:15:00', 'Daily status check for UI tasks', 'Room 103', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d86cc0-b950-11f0-9bef-1e63e4e4b76b', 'Frontend Code Review', 'a6f2b3c1-58ad-4f19-9de1-8c92a1b4f312', '2025-11-06 13:00:00', '2025-11-06 14:30:00', 'Review open pull requests and new patterns', 'Room 104', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d86d8a-b950-11f0-9bef-1e63e4e4b76b', 'Frontend Demo', 'a6f2b3c1-58ad-4f19-9de1-8c92a1b4f312', '2025-11-08 14:00:00', '2025-11-08 15:00:00', 'Showcase new UI modules', 'Room 105', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d86e51-b950-11f0-9bef-1e63e4e4b76b', 'Backend Sprint Planning', 'b9d7c8e2-73ff-4e22-a183-29f7d3e5c4aa', '2025-11-10 09:00:00', '2025-11-10 11:00:00', 'API sprint roadmap and schema adjustments', 'Room 201', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d86f09-b950-11f0-9bef-1e63e4e4b76b', 'Backend Retrospective', 'b9d7c8e2-73ff-4e22-a183-29f7d3e5c4aa', '2025-11-17 10:00:00', '2025-11-17 11:30:00', 'Review backend stability and bug count', 'Room 202', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d86fd4-b950-11f0-9bef-1e63e4e4b76b', 'Backend Daily Sync', 'b9d7c8e2-73ff-4e22-a183-29f7d3e5c4aa', '2025-11-04 10:00:00', '2025-11-04 10:15:00', 'Daily backend coordination', 'Room 203', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d8709b-b950-11f0-9bef-1e63e4e4b76b', 'Backend Code Review', 'b9d7c8e2-73ff-4e22-a183-29f7d3e5c4aa', '2025-11-06 13:00:00', '2025-11-06 14:30:00', 'Review repository merges', 'Room 204', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d87159-b950-11f0-9bef-1e63e4e4b76b', 'Backend Demo', 'b9d7c8e2-73ff-4e22-a183-29f7d3e5c4aa', '2025-11-08 14:00:00', '2025-11-08 15:00:00', 'Demonstrate new endpoints and caching', 'Room 205', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d87223-b950-11f0-9bef-1e63e4e4b76b', 'DevOps Sprint Planning', 'c3a1e4b5-27da-4c13-bf62-91b5a9d2e6cc', '2025-11-10 09:00:00', '2025-11-10 11:00:00', 'Plan deployment pipeline upgrades', 'Room 301', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d872ed-b950-11f0-9bef-1e63e4e4b76b', 'DevOps Retrospective', 'c3a1e4b5-27da-4c13-bf62-91b5a9d2e6cc', '2025-11-17 10:00:00', '2025-11-17 11:30:00', 'Post-mortem of recent incidents', 'Room 302', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d873b6-b950-11f0-9bef-1e63e4e4b76b', 'DevOps Daily Sync', 'c3a1e4b5-27da-4c13-bf62-91b5a9d2e6cc', '2025-11-04 10:00:00', '2025-11-04 10:15:00', 'Daily ops discussion', 'Room 303', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d874b4-b950-11f0-9bef-1e63e4e4b76b', 'DevOps Deployment Review', 'c3a1e4b5-27da-4c13-bf62-91b5a9d2e6cc', '2025-11-06 13:00:00', '2025-11-06 14:30:00', 'Discuss CI/CD runs and rollbacks', 'Room 304', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d8758a-b950-11f0-9bef-1e63e4e4b76b', 'DevOps Demo', 'c3a1e4b5-27da-4c13-bf62-91b5a9d2e6cc', '2025-11-08 14:00:00', '2025-11-08 15:00:00', 'Showcase automation scripts', 'Room 305', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d8765b-b950-11f0-9bef-1e63e4e4b76b', 'Mobile Sprint Planning', 'd8e9f2c4-12bc-4a88-91dd-63e7f5c9b721', '2025-11-10 09:00:00', '2025-11-10 11:00:00', 'Plan next app release sprint', 'Room 401', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d8772c-b950-11f0-9bef-1e63e4e4b76b', 'Mobile Retrospective', 'd8e9f2c4-12bc-4a88-91dd-63e7f5c9b721', '2025-11-17 10:00:00', '2025-11-17 11:30:00', 'Review app crash logs and user feedback', 'Room 402', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d87807-b950-11f0-9bef-1e63e4e4b76b', 'Mobile Daily Sync', 'd8e9f2c4-12bc-4a88-91dd-63e7f5c9b721', '2025-11-04 10:00:00', '2025-11-04 10:15:00', 'Daily coordination for iOS and Android teams', 'Room 403', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d878d8-b950-11f0-9bef-1e63e4e4b76b', 'Mobile QA Session', 'd8e9f2c4-12bc-4a88-91dd-63e7f5c9b721', '2025-11-06 13:00:00', '2025-11-06 14:30:00', 'End-to-end testing and bug triage', 'Room 404', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d879aa-b950-11f0-9bef-1e63e4e4b76b', 'Mobile Demo', 'd8e9f2c4-12bc-4a88-91dd-63e7f5c9b721', '2025-11-08 14:00:00', '2025-11-08 15:00:00', 'Show new features before release', 'Room 405', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d87a7b-b950-11f0-9bef-1e63e4e4b76b', 'QA Sprint Planning', 'e1f7a9b6-5d11-4f04-8e8c-37b9f2d5c983', '2025-11-10 09:00:00', '2025-11-10 11:00:00', 'Outline testing priorities', 'Room 501', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d87b48-b950-11f0-9bef-1e63e4e4b76b', 'QA Retrospective', 'e1f7a9b6-5d11-4f04-8e8c-37b9f2d5c983', '2025-11-17 10:00:00', '2025-11-17 11:30:00', 'Review regression coverage and test speed', 'Room 502', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d87c1c-b950-11f0-9bef-1e63e4e4b76b', 'QA Daily Sync', 'e1f7a9b6-5d11-4f04-8e8c-37b9f2d5c983', '2025-11-04 10:00:00', '2025-11-04 10:15:00', 'Daily testing update', 'Room 503', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d87ce0-b950-11f0-9bef-1e63e4e4b76b', 'QA Bug Review', 'e1f7a9b6-5d11-4f04-8e8c-37b9f2d5c983', '2025-11-06 13:00:00', '2025-11-06 14:30:00', 'Go through critical bug list', 'Room 504', '2025-11-04 07:33:47', '2025-11-04 07:33:47'),
('99d87da1-b950-11f0-9bef-1e63e4e4b76b', 'QA Demo', 'e1f7a9b6-5d11-4f04-8e8c-37b9f2d5c983', '2025-11-08 14:00:00', '2025-11-08 15:00:00', 'Present testing dashboard results', 'Room 505', '2025-11-04 07:33:47', '2025-11-04 07:33:47');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `development_groups`
--
ALTER TABLE `development_groups`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `meetings`
--
ALTER TABLE `meetings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dev_group_id` (`dev_group_id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `meetings`
--
ALTER TABLE `meetings`
  ADD CONSTRAINT `meetings_ibfk_1` FOREIGN KEY (`dev_group_id`) REFERENCES `development_groups` (`id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
