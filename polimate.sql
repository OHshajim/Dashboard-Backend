-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Aug 04, 2025 at 04:54 AM
-- Server version: 9.1.0
-- PHP Version: 8.4.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `polimate`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin_users`
--

DROP TABLE IF EXISTS `admin_users`;
CREATE TABLE IF NOT EXISTS `admin_users` (
  `admin_user_id` int NOT NULL AUTO_INCREMENT,
  `role` enum('admin','staff') DEFAULT NULL,
  `username` varchar(50) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `full_name` varchar(100) DEFAULT NULL,
  `designation` int DEFAULT NULL,
  `emp_id` varchar(50) DEFAULT NULL,
  `user_status` tinyint DEFAULT '1',
  `last_login` datetime DEFAULT NULL,
  `last_update` datetime DEFAULT NULL,
  `user_added_by` int DEFAULT NULL,
  `user_added_on` datetime DEFAULT NULL,
  PRIMARY KEY (`admin_user_id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `clients`
--

DROP TABLE IF EXISTS `clients`;
CREATE TABLE IF NOT EXISTS `clients` (
  `client_id` int NOT NULL AUTO_INCREMENT,
  `refer_id` int DEFAULT NULL,
  `level_id` int DEFAULT NULL,
  `client_name` varchar(150) DEFAULT NULL,
  `client_email` varchar(100) DEFAULT NULL,
  `client_domain` varchar(150) DEFAULT NULL,
  `state_id` int DEFAULT NULL,
  `district_id` int DEFAULT NULL,
  `taluk_id` int DEFAULT NULL,
  `gp_id` int DEFAULT NULL,
  `ward_name` varchar(100) DEFAULT NULL,
  `joined_on` datetime DEFAULT NULL,
  `client_status` tinyint DEFAULT '1',
  PRIMARY KEY (`client_id`),
  KEY `refer_id` (`refer_id`),
  KEY `level_id` (`level_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `client_users`
--

DROP TABLE IF EXISTS `client_users`;
CREATE TABLE IF NOT EXISTS `client_users` (
  `client_user_id` int NOT NULL AUTO_INCREMENT,
  `client_id` int NOT NULL,
  `client_user_email` varchar(50) DEFAULT NULL,
  `client_user_mobile` varchar(15) DEFAULT NULL,
  `client_user_password` varchar(255) NOT NULL,
  `last_login` datetime DEFAULT NULL,
  `last_login_ip` varchar(25) DEFAULT NULL,
  `last_password_changed` datetime DEFAULT NULL,
  `client_user_status` int NOT NULL,
  `client_user_added_by` int NOT NULL,
  `client_user_added_on` datetime NOT NULL,
  PRIMARY KEY (`client_user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `contact_master`
--

DROP TABLE IF EXISTS `contact_master`;
CREATE TABLE IF NOT EXISTS `contact_master` (
  `contact_id` int NOT NULL AUTO_INCREMENT,
  `contact_name` varchar(150) DEFAULT NULL,
  `contact_mobile` varchar(20) DEFAULT NULL,
  `client_id` int DEFAULT NULL,
  `added_on` datetime DEFAULT NULL,
  `added_by` int DEFAULT NULL,
  `approve_status` tinyint DEFAULT '0',
  `contact_status` tinyint DEFAULT '1',
  `remarks` text,
  PRIMARY KEY (`contact_id`),
  KEY `client_id` (`client_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `designation_master`
--

DROP TABLE IF EXISTS `designation_master`;
CREATE TABLE IF NOT EXISTS `designation_master` (
  `dm_id` int NOT NULL AUTO_INCREMENT,
  `designation_name` varchar(100) NOT NULL,
  `dm_status` tinyint DEFAULT '1',
  PRIMARY KEY (`dm_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `district_master`
--

DROP TABLE IF EXISTS `district_master`;
CREATE TABLE IF NOT EXISTS `district_master` (
  `district_id` int NOT NULL AUTO_INCREMENT,
  `district_name` varchar(255) DEFAULT NULL,
  `state_id` int DEFAULT NULL,
  `district_status` tinyint DEFAULT '1',
  `district_added_on` datetime DEFAULT NULL,
  `district_added_by` int DEFAULT NULL,
  PRIMARY KEY (`district_id`),
  KEY `state_id` (`state_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `gp_master`
--

DROP TABLE IF EXISTS `gp_master`;
CREATE TABLE IF NOT EXISTS `gp_master` (
  `gp_id` int NOT NULL AUTO_INCREMENT,
  `gp_name` varchar(255) DEFAULT NULL,
  `taluk_id` int DEFAULT NULL,
  `gp_status` tinyint DEFAULT '1',
  `gp_added_on` datetime DEFAULT NULL,
  `gp_added_by` int DEFAULT NULL,
  PRIMARY KEY (`gp_id`),
  KEY `taluk_id` (`taluk_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `group_master`
--

DROP TABLE IF EXISTS `group_master`;
CREATE TABLE IF NOT EXISTS `group_master` (
  `group_id` int NOT NULL AUTO_INCREMENT,
  `group_name` varchar(150) DEFAULT NULL,
  `parent_group_id` int DEFAULT NULL,
  `group_start_date` date DEFAULT NULL,
  `group_end_date` date DEFAULT NULL,
  `remarks` text,
  `group_status` tinyint DEFAULT '1',
  `client_id` int DEFAULT NULL,
  `started_by` int DEFAULT NULL,
  `ended_by` int DEFAULT NULL,
  PRIMARY KEY (`group_id`),
  KEY `client_id` (`client_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `levels`
--

DROP TABLE IF EXISTS `levels`;
CREATE TABLE IF NOT EXISTS `levels` (
  `level_id` int NOT NULL AUTO_INCREMENT,
  `level_name` varchar(100) NOT NULL,
  `level_status` tinyint DEFAULT '1',
  PRIMARY KEY (`level_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `linked_users`
--

DROP TABLE IF EXISTS `linked_users`;
CREATE TABLE IF NOT EXISTS `linked_users` (
  `link_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `contact_id` int DEFAULT NULL,
  `linked_on` datetime DEFAULT NULL,
  `linked_by` int DEFAULT NULL,
  `linked_status` tinyint DEFAULT '1',
  `remarks` text,
  PRIMARY KEY (`link_id`),
  KEY `user_id` (`user_id`),
  KEY `contact_id` (`contact_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `state_master`
--

DROP TABLE IF EXISTS `state_master`;
CREATE TABLE IF NOT EXISTS `state_master` (
  `state_id` int NOT NULL AUTO_INCREMENT,
  `state_name` varchar(255) DEFAULT NULL,
  `state_status` tinyint DEFAULT '1',
  `state_added_on` datetime DEFAULT NULL,
  `state_added_by` int DEFAULT NULL,
  PRIMARY KEY (`state_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `taluk_master`
--

DROP TABLE IF EXISTS `taluk_master`;
CREATE TABLE IF NOT EXISTS `taluk_master` (
  `taluk_id` int NOT NULL AUTO_INCREMENT,
  `taluk_name` varchar(255) DEFAULT NULL,
  `district_id` int DEFAULT NULL,
  `taluk_status` tinyint DEFAULT '1',
  `taluk_added_on` datetime DEFAULT NULL,
  `taluk_added_by` int DEFAULT NULL,
  PRIMARY KEY (`taluk_id`),
  KEY `district_id` (`district_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `team_master`
--

DROP TABLE IF EXISTS `team_master`;
CREATE TABLE IF NOT EXISTS `team_master` (
  `tm_id` int NOT NULL AUTO_INCREMENT,
  `contact_id` int DEFAULT NULL,
  `dm_id` int DEFAULT NULL,
  `group_id` int DEFAULT NULL,
  `client_id` int DEFAULT NULL,
  `tm_added_on` datetime DEFAULT NULL,
  `tm_added_by` int DEFAULT NULL,
  `remarks` text,
  `tm_status` tinyint DEFAULT '1',
  PRIMARY KEY (`tm_id`),
  KEY `contact_id` (`contact_id`),
  KEY `dm_id` (`dm_id`),
  KEY `group_id` (`group_id`),
  KEY `client_id` (`client_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_master`
--

DROP TABLE IF EXISTS `user_master`;
CREATE TABLE IF NOT EXISTS `user_master` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `user_mobile` varchar(20) NOT NULL,
  `user_fullname` varchar(100) DEFAULT NULL,
  `user_email` varchar(100) DEFAULT NULL,
  `profile_photo` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `user_mobile` (`user_mobile`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_permission`
--

DROP TABLE IF EXISTS `user_permission`;
CREATE TABLE IF NOT EXISTS `user_permission` (
  `perm_id` int NOT NULL AUTO_INCREMENT,
  `admin_user_id` int DEFAULT NULL,
  `permission` text,
  `last_updated` datetime DEFAULT NULL,
  `last_updated_by` int DEFAULT NULL,
  PRIMARY KEY (`perm_id`),
  KEY `admin_user_id` (`admin_user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `ward_master`
--

DROP TABLE IF EXISTS `ward_master`;
CREATE TABLE IF NOT EXISTS `ward_master` (
  `ward_id` int NOT NULL AUTO_INCREMENT,
  `ward_name` varchar(255) DEFAULT NULL,
  `client_id` int DEFAULT NULL,
  `gp_id` int DEFAULT NULL,
  `ward_status` tinyint DEFAULT '1',
  `ward_added_on` datetime DEFAULT NULL,
  `ward_added_by` int DEFAULT NULL,
  PRIMARY KEY (`ward_id`),
  KEY `gp_id` (`gp_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
