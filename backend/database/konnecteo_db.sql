/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19  Distrib 10.11.14-MariaDB, for debian-linux-gnu (x86_64)
--
-- Host: localhost    Database: konnecteo_db
-- ------------------------------------------------------
-- Server version	10.11.14-MariaDB-0ubuntu0.24.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `animal_anecdotes`
--

DROP TABLE IF EXISTS `animal_anecdotes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `animal_anecdotes` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `animal_id` int(11) NOT NULL,
  `title` varchar(150) NOT NULL,
  `content` text NOT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_anecdotes_animal` (`animal_id`),
  CONSTRAINT `fk_anecdotes_animal` FOREIGN KEY (`animal_id`) REFERENCES `animals` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `animal_anecdotes`
--

LOCK TABLES `animal_anecdotes` WRITE;
/*!40000 ALTER TABLE `animal_anecdotes` DISABLE KEYS */;
/*!40000 ALTER TABLE `animal_anecdotes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `animal_media`
--

DROP TABLE IF EXISTS `animal_media`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `animal_media` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `animal_id` int(11) NOT NULL,
  `media_type` enum('image','video','audio') NOT NULL,
  `file_url` varchar(500) NOT NULL,
  `title` varchar(150) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `is_primary` tinyint(1) DEFAULT 0,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_animal_media_animal` (`animal_id`),
  CONSTRAINT `fk_animal_media_animal` FOREIGN KEY (`animal_id`) REFERENCES `animals` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `animal_media`
--

LOCK TABLES `animal_media` WRITE;
/*!40000 ALTER TABLE `animal_media` DISABLE KEYS */;
/*!40000 ALTER TABLE `animal_media` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `animals`
--

DROP TABLE IF EXISTS `animals`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `animals` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `scientific_name` varchar(200) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `origin` varchar(255) DEFAULT NULL,
  `habitat` text DEFAULT NULL,
  `diet` text DEFAULT NULL,
  `behavior` text DEFAULT NULL,
  `conservation_status_id` int(11) DEFAULT NULL,
  `lifespan` varchar(100) DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_animals_conservation` (`conservation_status_id`),
  CONSTRAINT `fk_animals_conservation` FOREIGN KEY (`conservation_status_id`) REFERENCES `conservation_statuses` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `animals`
--

LOCK TABLES `animals` WRITE;
/*!40000 ALTER TABLE `animals` DISABLE KEYS */;
INSERT INTO `animals` VALUES
(3,'Lémur catta','Lemur catta','Mammifère','Lémurien emblématique de Madagascar.','Madagascar',NULL,NULL,NULL,NULL,NULL,NULL,'2026-12-12 23:28:24','2026-12-12 23:28:24');
/*!40000 ALTER TABLE `animals` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `buildings`
--

DROP TABLE IF EXISTS `buildings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `buildings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `category` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `function` text DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `buildings`
--

LOCK TABLES `buildings` WRITE;
/*!40000 ALTER TABLE `buildings` DISABLE KEYS */;
INSERT INTO `buildings` VALUES
(2,'Hotel','4','kaly','Resto','1235','2026-12-13 06:17:36','2026-12-13 06:17:36');
/*!40000 ALTER TABLE `buildings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `conservation_statuses`
--

DROP TABLE IF EXISTS `conservation_statuses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `conservation_statuses` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `code` varchar(2) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `conservation_statuses`
--

LOCK TABLES `conservation_statuses` WRITE;
/*!40000 ALTER TABLE `conservation_statuses` DISABLE KEYS */;
INSERT INTO `conservation_statuses` VALUES
(1,'EX','Éteint',NULL),
(2,'EW','Éteint à l’état sauvage',NULL),
(3,'CR','En danger critique',NULL),
(4,'EN','En danger',NULL),
(5,'VU','Vulnérable',NULL),
(6,'NT','Quasi menacé',NULL),
(7,'LC','Préoccupation mineure',NULL),
(8,'DD','Données insuffisantes',NULL),
(9,'NE','Non évalué',NULL);
/*!40000 ALTER TABLE `conservation_statuses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `park_animals`
--

DROP TABLE IF EXISTS `park_animals`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `park_animals` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `park_id` int(11) NOT NULL,
  `animal_id` int(11) NOT NULL,
  `zone_id` int(11) DEFAULT NULL,
  `quantity` int(11) DEFAULT 1,
  `notes` text DEFAULT NULL,
  `map_x` decimal(10,2) DEFAULT NULL,
  `map_y` decimal(10,2) DEFAULT NULL,
  `map_z` decimal(10,2) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_park_animals_park` (`park_id`),
  KEY `fk_park_animals_animal` (`animal_id`),
  KEY `fk_park_animals_zone` (`zone_id`),
  CONSTRAINT `fk_park_animals_animal` FOREIGN KEY (`animal_id`) REFERENCES `animals` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_park_animals_park` FOREIGN KEY (`park_id`) REFERENCES `parks` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_park_animals_zone` FOREIGN KEY (`zone_id`) REFERENCES `zones` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `park_animals`
--

LOCK TABLES `park_animals` WRITE;
/*!40000 ALTER TABLE `park_animals` DISABLE KEYS */;
/*!40000 ALTER TABLE `park_animals` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `park_buildings`
--

DROP TABLE IF EXISTS `park_buildings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `park_buildings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `park_id` int(11) NOT NULL,
  `building_id` int(11) NOT NULL,
  `zone_id` int(11) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `map_x` decimal(10,2) DEFAULT NULL,
  `map_y` decimal(10,2) DEFAULT NULL,
  `map_z` decimal(10,2) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_park_buildings_park` (`park_id`),
  KEY `fk_park_buildings_building` (`building_id`),
  KEY `fk_park_buildings_zone` (`zone_id`),
  CONSTRAINT `fk_park_buildings_building` FOREIGN KEY (`building_id`) REFERENCES `buildings` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_park_buildings_park` FOREIGN KEY (`park_id`) REFERENCES `parks` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_park_buildings_zone` FOREIGN KEY (`zone_id`) REFERENCES `zones` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `park_buildings`
--

LOCK TABLES `park_buildings` WRITE;
/*!40000 ALTER TABLE `park_buildings` DISABLE KEYS */;
/*!40000 ALTER TABLE `park_buildings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `park_plants`
--

DROP TABLE IF EXISTS `park_plants`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `park_plants` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `park_id` int(11) NOT NULL,
  `plant_id` int(11) NOT NULL,
  `zone_id` int(11) DEFAULT NULL,
  `quantity` int(11) DEFAULT 1,
  `notes` text DEFAULT NULL,
  `map_x` decimal(10,2) DEFAULT NULL,
  `map_y` decimal(10,2) DEFAULT NULL,
  `map_z` decimal(10,2) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_park_plants_park` (`park_id`),
  KEY `fk_park_plants_plant` (`plant_id`),
  KEY `fk_park_plants_zone` (`zone_id`),
  CONSTRAINT `fk_park_plants_park` FOREIGN KEY (`park_id`) REFERENCES `parks` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_park_plants_plant` FOREIGN KEY (`plant_id`) REFERENCES `plants` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_park_plants_zone` FOREIGN KEY (`zone_id`) REFERENCES `zones` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `park_plants`
--

LOCK TABLES `park_plants` WRITE;
/*!40000 ALTER TABLE `park_plants` DISABLE KEYS */;
/*!40000 ALTER TABLE `park_plants` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `parks`
--

DROP TABLE IF EXISTS `parks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `parks` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `slug` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `latitude` decimal(10,7) DEFAULT NULL,
  `longitude` decimal(10,7) DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `parks`
--

LOCK TABLES `parks` WRITE;
/*!40000 ALTER TABLE `parks` DISABLE KEYS */;
INSERT INTO `parks` VALUES
(1,'Parc botanique et zoologique de Tsimbazaza','tsimbazaza','Parc botanique et zoologique de Tsimbazaza, situé à Antananarivo, Madagascar. Un espace dédié à la découverte de la biodiversité malgache.',NULL,NULL,NULL,NULL,1,'2026-12-12 21:06:53','2026-12-12 23:05:51');
/*!40000 ALTER TABLE `parks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `plants`
--

DROP TABLE IF EXISTS `plants`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `plants` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `scientific_name` varchar(200) DEFAULT NULL,
  `family` varchar(150) DEFAULT NULL,
  `origin` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `habitat` text DEFAULT NULL,
  `height` varchar(100) DEFAULT NULL,
  `particularities` text DEFAULT NULL,
  `medicinal_uses` text DEFAULT NULL,
  `properties` text DEFAULT NULL,
  `flowering_period` varchar(150) DEFAULT NULL,
  `fruits` text DEFAULT NULL,
  `ecological_importance` text DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `plants`
--

LOCK TABLES `plants` WRITE;
/*!40000 ALTER TABLE `plants` DISABLE KEYS */;
INSERT INTO `plants` VALUES
(2,'Ravinala','Ravenala madagascariensis','Strelitziaceae','Madagascar','Arbre du voyageur, emblématique de Madagascar.',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'2026-12-13 02:04:17','2026-12-13 02:04:17'),
(3,'Ravinala','Ravenala madagascariensis','Strelitziaceae','Madagascar','Arbre du voyageur, emblématique de Madagascar.',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'2026-12-13 02:04:46','2026-12-13 02:04:46');
/*!40000 ALTER TABLE `plants` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `points_of_interest`
--

DROP TABLE IF EXISTS `points_of_interest`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `points_of_interest` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `park_id` int(11) NOT NULL,
  `zone_id` int(11) DEFAULT NULL,
  `name` varchar(150) NOT NULL,
  `type` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `latitude` decimal(10,7) DEFAULT NULL,
  `longitude` decimal(10,7) DEFAULT NULL,
  `map_x` decimal(10,2) DEFAULT NULL,
  `map_y` decimal(10,2) DEFAULT NULL,
  `map_z` decimal(10,2) DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_poi_park` (`park_id`),
  KEY `fk_poi_zone` (`zone_id`),
  CONSTRAINT `fk_poi_park` FOREIGN KEY (`park_id`) REFERENCES `parks` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_poi_zone` FOREIGN KEY (`zone_id`) REFERENCES `zones` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `points_of_interest`
--

LOCK TABLES `points_of_interest` WRITE;
/*!40000 ALTER TABLE `points_of_interest` DISABLE KEYS */;
/*!40000 ALTER TABLE `points_of_interest` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `zones`
--

DROP TABLE IF EXISTS `zones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `zones` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `park_id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `map_x` decimal(10,2) DEFAULT NULL,
  `map_z` decimal(10,2) DEFAULT NULL,
  `radius_x` decimal(10,2) DEFAULT NULL,
  `radius_z` decimal(10,2) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_zones_park` (`park_id`),
  CONSTRAINT `fk_zones_park` FOREIGN KEY (`park_id`) REFERENCES `parks` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `zones`
--

LOCK TABLES `zones` WRITE;
/*!40000 ALTER TABLE `zones` DISABLE KEYS */;
INSERT INTO `zones` VALUES
(1,1,'Zone des lémuriens','Espace consacré à l observation des lémuriens.','animals',-30.00,-22.00,12.00,9.00,'2026-12-12 21:08:08','2026-12-12 21:08:08'),
(2,1,'Zone du lac','Espace autour du lac du parc.','nature',0.00,-22.00,13.00,8.00,'2026-12-12 21:08:50','2026-12-12 21:08:50'),
(3,1,'Zone botanique','Espace consacré à la découverte des plantes et des espèces végétales.','plants',29.00,-24.00,12.00,10.00,'2026-12-12 21:12:13','2026-12-12 21:12:13'),
(4,1,'Zone des oiseaux','Espace consacré à la découverte et à l observation des oiseaux.','animals',-31.00,18.00,12.00,10.00,'2026-12-12 21:13:08','2026-12-12 21:13:08'),
(5,1,'Zone des reptiles','Espace consacré à la découverte des reptiles.','animals',33.00,10.00,12.00,10.00,'2026-12-12 21:13:37','2026-12-12 21:13:37'),
(6,1,'Zone d entrée','Zone principale permettant aux visiteurs d accéder au parc.','entrance',0.00,35.00,10.00,5.00,'2026-12-12 21:14:29','2026-12-12 21:14:29');
/*!40000 ALTER TABLE `zones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'konnecteo_db'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-13 20:35:52
