SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS GalleryImages;
DROP TABLE IF EXISTS Feedbacks;
DROP TABLE IF EXISTS OrderItems;
DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS ProductAllergens;
DROP TABLE IF EXISTS Allergens;
DROP TABLE IF EXISTS Products;
DROP TABLE IF EXISTS Users;
SET FOREIGN_KEY_CHECKS = 1;


CREATE TABLE Users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  phone_number VARCHAR(20) NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL COMMENT 'bcrypt hash, never plain text',
  role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE Products (
  product_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT NULL,
  price DECIMAL(6,2) NOT NULL,
  original_price DECIMAL(6,2) NULL,
  menu_type VARCHAR(30) NOT NULL COMMENT 'regular, daily or weekly_special',
  category VARCHAR(30) NOT NULL COMMENT 'food, drink or dog_treat',
  dietary_info VARCHAR(255) NULL COMMENT 'e.g. Vegan, Gluten-free',
  image_url VARCHAR(255) NULL,
  is_visible TINYINT(1) NOT NULL DEFAULT 1,
  CONSTRAINT chk_products_price CHECK (price >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE Allergens (
  allergen_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE ProductAllergens (
  product_id INT NOT NULL,
  allergen_id INT NOT NULL,
  PRIMARY KEY (product_id, allergen_id),
  FOREIGN KEY (product_id) REFERENCES Products(product_id) ON DELETE CASCADE,
  FOREIGN KEY (allergen_id) REFERENCES Allergens(allergen_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE Orders (
  order_id INT AUTO_INCREMENT PRIMARY KEY,
  pickup_phone VARCHAR(20) NOT NULL,
  total_price DECIMAL(8,2) NOT NULL,
  order_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  pickup_time DATETIME NOT NULL,
  status ENUM('new', 'ready', 'collected', 'cancelled') NOT NULL DEFAULT 'new',
  pickup_name VARCHAR(100) NOT NULL,
  user_id INT NULL,
  FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE SET NULL,
  CONSTRAINT chk_orders_total CHECK (total_price >= 0),
  INDEX idx_orders_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE OrderItems (
  order_item_id INT AUTO_INCREMENT PRIMARY KEY,
  quantity INT NOT NULL,
  price_at_order DECIMAL(6,2) NOT NULL,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES Orders(order_id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES Products(product_id) ON DELETE RESTRICT,
  CONSTRAINT chk_orderitems_quantity CHECK (quantity > 0),
  CONSTRAINT chk_orderitems_price CHECK (price_at_order >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE GalleryImages (
  image_id INT AUTO_INCREMENT PRIMARY KEY,
  image_url VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE Feedbacks (
  feedback_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
