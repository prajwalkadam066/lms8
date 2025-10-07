-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Oct 06, 2025 at 11:41 AM
-- Server version: 10.11.13-MariaDB
-- PHP Version: 8.4.11

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `cybaemtechin_lms`
--

-- --------------------------------------------------------

--
-- Table structure for table `clients`
--

CREATE TABLE `clients` (
  `id` varchar(36) NOT NULL DEFAULT uuid(),
  `user_id` varchar(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `clients`
--

INSERT INTO `clients` (`id`, `user_id`, `name`, `phone`, `email`, `created_at`, `updated_at`) VALUES
('0eba8b51-9ddb-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'DENASA BUILDCON', '+917767002827', 'rohan.bhosale@denasaindia.com', '2025-09-30 08:54:17', '2025-09-30 08:54:17'),
('13a99d16-9ddd-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'DADA\'S IT SERVICE AND SECURITY SOLUTION', '', 'itdsspune@gmail.com', '2025-09-30 09:08:44', '2025-09-30 09:08:44'),
('31b8f007-9ddc-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'RCON PUNE PRIVATE LIMITED', '9075060711', 'adityashinde@rcongroup.com', '2025-09-30 09:02:25', '2025-09-30 09:02:25'),
('33531e51-9ddb-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'Vevra Packaging Private Limited', '9607036599', 'tanushree@vevrapackaging.com', '2025-09-30 08:55:18', '2025-09-30 08:55:18'),
('339f25b7-9ddd-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'AyurBramh Arogyalay', '8779106035', 'md@lokarth.in', '2025-09-30 09:09:37', '2025-09-30 09:09:37'),
('5e5c1d92-9ddc-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'RASAIOR CULTURE AND LIFESTYLE PRIVATE LIMITED', '9146667711', 'rajesh@rasaior.com', '2025-09-30 09:03:40', '2025-09-30 09:03:40'),
('72c99e0a-9ddb-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'Satellite Professional Services', '9322212612', 'ajinkya@satecon.in', '2025-09-30 08:57:04', '2025-09-30 08:57:04'),
('ba4039a3-9ddb-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'STEADFAST LOGISTICS SERVICES INDIA PRIVATE LIMITED', '8448818363', 'jtiwari@logenix.in', '2025-09-30 08:59:04', '2025-09-30 08:59:04'),
('d0245eb2-991f-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'CybaemTech', '+918530171515', 'rohan@cybaemtech.com', '2025-09-24 08:23:55', '2025-09-24 08:23:55'),
('d7c81b53-9ddc-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'ASHUTUSH IT T', '8551907770', 'ashutush.ittpune@gmail.com', '2025-09-30 09:07:03', '2025-09-30 09:07:03'),
('fe987e81-9ddc-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'Austere Systems Limited', '9773823372', 'Hr@austere.co.in', '2025-09-30 09:08:08', '2025-09-30 09:08:08');

-- --------------------------------------------------------

--
-- Table structure for table `currencies`
--

CREATE TABLE `currencies` (
  `id` varchar(36) NOT NULL DEFAULT uuid(),
  `code` varchar(10) NOT NULL,
  `name` varchar(100) NOT NULL,
  `symbol` varchar(10) NOT NULL,
  `exchange_rate_to_inr` decimal(10,4) NOT NULL DEFAULT 1.0000,
  `is_default` tinyint(1) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

-- --------------------------------------------------------

--
-- Table structure for table `email_notifications`
--

CREATE TABLE `email_notifications` (
  `id` varchar(36) NOT NULL DEFAULT uuid(),
  `user_id` varchar(36) DEFAULT NULL,
  `license_id` varchar(36) DEFAULT NULL,
  `notification_type` enum('30_days','15_days','5_days','1_day','0_days','expired') NOT NULL,
  `email_sent_at` timestamp NULL DEFAULT current_timestamp(),
  `email_status` enum('sent','failed','pending') NOT NULL DEFAULT 'sent',
  `email_subject` varchar(500) NOT NULL,
  `email_body` text NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

-- --------------------------------------------------------

--
-- Table structure for table `license_allocations`
--

CREATE TABLE `license_allocations` (
  `id` varchar(36) NOT NULL DEFAULT uuid(),
  `purchase_id` varchar(36) DEFAULT NULL,
  `assigned_to` varchar(255) NOT NULL,
  `allocated_at` timestamp NULL DEFAULT current_timestamp(),
  `status` enum('active','revoked','expired') NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

-- --------------------------------------------------------

--
-- Table structure for table `license_purchases`
--

CREATE TABLE `license_purchases` (
  `id` varchar(36) NOT NULL DEFAULT uuid(),
  `user_id` varchar(36) DEFAULT NULL,
  `client_id` varchar(36) DEFAULT NULL,
  `tool_name` varchar(255) NOT NULL,
  `make` varchar(255) DEFAULT NULL,
  `model` varchar(255) DEFAULT NULL,
  `version` varchar(100) DEFAULT NULL,
  `vendor` varchar(255) DEFAULT NULL,
  `cost_per_user` decimal(10,2) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `total_cost` decimal(10,2) NOT NULL,
  `total_cost_inr` decimal(10,2) DEFAULT NULL,
  `purchase_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `expiration_date` timestamp NOT NULL,
  `invoice_no` varchar(100) DEFAULT NULL,
  `serial_no` varchar(255) DEFAULT NULL,
  `currency_code` varchar(10) DEFAULT 'INR',
  `original_amount` decimal(10,2) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `license_purchases`
--

INSERT INTO `license_purchases` (`id`, `user_id`, `client_id`, `tool_name`, `make`, `model`, `version`, `vendor`, `cost_per_user`, `quantity`, `total_cost`, `total_cost_inr`, `purchase_date`, `expiration_date`, `invoice_no`, `serial_no`, `currency_code`, `original_amount`, `created_at`, `updated_at`) VALUES
('01583ec2-9e88-11f0-91bf-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', 'd0245eb2-991f-11f0-a444-fa163e01c1ea', 'replit', 'software', '01', '11', 'Ganesh kale', 25.00, 1, 25.00, 2221.50, '2025-10-01 00:00:00', '2026-05-16 00:00:00', '4563345', 'LIC-4DCA21', 'USD', 25.00, '2025-10-01 05:32:20', '2025-10-01 05:32:20'),
('074081c6-99f9-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', NULL, 'mouse', '1', '2', '3', 'Laxmi', 12.00, 2, 24.00, NULL, '2025-09-25 00:00:00', '2025-09-26 00:00:00', 'inv002', 'LIC-8961EE', 'USD', NULL, '2025-09-25 10:18:48', '2025-09-25 10:18:48'),
('c80e4191-99f8-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', NULL, 'keyboard', '1', '2', '3', 'Priyanka', 1800.00, 3, 5400.00, NULL, '2025-09-25 00:00:00', '2025-09-26 00:00:00', 'inv001', 'LIC-E8FD50', 'INR', NULL, '2025-09-25 10:17:02', '2025-09-25 10:17:02'),
('c8a9586f-9ddd-11f0-a444-fa163e01c1ea', '4974775d-9399-11f0-a065-bc2411abf67b', '339f25b7-9ddd-11f0-a444-fa163e01c1ea', 'MICROSOFT OFFICE 365', 'MICROSOFT', 'BUSINESS', NULL, 'TATA TELESERVICES', 1500.00, 10, 0.00, 15000.00, '2025-09-01 00:00:00', '2025-09-30 00:00:00', 'CTIN-0010', 'LIC-BE705B', 'INR', 15000.00, '2025-09-30 09:13:47', '2025-09-30 09:13:47');

-- --------------------------------------------------------

--
-- Table structure for table `license_usage_logs`
--

CREATE TABLE `license_usage_logs` (
  `id` varchar(36) NOT NULL DEFAULT uuid(),
  `license_id` varchar(36) DEFAULT NULL,
  `user_id` varchar(36) DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `accessed_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

-- --------------------------------------------------------

--
-- Table structure for table `notification_settings`
--

CREATE TABLE `notification_settings` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `email_notifications_enabled` tinyint(1) DEFAULT 1,
  `notification_days` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`notification_days`)),
  `notification_time` time DEFAULT '09:00:00',
  `timezone` varchar(100) DEFAULT 'UTC',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `notification_settings`
--

INSERT INTO `notification_settings` (`id`, `user_id`, `email_notifications_enabled`, `notification_days`, `notification_time`, `timezone`, `created_at`, `updated_at`) VALUES
(1, 1, 1, '[30,15,5,1,0]', '15:06:00', 'Asia/Kolkata', '2025-09-25 06:21:25', '2025-10-03 09:38:34');

-- --------------------------------------------------------

--
-- Table structure for table `tools`
--

CREATE TABLE `tools` (
  `id` varchar(36) NOT NULL DEFAULT uuid(),
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `vendor` varchar(255) DEFAULT NULL,
  `cost_per_user` decimal(10,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` varchar(36) NOT NULL DEFAULT uuid(),
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','accounts','user') NOT NULL DEFAULT 'user',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `role`, `created_at`, `updated_at`) VALUES
('4974775d-9399-11f0-a065-bc2411abf67b', 'rohan.bhosale@cybaemtech.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', '2025-09-17 07:38:19', '2025-09-17 09:56:28'),
('49747fa9-9399-11f0-a065-bc2411abf67b', 'accounts@cybaemtech.com', '$2y$10$VWGqQKzLkizAEtkvlVsqZuDrJ.vZNfwEVHha7GBbWCUrBcbyJYejO', 'accounts', '2025-09-17 07:38:19', '2025-09-17 07:38:19'),
('9a647820-b3bd-4025-8791-d6f1d905e038', 'test@example.com', '$2y$10$dujzv6HZY5059XHcc4yFxO/wzDOpkqsDSp8VcxmRk7GHO.f7Bdr8W', 'user', '2025-09-18 07:24:03', '2025-09-18 07:24:03');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `clients`
--
ALTER TABLE `clients`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_clients_user_id` (`user_id`),
  ADD KEY `idx_clients_name` (`name`);

--
-- Indexes for table `currencies`
--
ALTER TABLE `currencies`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `code` (`code`),
  ADD KEY `idx_currencies_code` (`code`);

--
-- Indexes for table `email_notifications`
--
ALTER TABLE `email_notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_email_notifications_user_id` (`user_id`),
  ADD KEY `idx_email_notifications_license_id` (`license_id`),
  ADD KEY `idx_email_notifications_type` (`notification_type`);

--
-- Indexes for table `license_allocations`
--
ALTER TABLE `license_allocations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_license_allocations_purchase_id` (`purchase_id`),
  ADD KEY `idx_license_allocations_status` (`status`);

--
-- Indexes for table `license_purchases`
--
ALTER TABLE `license_purchases`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `serial_no` (`serial_no`),
  ADD KEY `idx_license_purchases_user_id` (`user_id`),
  ADD KEY `idx_license_purchases_client_id` (`client_id`),
  ADD KEY `idx_license_purchases_tool_name` (`tool_name`),
  ADD KEY `idx_license_purchases_vendor` (`vendor`),
  ADD KEY `idx_license_purchases_expiration` (`expiration_date`),
  ADD KEY `idx_license_purchases_serial_no` (`serial_no`);

--
-- Indexes for table `license_usage_logs`
--
ALTER TABLE `license_usage_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_license_usage_logs_license_id` (`license_id`),
  ADD KEY `idx_license_usage_logs_user_id` (`user_id`),
  ADD KEY `idx_license_usage_logs_accessed_at` (`accessed_at`);

--
-- Indexes for table `notification_settings`
--
ALTER TABLE `notification_settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tools`
--
ALTER TABLE `tools`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_tools_name` (`name`),
  ADD KEY `idx_tools_vendor` (`vendor`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `idx_users_email` (`email`),
  ADD KEY `idx_users_role` (`role`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `notification_settings`
--
ALTER TABLE `notification_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `clients`
--
ALTER TABLE `clients`
  ADD CONSTRAINT `clients_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `email_notifications`
--
ALTER TABLE `email_notifications`
  ADD CONSTRAINT `email_notifications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `email_notifications_ibfk_2` FOREIGN KEY (`license_id`) REFERENCES `license_purchases` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `license_allocations`
--
ALTER TABLE `license_allocations`
  ADD CONSTRAINT `license_allocations_ibfk_1` FOREIGN KEY (`purchase_id`) REFERENCES `license_purchases` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `license_purchases`
--
ALTER TABLE `license_purchases`
  ADD CONSTRAINT `license_purchases_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `license_purchases_ibfk_2` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `license_usage_logs`
--
ALTER TABLE `license_usage_logs`
  ADD CONSTRAINT `license_usage_logs_ibfk_1` FOREIGN KEY (`license_id`) REFERENCES `license_purchases` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `license_usage_logs_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
