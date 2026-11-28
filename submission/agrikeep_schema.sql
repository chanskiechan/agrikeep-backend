-- AgriKeep schema export (structure only).

-- Select an empty database before importing.

SET NAMES utf8mb4;

CREATE TABLE `farm_owners` (
  `ownerId` int(11) NOT NULL AUTO_INCREMENT,
  `fullName` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `passwordHash` varchar(255) NOT NULL,
  `role` varchar(20) NOT NULL DEFAULT 'farm-owner',
  `isActive` tinyint(4) NOT NULL DEFAULT 1,
  PRIMARY KEY (`ownerId`),
  UNIQUE KEY `IDX_c5a1688a2ac1339e2b6c025f30` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `farms` (
  `farmId` int(11) NOT NULL AUTO_INCREMENT,
  `ownerId` int(11) NOT NULL,
  `farmName` varchar(100) NOT NULL,
  `location` varchar(150) NOT NULL,
  PRIMARY KEY (`farmId`),
  KEY `FK_2c9880c922f2211e47c3f074d5b` (`ownerId`),
  CONSTRAINT `FK_2c9880c922f2211e47c3f074d5b` FOREIGN KEY (`ownerId`) REFERENCES `farm_owners` (`ownerId`) ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `farm_activities` (
  `activityId` int(11) NOT NULL AUTO_INCREMENT,
  `farmId` int(11) NOT NULL,
  `activityName` varchar(100) NOT NULL,
  `activityDate` date NOT NULL,
  `description` varchar(255) NOT NULL,
  PRIMARY KEY (`activityId`),
  KEY `FK_99032ffa9946108ec2a1277d68b` (`farmId`),
  CONSTRAINT `FK_99032ffa9946108ec2a1277d68b` FOREIGN KEY (`farmId`) REFERENCES `farms` (`farmId`) ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `expenses` (
  `expenseId` int(11) NOT NULL AUTO_INCREMENT,
  `farmId` int(11) NOT NULL,
  `expenseType` varchar(100) NOT NULL,
  `amount` decimal(12,2) NOT NULL,
  `expenseDate` date NOT NULL,
  PRIMARY KEY (`expenseId`),
  KEY `FK_a3cf7678e4717a9d38a1a2a06e5` (`farmId`),
  CONSTRAINT `FK_a3cf7678e4717a9d38a1a2a06e5` FOREIGN KEY (`farmId`) REFERENCES `farms` (`farmId`) ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `harvests` (
  `harvestId` int(11) NOT NULL AUTO_INCREMENT,
  `farmId` int(11) NOT NULL,
  `cropName` varchar(100) NOT NULL,
  `quantity` decimal(12,2) NOT NULL,
  `harvestDate` date NOT NULL,
  PRIMARY KEY (`harvestId`),
  KEY `FK_1a1b3f03ae8fcad1ba5b46bae3a` (`farmId`),
  CONSTRAINT `FK_1a1b3f03ae8fcad1ba5b46bae3a` FOREIGN KEY (`farmId`) REFERENCES `farms` (`farmId`) ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `planting_schedules` (
  `scheduleId` int(11) NOT NULL AUTO_INCREMENT,
  `farmId` int(11) NOT NULL,
  `cropName` varchar(100) NOT NULL,
  `plantingDate` date NOT NULL,
  `expectedHarvestDate` date NOT NULL,
  PRIMARY KEY (`scheduleId`),
  KEY `FK_796cf9979debcaae4cd1c68f333` (`farmId`),
  CONSTRAINT `FK_796cf9979debcaae4cd1c68f333` FOREIGN KEY (`farmId`) REFERENCES `farms` (`farmId`) ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `auth_sessions` (
  `id` varchar(36) NOT NULL,
  `ownerId` int(11) NOT NULL,
  `expiresAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_b9afe08fdc63fd0de5295cf75e9` (`ownerId`),
  CONSTRAINT `FK_b9afe08fdc63fd0de5295cf75e9` FOREIGN KEY (`ownerId`) REFERENCES `farm_owners` (`ownerId`) ON DELETE CASCADE ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
