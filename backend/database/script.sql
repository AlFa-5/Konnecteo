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

-- Dump completed on 2026-12-14  7:27:50
-- ============================================================
-- KONNECTEO - DONNEES DE DEMONSTRATION
-- A importer une seule fois dans konnecteo_db.
-- Ces exemples servent aux tests de l'interface et ne constituent
-- pas un inventaire officiel/verifie du Parc de Tsimbazaza.
-- Ne supprime aucune donnee existante.
-- ============================================================

SET NAMES utf8mb4;
START TRANSACTION;

-- ------------------------------------------------------------
-- 1. ANIMAUX (le Lémur catta existant est conservé)
-- ------------------------------------------------------------
INSERT INTO animals
(name, scientific_name, category, description, origin, habitat, diet, behavior,
 conservation_status_id, lifespan, image_url)
SELECT v.name, v.scientific_name, v.category, v.description, v.origin, v.habitat,
       v.diet, v.behavior, (SELECT id FROM conservation_statuses WHERE code = v.status_code LIMIT 1),
       v.lifespan, CONCAT('https://placehold.co/800x600?text=', REPLACE(v.name, ' ', '+'))
FROM (
 SELECT 'Indri' name, 'Indri indri' scientific_name, 'Mammifère' category,
 'Grand lémurien arboricole de Madagascar, connu pour ses vocalisations puissantes.' description,
 'Madagascar' origin, 'Forêts humides de l’est' habitat, 'Feuilles, fruits et fleurs' diet,
 'Vit en groupes familiaux et communique par des chants' behavior, 'CR' status_code, '15 à 20 ans' lifespan
 UNION ALL SELECT 'Sifaka de Verreaux','Propithecus verreauxi','Mammifère',
 'Lémurien adapté aux milieux secs, capable de bonds impressionnants entre les arbres.',
 'Madagascar','Forêts sèches et zones boisées','Feuilles, fleurs et fruits',
 'Se déplace par bonds latéraux au sol','EN','20 à 25 ans'
 UNION ALL SELECT 'Aye-aye','Daubentonia madagascariensis','Mammifère',
 'Lémurien nocturne qui utilise un doigt allongé pour extraire des larves du bois.',
 'Madagascar','Forêts tropicales et plantations','Larves, fruits, graines et nectar',
 'Nocturne et principalement solitaire','EN','20 à 25 ans'
 UNION ALL SELECT 'Fossa','Cryptoprocta ferox','Mammifère',
 'Carnivore endémique de Madagascar et prédateur important de plusieurs lémuriens.',
 'Madagascar','Forêts sèches et humides','Petits mammifères, oiseaux et reptiles',
 'Agile, terrestre et arboricole','VU','15 à 20 ans'
 UNION ALL SELECT 'Vari roux','Varecia rubra','Mammifère',
 'Lémurien arboricole au pelage roux et noir, principalement frugivore.',
 'Madagascar','Forêts tropicales humides du nord-est','Fruits, nectar et feuilles',
 'Vit en groupes et participe à la dispersion des graines','CR','15 à 20 ans'
 UNION ALL SELECT 'Vari noir et blanc','Varecia variegata','Mammifère',
 'Grand lémurien arboricole au pelage contrasté, actif surtout le jour.',
 'Madagascar','Forêts tropicales humides','Fruits, nectar et feuilles',
 'Vocalisations fortes et vie sociale','CR','15 à 20 ans'
 UNION ALL SELECT 'Lémur brun','Eulemur fulvus','Mammifère',
 'Lémurien de taille moyenne vivant dans différents types de forêts.',
 'Madagascar','Forêts sèches et humides','Fruits, feuilles et fleurs',
 'Actif le jour et au crépuscule','LC','15 à 20 ans'
 UNION ALL SELECT 'Microcèbe mignon','Microcebus murinus','Mammifère',
 'Petit lémurien nocturne parmi les plus petits primates du monde.',
 'Madagascar','Forêts sèches et zones arbustives','Insectes, fruits, nectar et gomme',
 'Nocturne, discret et agile','LC','5 à 8 ans'
 UNION ALL SELECT 'Tenrec commun','Tenrec ecaudatus','Mammifère',
 'Mammifère insectivore malgache reconnaissable à son museau allongé.',
 'Madagascar','Forêts, prairies et jardins','Insectes, vers et petits animaux',
 'Principalement nocturne','LC','5 à 7 ans'
 UNION ALL SELECT 'Caméléon panthère','Furcifer pardalis','Reptile',
 'Caméléon coloré du nord et de l’est de Madagascar.',
 'Madagascar','Forêts et végétation arbustive','Insectes',
 'Change de couleur et capture ses proies avec sa langue','LC','5 à 7 ans'
 UNION ALL SELECT 'Caméléon tapis','Furcifer lateralis','Reptile',
 'Caméléon malgache de petite taille vivant dans les milieux végétalisés.',
 'Madagascar','Prairies, jardins et lisières forestières','Insectes',
 'Utilise sa longue langue pour capturer les insectes','LC','1 à 3 ans'
 UNION ALL SELECT 'Tortue radiée','Astrochelys radiata','Reptile',
 'Tortue terrestre reconnaissable aux motifs jaunes rayonnants de sa carapace.',
 'Sud de Madagascar','Forêts épineuses et milieux secs','Herbes, feuilles et fruits',
 'Se déplace lentement et recherche les zones ensoleillées','CR','50 à 100 ans'
 UNION ALL SELECT 'Boa de Madagascar','Acrantophis madagascariensis','Reptile',
 'Grand serpent constricteur non venimeux endémique de Madagascar.',
 'Madagascar','Forêts et milieux broussailleux','Petits mammifères et oiseaux',
 'Chasse à l’affût et utilise la constriction','VU','15 à 25 ans'
 UNION ALL SELECT 'Canard de Meller','Anas melleri','Oiseau',
 'Canard endémique de Madagascar associé aux zones humides.',
 'Madagascar','Lacs, marais et cours d’eau','Plantes aquatiques et petits invertébrés',
 'Nage et recherche sa nourriture dans les zones peu profondes','EN','10 à 15 ans'
 UNION ALL SELECT 'Pochard de Madagascar','Aythya innotata','Oiseau',
 'Canard plongeur malgache extrêmement rare, associé aux lacs d’eau douce.',
 'Madagascar','Lacs d’eau douce et marais','Plantes aquatiques et invertébrés',
 'Plonge pour rechercher sa nourriture','CR','Donnée variable'
) AS v
WHERE NOT EXISTS (
 SELECT 1 FROM animals a WHERE a.scientific_name = v.scientific_name
);

-- ------------------------------------------------------------
-- 2. PLANTES (les deux Ravinala existants sont conservés)
-- ------------------------------------------------------------
INSERT INTO plants
(name, scientific_name, family, origin, description, habitat, height,
 particularities, medicinal_uses, properties, flowering_period, fruits,
 ecological_importance, image_url)
SELECT v.name, v.scientific_name, v.family, 'Madagascar', v.description, v.habitat,
       v.height, v.particularities, v.medicinal_uses, v.properties, v.flowering_period,
       v.fruits, v.ecological_importance,
       CONCAT('https://placehold.co/800x600?text=', REPLACE(v.name, ' ', '+'))
FROM (
 SELECT 'Baobab de Grandidier' name,'Adansonia grandidieri' scientific_name,'Malvaceae' family,
 'Grand arbre emblématique de Madagascar, au tronc massif et au port caractéristique.' description,
 'Forêts sèches et paysages de l’ouest' habitat,'Jusqu’à 25 m' height,
 'Tronc très large servant au stockage de l’eau' particularities,
 'Usages traditionnels locaux à documenter' medicinal_uses,'Fruits et graines valorisables' properties,
 'Saison chaude' flowering_period,'Fruits secs contenant des graines' fruits,
 'Fournit nourriture et abri à différentes espèces' ecological_importance
 UNION ALL SELECT 'Baobab fony','Adansonia rubrostipa','Malvaceae',
 'Baobab malgache adapté aux régions sèches.','Forêts sèches de l’ouest et du sud','Jusqu’à 20 m',
 'Tronc renflé et écorce souvent rougeâtre','Usages traditionnels à documenter','Espèce adaptée à la sécheresse',
 'Saison chaude','Fruits contenant une pulpe sèche','Ressource alimentaire et abri pour la faune'
 UNION ALL SELECT 'Baobab za','Adansonia za','Malvaceae',
 'Baobab endémique de Madagascar présent dans plusieurs régions de l’île.','Forêts sèches','Jusqu’à 30 m',
 'Tronc renflé et branches étalées','Usages traditionnels à documenter','Espèce résistante aux milieux secs',
 'Saison chaude','Fruits ovoïdes','Participe à la structure des écosystèmes secs'
 UNION ALL SELECT 'Pachypodium de Lamère','Pachypodium lamerei','Apocynaceae',
 'Plante succulente malgache au tronc épineux et aux feuilles regroupées au sommet.','Milieux rocheux et secs','Jusqu’à 6 m',
 'Tronc épais couvert d’épines','Ne pas utiliser sans avis spécialisé','Stocke l’eau dans son tronc',
 'Saison chaude','Fruits allongés','Adaptation remarquable aux milieux arides'
 UNION ALL SELECT 'Alluaudia','Alluaudia procera','Didiereaceae',
 'Arbre épineux caractéristique des fourrés épineux du sud de Madagascar.','Fourrés épineux du sud','Jusqu’à 15 m',
 'Tiges verticales portant de petites feuilles','Usages locaux à documenter','Adaptation à la sécheresse',
 'Variable selon les conditions','Petits fruits','Abri et ressource pour la faune locale'
 UNION ALL SELECT 'Palmier triangle','Dypsis decaryi','Arecaceae',
 'Palmier malgache reconnaissable à la disposition triangulaire de ses feuilles.','Forêts sèches et jardins tropicaux','Jusqu’à 15 m',
 'Base des feuilles disposée en trois directions','Aucun usage médical indiqué','Espèce ornementale',
 'Saison chaude','Petits fruits','Ressource et abri pour la faune'
 UNION ALL SELECT 'Bismarckia','Bismarckia nobilis','Arecaceae',
 'Grand palmier malgache aux feuilles palmées de couleur gris argenté.','Ouest et nord-ouest de Madagascar','Jusqu’à 25 m',
 'Feuilles larges en éventail','Usages traditionnels à documenter','Bonne adaptation aux régions chaudes',
 'Selon les conditions locales','Fruits charnus','Contribue aux paysages et habitats locaux'
 UNION ALL SELECT 'Népenthès de Madagascar','Nepenthes madagascariensis','Nepenthaceae',
 'Plante carnivore malgache qui piège de petits animaux dans des urnes.','Zones humides et sols pauvres du sud-est','Plante grimpante',
 'Urnes pièges contenant un liquide digestif','Aucun usage médical indiqué','Plante carnivore',
 'Variable','Petites fleurs','Participe à la diversité des plantes insectivores'
 UNION ALL SELECT 'Pandanus','Pandanus utilis','Pandanaceae',
 'Arbre tropical aux longues feuilles disposées en spirale.','Littoral et zones humides','Jusqu’à 10 m',
 'Racines échasses et feuilles longues','Usages artisanaux traditionnels','Feuilles fibreuses',
 'Variable','Fruits groupés','Abri pour la petite faune'
 UNION ALL SELECT 'Aloès de Vaombe','Aloe vaombe','Asphodelaceae',
 'Grand aloès malgache aux feuilles charnues et à la floraison rouge.','Milieux secs du sud de Madagascar','Jusqu’à 3 m',
 'Inflorescence rouge remarquable','Ne pas appliquer sans avis médical','Feuilles succulentes',
 'Saison sèche à chaude','Capsules','Ressource pour les pollinisateurs'
 UNION ALL SELECT 'Catharanthus','Catharanthus roseus','Apocynaceae',
 'Petite plante à fleurs présente dans les régions tropicales, aussi connue en horticulture.','Milieux ouverts et jardins','30 à 100 cm',
 'Fleurs généralement roses ou blanches','Plante toxique : ne pas ingérer','Composés étudiés en pharmacologie',
 'Longue période en climat favorable','Follicules','Ressource pour certains insectes pollinisateurs'
 UNION ALL SELECT 'Uapaca','Uapaca bojeri','Phyllanthaceae',
 'Arbre malgache associé notamment aux formations de tapia.','Hauts plateaux et forêts de tapia','Variable',
 'Feuillage adapté aux formations forestières locales','Usages locaux à documenter','Espèce forestière',
 'Selon la région','Fruits','Participe aux écosystèmes des hauts plateaux'
 UNION ALL SELECT 'Dalbergia','Dalbergia baronii','Fabaceae',
 'Arbre malgache appartenant au groupe des palissandres.','Forêts humides de Madagascar','Variable',
 'Bois précieux, soumis à des enjeux de conservation','Aucun usage médical indiqué','Bois dense',
 'Variable','Gousses','Rôle forestier important ; exploitation à encadrer'
 UNION ALL SELECT 'Canarium','Canarium madagascariensis','Burseraceae',
 'Arbre forestier malgache produisant des fruits.','Forêts humides et zones boisées','Variable',
 'Produit une résine chez certaines espèces du genre','Usages traditionnels à documenter','Espèce forestière',
 'Variable','Fruits charnus','Nourriture pour la faune et contribution au couvert forestier'
) AS v
WHERE NOT EXISTS (
 SELECT 1 FROM plants p WHERE p.scientific_name = v.scientific_name
);

-- ------------------------------------------------------------
-- 3. BATIMENTS ET INSTALLATIONS DE DEMONSTRATION
-- ------------------------------------------------------------
INSERT INTO buildings (name, category, description, `function`, image_url)
SELECT v.name, v.category, v.description, v.function,
       CONCAT('https://placehold.co/800x600?text=', REPLACE(v.name, ' ', '+'))
FROM (
 SELECT 'Accueil des visiteurs' name,'Service' category,
 'Fiche de démonstration : bâtiment d’accueil à confirmer sur le terrain.' description,
 'Information, orientation et accueil du public' `function`
 UNION ALL SELECT 'Espace pédagogique','Éducation',
 'Installation illustrative destinée aux activités de découverte.','Animations et sensibilisation à la biodiversité'
 UNION ALL SELECT 'Serre botanique','Botanique',
 'Fiche de démonstration pour une installation de présentation des plantes.','Présentation et protection de collections végétales'
 UNION ALL SELECT 'Centre de soins','Conservation',
 'Installation illustrative ; existence et appellation à vérifier.','Soins et suivi des animaux'
 UNION ALL SELECT 'Pavillon des oiseaux','Zoologie',
 'Fiche de démonstration pour un espace consacré aux oiseaux.','Observation et présentation pédagogique'
 UNION ALL SELECT 'Kiosque de repos','Service',
 'Point de service fictif utilisé pour tester la gestion des bâtiments.','Repos des visiteurs'
 UNION ALL SELECT 'Sanitaires','Service',
 'Fiche de démonstration d’un équipement destiné aux visiteurs.','Installations sanitaires'
) AS v
WHERE NOT EXISTS (SELECT 1 FROM buildings b WHERE b.name = v.name);

-- ------------------------------------------------------------
-- 4. ASSOCIATIONS DES ANIMAUX, PLANTES ET BATIMENTS AU PARC
-- ------------------------------------------------------------
INSERT INTO park_animals (park_id, animal_id, zone_id, quantity, notes, map_x, map_y, map_z)
SELECT p.id, a.id, z.id, 2, 'Association fictive de démonstration ; emplacement à confirmer.',
       z.map_x, 0, z.map_z
FROM parks p
JOIN animals a ON a.scientific_name IN
 ('Lemur catta','Indri indri','Propithecus verreauxi','Daubentonia madagascariensis',
  'Cryptoprocta ferox','Varecia rubra','Varecia variegata','Eulemur fulvus',
  'Microcebus murinus','Tenrec ecaudatus','Furcifer pardalis','Furcifer lateralis',
  'Astrochelys radiata','Acrantophis madagascariensis','Anas melleri','Aythya innotata')
JOIN zones z ON z.park_id = p.id AND z.name =
 CASE
  WHEN a.category = 'Oiseau' THEN 'Zone des oiseaux'
  WHEN a.category = 'Reptile' THEN 'Zone des reptiles'
  WHEN a.scientific_name IN ('Lemur catta','Indri indri','Propithecus verreauxi',
       'Daubentonia madagascariensis','Cryptoprocta ferox','Varecia rubra',
       'Varecia variegata','Eulemur fulvus','Microcebus murinus','Tenrec ecaudatus')
       THEN 'Zone des lémuriens'
  ELSE 'Zone des animaux'
 END
WHERE p.slug = 'tsimbazaza'
AND NOT EXISTS (SELECT 1 FROM park_animals pa WHERE pa.park_id=p.id AND pa.animal_id=a.id);

INSERT INTO park_plants (park_id, plant_id, zone_id, quantity, notes, map_x, map_y, map_z)
SELECT p.id, pl.id, z.id, 3, 'Association de démonstration ; présence réelle à confirmer.',
       z.map_x, 0, z.map_z
FROM parks p
JOIN plants pl ON pl.scientific_name IN
 ('Ravenala madagascariensis','Adansonia grandidieri','Adansonia rubrostipa',
  'Adansonia za','Pachypodium lamerei','Alluaudia procera','Dypsis decaryi',
  'Bismarckia nobilis','Nepenthes madagascariensis','Pandanus utilis',
  'Aloe vaombe','Catharanthus roseus','Uapaca bojeri','Dalbergia baronii',
  'Canarium madagascariensis')
JOIN zones z ON z.park_id=p.id AND z.name='Zone botanique'
WHERE p.slug='tsimbazaza'
AND NOT EXISTS (SELECT 1 FROM park_plants pp WHERE pp.park_id=p.id AND pp.plant_id=pl.id);

INSERT INTO park_buildings (park_id, building_id, zone_id, notes, map_x, map_y, map_z)
SELECT p.id, b.id, z.id, 'Emplacement fictif de démonstration ; à confirmer.',
       z.map_x, 0, z.map_z
FROM parks p
JOIN buildings b ON b.name IN
 ('Accueil des visiteurs','Espace pédagogique','Serre botanique','Centre de soins',
  'Pavillon des oiseaux','Kiosque de repos','Sanitaires')
JOIN zones z ON z.park_id=p.id AND z.name =
 CASE WHEN b.name='Accueil des visiteurs' THEN 'Zone d''entrée'
      WHEN b.name='Serre botanique' THEN 'Zone botanique'
      WHEN b.name='Pavillon des oiseaux' THEN 'Zone des oiseaux'
      ELSE 'Zone du lac' END
WHERE p.slug='tsimbazaza'
AND NOT EXISTS (SELECT 1 FROM park_buildings pb WHERE pb.park_id=p.id AND pb.building_id=b.id);

-- ------------------------------------------------------------
-- 5. POINTS D'INTERET (positions locales illustratives, pas GPS)
-- ------------------------------------------------------------
INSERT INTO points_of_interest
(park_id, zone_id, name, type, description, latitude, longitude, map_x, map_y, map_z, image_url)
SELECT p.id, z.id, v.name, v.type, v.description, NULL, NULL, v.map_x, 0, v.map_z,
       CONCAT('https://placehold.co/800x600?text=', REPLACE(v.name, ' ', '+'))
FROM parks p
JOIN (
 SELECT 'Entrée principale' name,'Accès' type,'Point de démonstration ; position exacte à confirmer.' description,
        'Zone d''entrée' zone_name, 0.0 map_x, 35.0 map_z
 UNION ALL SELECT 'Point d’information','Service','Emplacement illustratif à vérifier.','Zone d''entrée',5,32
 UNION ALL SELECT 'Bord du lac','Nature','Point de découverte du paysage lacustre.','Zone du lac',0,-22
 UNION ALL SELECT 'Belvédère du lac','Observation','Point d’observation fictif.','Zone du lac',7,-20
 UNION ALL SELECT 'Jardin des plantes','Botanique','Point de découverte botanique à confirmer.','Zone botanique',29,-24
 UNION ALL SELECT 'Collection de palmiers','Botanique','Point illustratif pour la collection végétale.','Zone botanique',33,-20
 UNION ALL SELECT 'Espace des baobabs','Botanique','Point de démonstration consacré aux baobabs.','Zone botanique',25,-28
 UNION ALL SELECT 'Espace des lémuriens','Animal','Point d’observation illustratif.','Zone des lémuriens',-30,-22
 UNION ALL SELECT 'Belvédère des lémuriens','Observation','Emplacement fictif à confirmer sur le plan réel.','Zone des lémuriens',-25,-18
 UNION ALL SELECT 'Espace des oiseaux','Animal','Point de découverte des oiseaux.','Zone des oiseaux',-31,18
 UNION ALL SELECT 'Point d’observation des oiseaux','Observation','Emplacement illustratif.','Zone des oiseaux',-26,22
 UNION ALL SELECT 'Espace des reptiles','Animal','Point de découverte des reptiles.','Zone des reptiles',33,10
 UNION ALL SELECT 'Panneau pédagogique','Éducation','Point de démonstration pour tester les fiches informatives.','Zone des reptiles',28,14
 UNION ALL SELECT 'Aire de repos','Service','Emplacement de démonstration à confirmer.','Zone du lac',-5,-18
 UNION ALL SELECT 'Carrefour des sentiers','Orientation','Point de repère fictif pour tester la carte.','Zone d''entrée',0,25
) v
JOIN zones z ON z.park_id=p.id AND z.name=v.zone_name
WHERE p.slug='tsimbazaza'
AND NOT EXISTS (SELECT 1 FROM points_of_interest poi WHERE poi.park_id=p.id AND poi.name=v.name);

-- ------------------------------------------------------------
-- 6. MEDIAS ET ANECDOTES POUR LES FICHES ANIMALES
-- ------------------------------------------------------------
INSERT INTO animal_media (animal_id, media_type, file_url, title, description, is_primary)
SELECT a.id, 'image',
       CONCAT('https://placehold.co/800x600?text=', REPLACE(a.name, ' ', '+')),
       CONCAT('Illustration - ', a.name),
       'Image fictive de remplacement pour les tests ; à remplacer par une photographie autorisée.',
       1
FROM animals a
WHERE a.scientific_name IN
 ('Lemur catta','Indri indri','Propithecus verreauxi','Daubentonia madagascariensis',
  'Cryptoprocta ferox','Varecia rubra','Varecia variegata','Eulemur fulvus',
  'Microcebus murinus','Tenrec ecaudatus','Furcifer pardalis','Furcifer lateralis',
  'Astrochelys radiata','Acrantophis madagascariensis','Anas melleri','Aythya innotata')
AND NOT EXISTS (SELECT 1 FROM animal_media am WHERE am.animal_id=a.id AND am.title=CONCAT('Illustration - ',a.name));

INSERT INTO animal_anecdotes (animal_id, title, content)
SELECT a.id, v.title, v.content
FROM (
 SELECT 'Lemur catta' scientific_name,'Une queue reconnaissable' title,
 'Sa longue queue annelée facilite sa reconnaissance. Anecdote de démonstration à compléter avec une source pédagogique.' content
 UNION ALL SELECT 'Indri indri','Un chant puissant',
 'L’indri émet des vocalisations qui peuvent être entendues à grande distance dans la forêt.'
 UNION ALL SELECT 'Daubentonia madagascariensis','Un doigt spécialisé',
 'Son doigt fin lui permet de sonder le bois et de récupérer certaines larves.'
 UNION ALL SELECT 'Cryptoprocta ferox','Un prédateur agile',
 'Le fossa se déplace avec agilité au sol et dans les arbres.'
 UNION ALL SELECT 'Varecia rubra','Un rôle dans la forêt',
 'En consommant des fruits, les varis peuvent contribuer à disperser les graines.'
 UNION ALL SELECT 'Microcebus murinus','Un petit primate nocturne',
 'Le microcèbe est surtout actif la nuit et possède de grands yeux adaptés à la faible lumière.'
 UNION ALL SELECT 'Furcifer pardalis','Une langue rapide',
 'Le caméléon capture ses proies grâce à une langue projetée rapidement.'
 UNION ALL SELECT 'Astrochelys radiata','Une carapace étoilée',
 'Les motifs rayonnants de sa carapace sont à l’origine de son nom commun.'
) v
JOIN animals a ON a.scientific_name=v.scientific_name
WHERE NOT EXISTS (
 SELECT 1 FROM animal_anecdotes aa WHERE aa.animal_id=a.id AND aa.title=v.title
);

COMMIT;

-- Fin des données de démonstration.
-- Les positions map_x/map_z sont illustratives : elles doivent être
-- ajustées avec l'équipe chargée de la carte 3D.
