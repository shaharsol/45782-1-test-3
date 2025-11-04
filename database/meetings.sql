-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: db
-- Generation Time: Nov 04, 2025 at 08:14 AM
-- Server version: 8.4.6
-- PHP Version: 8.2.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `meetings`
--
CREATE DATABASE IF NOT EXISTS `meetings` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `meetings`;

-- --------------------------------------------------------

--
-- Table structure for table `meetings`
--

CREATE TABLE `meetings` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `team_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `date_of_start` datetime NOT NULL,
  `date_of_end` datetime NOT NULL,
  `description` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `meeting_room` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `meetings`
--

INSERT INTO `meetings` (`id`, `team_id`, `date_of_start`, `date_of_end`, `description`, `meeting_room`, `created_at`, `updated_at`) VALUES
('369b7087-c516-40d5-a47b-c2719789aa5e', '08ff02f3-b951-11f0-9a56-769c1f8ee680', '2025-11-10 10:00:00', '2025-11-10 11:00:00', 'React state optimization planning', 'Blue Room', '2025-11-04 08:11:43', '2025-11-04 08:11:43'),
('3ba08b1e-b951-11f0-9a56-769c1f8ee680', '08fefb1e-b951-11f0-9a56-769c1f8ee680', '2025-11-05 09:00:00', '2025-11-05 10:00:00', 'Dashboard design review', 'Blue Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba096c7-b951-11f0-9a56-769c1f8ee680', '08fefb1e-b951-11f0-9a56-769c1f8ee680', '2025-11-06 13:00:00', '2025-11-06 14:00:00', 'UI component updates', 'Green Studio', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba09840-b951-11f0-9a56-769c1f8ee680', '08fefb1e-b951-11f0-9a56-769c1f8ee680', '2025-11-07 11:00:00', '2025-11-07 12:00:00', 'Typography discussion', 'Ocean View', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba098ef-b951-11f0-9a56-769c1f8ee680', '08fefb1e-b951-11f0-9a56-769c1f8ee680', '2025-11-08 14:00:00', '2025-11-08 15:30:00', 'Testing new layout', 'Main Board Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba09a7e-b951-11f0-9a56-769c1f8ee680', '08fefb1e-b951-11f0-9a56-769c1f8ee680', '2025-11-09 09:30:00', '2025-11-09 10:30:00', 'Sprint planning', 'Blue Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba09c24-b951-11f0-9a56-769c1f8ee680', '08ff02f3-b951-11f0-9a56-769c1f8ee680', '2025-11-05 10:00:00', '2025-11-05 11:30:00', 'Redux logic cleanup', 'New York Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba09d54-b951-11f0-9a56-769c1f8ee680', '08ff02f3-b951-11f0-9a56-769c1f8ee680', '2025-11-06 15:00:00', '2025-11-06 16:30:00', 'Hooks migration prep', 'Large Board Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba09ea0-b951-11f0-9a56-769c1f8ee680', '08ff02f3-b951-11f0-9a56-769c1f8ee680', '2025-11-07 09:00:00', '2025-11-07 10:00:00', 'Performance optimization', 'Tech Hub', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba09ff7-b951-11f0-9a56-769c1f8ee680', '08ff02f3-b951-11f0-9a56-769c1f8ee680', '2025-11-08 12:00:00', '2025-11-08 13:00:00', 'Router upgrade testing', 'Green Studio', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a14f-b951-11f0-9a56-769c1f8ee680', '08ff02f3-b951-11f0-9a56-769c1f8ee680', '2025-11-09 16:00:00', '2025-11-09 17:00:00', 'Error boundary refactor', 'Blue Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a250-b951-11f0-9a56-769c1f8ee680', '08ff0475-b951-11f0-9a56-769c1f8ee680', '2025-11-05 08:30:00', '2025-11-05 09:30:00', 'New feature brainstorm', 'New York Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a337-b951-11f0-9a56-769c1f8ee680', '08ff0475-b951-11f0-9a56-769c1f8ee680', '2025-11-06 10:00:00', '2025-11-06 11:00:00', 'Android UI optimization', 'Large Board Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a45e-b951-11f0-9a56-769c1f8ee680', '08ff0475-b951-11f0-9a56-769c1f8ee680', '2025-11-07 13:30:00', '2025-11-07 14:30:00', 'iOS build pipeline setup', 'Ocean View', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a569-b951-11f0-9a56-769c1f8ee680', '08ff0475-b951-11f0-9a56-769c1f8ee680', '2025-11-08 11:00:00', '2025-11-08 12:00:00', 'Push notifications testing', 'Blue Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a5f2-b951-11f0-9a56-769c1f8ee680', '08ff0475-b951-11f0-9a56-769c1f8ee680', '2025-11-09 09:00:00', '2025-11-09 10:00:00', 'App store release planning', 'Main Board Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a6ad-b951-11f0-9a56-769c1f8ee680', '08ff04c9-b951-11f0-9a56-769c1f8ee680', '2025-11-05 09:30:00', '2025-11-05 10:30:00', 'Database schema review', 'Large Board Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a725-b951-11f0-9a56-769c1f8ee680', '08ff04c9-b951-11f0-9a56-769c1f8ee680', '2025-11-06 11:00:00', '2025-11-06 12:30:00', 'API auth middleware update', 'Blue Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a797-b951-11f0-9a56-769c1f8ee680', '08ff04c9-b951-11f0-9a56-769c1f8ee680', '2025-11-07 15:00:00', '2025-11-07 16:00:00', 'Error handling standardization', 'Tech Hub', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a803-b951-11f0-9a56-769c1f8ee680', '08ff04c9-b951-11f0-9a56-769c1f8ee680', '2025-11-08 14:30:00', '2025-11-08 15:30:00', 'Logging improvements', 'New York Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a887-b951-11f0-9a56-769c1f8ee680', '08ff04c9-b951-11f0-9a56-769c1f8ee680', '2025-11-09 09:30:00', '2025-11-09 11:00:00', 'JWT verification logic', 'Main Board Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0a942-b951-11f0-9a56-769c1f8ee680', '08ff0552-b951-11f0-9a56-769c1f8ee680', '2025-11-05 10:30:00', '2025-11-05 12:00:00', 'Regression test planning', 'Main Board Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0aa04-b951-11f0-9a56-769c1f8ee680', '08ff0552-b951-11f0-9a56-769c1f8ee680', '2025-11-06 13:00:00', '2025-11-06 14:00:00', 'Automated UI tests setup', 'Blue Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0ab02-b951-11f0-9a56-769c1f8ee680', '08ff0552-b951-11f0-9a56-769c1f8ee680', '2025-11-07 09:30:00', '2025-11-07 10:30:00', 'Bug triage meeting', 'New York Room', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0ac1e-b951-11f0-9a56-769c1f8ee680', '08ff0552-b951-11f0-9a56-769c1f8ee680', '2025-11-08 11:00:00', '2025-11-08 12:00:00', 'Cross-platform tests', 'Ocean View', '2025-11-04 07:38:19', '2025-11-04 07:38:19'),
('3ba0acfe-b951-11f0-9a56-769c1f8ee680', '08ff0552-b951-11f0-9a56-769c1f8ee680', '2025-11-09 15:00:00', '2025-11-09 16:00:00', 'End-to-end testing updates', 'Green Studio', '2025-11-04 07:38:19', '2025-11-04 07:38:19');

-- --------------------------------------------------------

--
-- Table structure for table `teams`
--

CREATE TABLE `teams` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `teams`
--

INSERT INTO `teams` (`id`, `name`, `created_at`, `updated_at`) VALUES
('08fefb1e-b951-11f0-9a56-769c1f8ee680', 'UI Team', '2025-11-04 07:36:54', '2025-11-04 07:36:54'),
('08ff02f3-b951-11f0-9a56-769c1f8ee680', 'React Team', '2025-11-04 07:36:54', '2025-11-04 07:36:54'),
('08ff0475-b951-11f0-9a56-769c1f8ee680', 'Mobile Team', '2025-11-04 07:36:54', '2025-11-04 07:36:54'),
('08ff04c9-b951-11f0-9a56-769c1f8ee680', 'Backend Team', '2025-11-04 07:36:54', '2025-11-04 07:36:54'),
('08ff0552-b951-11f0-9a56-769c1f8ee680', 'QA Team', '2025-11-04 07:36:54', '2025-11-04 07:36:54');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `meetings`
--
ALTER TABLE `meetings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `team_id` (`team_id`);

--
-- Indexes for table `teams`
--
ALTER TABLE `teams`
  ADD PRIMARY KEY (`id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `meetings`
--
ALTER TABLE `meetings`
  ADD CONSTRAINT `meetings_ibfk_1` FOREIGN KEY (`team_id`) REFERENCES `teams` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
