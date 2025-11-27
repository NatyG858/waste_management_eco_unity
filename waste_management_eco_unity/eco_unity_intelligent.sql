-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 27, 2025 at 02:24 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `eco_unity_intelligent`
--

-- --------------------------------------------------------

--
-- Table structure for table `achievements`
--

CREATE TABLE `achievements` (
  `achievement_id` int(11) NOT NULL,
  `title` varchar(50) NOT NULL,
  `description` text NOT NULL,
  `required_points` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `achievements`
--

INSERT INTO `achievements` (`achievement_id`, `title`, `description`, `required_points`) VALUES
(1, 'First Steps', 'Earn your first 10 points', 10),
(2, 'Community Helper ', 'Participate in 3 cleaning events', 30),
(3, 'Eco Warrior', 'Participate in 5 cleaning events', 50),
(4, 'Point Collector', 'Earn your first 100 points', 100),
(5, 'Point Master', 'Earn 500 points', 500),
(6, 'Big Earner', 'Reach 700 points', 700),
(7, 'Century Club', 'Earn 1000 points', 1000),
(8, 'VIP Status', 'Earn 5000 points', 5000),
(9, 'Event Beginner', 'Register for your first event', 0),
(10, 'Volunteer Hero', 'Earn 250 points', 250),
(11, 'Clean-Up Captain', 'Earn 600 points', 600),
(12, 'Community Builder', 'Earn 400 points', 400);

-- --------------------------------------------------------

--
-- Table structure for table `feedback`
--

CREATE TABLE `feedback` (
  `id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `rating` int(11) NOT NULL,
  `experience` text NOT NULL,
  `ideas` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `feedback`
--

INSERT INTO `feedback` (`id`, `username`, `email`, `rating`, `experience`, `ideas`, `created_at`) VALUES
(1, 'Simone Brenstone', 'sbrenston1@gmail.com', 5, 'Excellent experience with the eco cleanup event! The organisation was perfect, and I learned a lot about environmental conservation.', 'Maybe provide more water stations and shade areas for volunteers.', '2025-10-13 19:39:40'),
(2, 'Derek Breakey', 'dbreakey2@gmail.com', 4, 'Great initiative for environmental awareness. The activities were engaging and educational.', 'Could have more frequent events throughout the month.', '2025-10-13 19:41:48'),
(8, 'Natalia Goncearuc', 'natalia@test.com', 5, 'Great Experience! Thank you!', 'Organise a Clean Up Day', '2025-11-21 19:56:46'),
(10, 'Natalia Goncearuc', 'natalia@test.com', 5, 'Great Experience. Thank you, the event was organised super.', 'Provide a mobile version', '2025-11-22 22:13:58');

-- --------------------------------------------------------

--
-- Table structure for table `registered_event`
--

CREATE TABLE `registered_event` (
  `event_id` int(11) NOT NULL,
  `event_name` varchar(50) NOT NULL,
  `event_address` varchar(100) NOT NULL,
  `event_date` date NOT NULL,
  `points` decimal(10,0) NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `registered_event`
--

INSERT INTO `registered_event` (`event_id`, `event_name`, `event_address`, `event_date`, `points`, `username`, `email`) VALUES
(1, 'Urban Litter Pick', 'Victoria Square, Birmingham', '2026-01-05', 45, 'Natalia Goncearuc', 'natalia@test.com'),
(3, 'Bradford Litter Pick', '308 Bradford Street, Birmingham', '2025-12-15', 40, 'Simone Sotham', 'Ssotham31@gmail.com'),
(10, 'Park Cleanup', 'Henry Barbers Park, Birmingham', '2025-12-01', 50, 'Natalia Test', 'ntest@gmail.com');

-- --------------------------------------------------------

--
-- Table structure for table `registration`
--

CREATE TABLE `registration` (
  `registration_id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(50) NOT NULL,
  `user_type` enum('user','admin') NOT NULL DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `registration`
--

INSERT INTO `registration` (`registration_id`, `username`, `email`, `password`, `user_type`) VALUES
(1, 'Natalia Goncearuc', 'natalia@test.com', 'Test@123', 'user'),
(2, 'Natalia Test', 'ntest@gmail.com', 'Natalia123', 'user'),
(3, 'Simone Sotham', 'Ssotham31@gmail.com', 'Simone123', 'user');

-- --------------------------------------------------------

--
-- Table structure for table `rewards`
--

CREATE TABLE `rewards` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `description` varchar(100) NOT NULL,
  `cost` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `rewards`
--

INSERT INTO `rewards` (`id`, `name`, `description`, `cost`) VALUES
(4, '10% Discount Coupon', 'Get 10% off on eco-friendly products', 50),
(5, 'Family Eco Workshop', 'Educational workshop for the whole family', 200),
(6, 'Kids Environmental Game', 'Fun environmental game for children', 100),
(7, 'Eco Store Gift card £10', '£10 gift card for Eco-friendly store', 300),
(8, 'Local Park Visit ', 'Guided tour of the local conservation area', 150),
(9, 'Friends Group Activity', 'Attend a Local Festival Event', 250),
(10, 'Family & Friends Group Activity', 'Group Bowling session up four people', 800),
(11, 'Eco Tote Bag', 'Organic cotton tote bag  with eco logo', 80);

-- --------------------------------------------------------

--
-- Table structure for table `user_achievements`
--

CREATE TABLE `user_achievements` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `achievement_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_achievements`
--

INSERT INTO `user_achievements` (`id`, `user_id`, `achievement_id`) VALUES
(5, 1, 1),
(6, 2, 1),
(7, 3, 1),
(8, 1, 2),
(9, 2, 2),
(23, 5, 1);

-- --------------------------------------------------------

--
-- Table structure for table `user_activity`
--

CREATE TABLE `user_activity` (
  `activity_id` int(11) NOT NULL,
  `type` enum('Playground Litter Cleanup 25 points','Neighbourhood Litter Cleanup 30 points','Park Litter Cleanup 35 points','Post_Event Litter Cleanup 40 points') NOT NULL DEFAULT 'Playground Litter Cleanup 25 points',
  `points` int(11) NOT NULL DEFAULT 0,
  `location` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `username` varchar(50) NOT NULL,
  `photo_before` varchar(100) NOT NULL,
  `photo_after` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_rewards`
--

CREATE TABLE `user_rewards` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `reward_id` int(11) NOT NULL,
  `redeemed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_rewards`
--

INSERT INTO `user_rewards` (`id`, `user_id`, `reward_id`, `redeemed_at`) VALUES
(4, 1, 4, '2025-11-19 07:59:52'),
(5, 4, 4, '2025-11-21 00:11:42');

-- --------------------------------------------------------

--
-- Table structure for table `ussers`
--

CREATE TABLE `ussers` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `points` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ussers`
--

INSERT INTO `ussers` (`id`, `username`, `points`) VALUES
(1, 'Natalia Goncearuc', 175),
(2, 'Natalia Test', 65),
(4, 'Simone Sotham', 125);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `achievements`
--
ALTER TABLE `achievements`
  ADD PRIMARY KEY (`achievement_id`);

--
-- Indexes for table `feedback`
--
ALTER TABLE `feedback`
  ADD PRIMARY KEY (`id`),
  ADD KEY `rating` (`rating`),
  ADD KEY `created_at` (`created_at`);

--
-- Indexes for table `registered_event`
--
ALTER TABLE `registered_event`
  ADD PRIMARY KEY (`event_id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `registration`
--
ALTER TABLE `registration`
  ADD PRIMARY KEY (`registration_id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `rewards`
--
ALTER TABLE `rewards`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user_achievements`
--
ALTER TABLE `user_achievements`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `achievement_id` (`achievement_id`);

--
-- Indexes for table `user_activity`
--
ALTER TABLE `user_activity`
  ADD PRIMARY KEY (`activity_id`);

--
-- Indexes for table `user_rewards`
--
ALTER TABLE `user_rewards`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `user_rewards_ibfk_1` (`reward_id`);

--
-- Indexes for table `ussers`
--
ALTER TABLE `ussers`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `achievements`
--
ALTER TABLE `achievements`
  MODIFY `achievement_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `feedback`
--
ALTER TABLE `feedback`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `registered_event`
--
ALTER TABLE `registered_event`
  MODIFY `event_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `registration`
--
ALTER TABLE `registration`
  MODIFY `registration_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `rewards`
--
ALTER TABLE `rewards`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `user_achievements`
--
ALTER TABLE `user_achievements`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT for table `user_activity`
--
ALTER TABLE `user_activity`
  MODIFY `activity_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `user_rewards`
--
ALTER TABLE `user_rewards`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `ussers`
--
ALTER TABLE `ussers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `user_achievements`
--
ALTER TABLE `user_achievements`
  ADD CONSTRAINT `user_achievements_ibfk_1` FOREIGN KEY (`achievement_id`) REFERENCES `achievements` (`achievement_id`);

--
-- Constraints for table `user_rewards`
--
ALTER TABLE `user_rewards`
  ADD CONSTRAINT `user_rewards_ibfk_1` FOREIGN KEY (`reward_id`) REFERENCES `rewards` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
