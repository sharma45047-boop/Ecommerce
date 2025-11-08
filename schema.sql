-- Create database
CREATE DATABASE IF NOT EXISTS tybca_db
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE tybca_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(191) NOT NULL,
  email VARCHAR(191) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user','admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY users_email_unique (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(191) NOT NULL,
  description TEXT NULL,
  price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  image_url VARCHAR(255) NULL,
  category VARCHAR(100) NULL DEFAULT 'general',
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_products_category (category),
  KEY idx_products_price (price)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Optional: seed sample products
INSERT INTO products (name, description, price, image_url, category) VALUES
('Classic Tee', 'Comfortable cotton t-shirt', 499.00, '', 'clothing'),
('Sports Shoes', 'Lightweight running shoes', 2499.00, '', 'footwear'),
('Smart Watch', 'Fitness tracking smartwatch', 3999.00, '', 'electronics'),
('Backpack', 'Spacious everyday backpack', 1299.00, '', 'accessories'),
('Sunglasses', 'UV protection stylish shades', 799.00, '', 'accessories');
