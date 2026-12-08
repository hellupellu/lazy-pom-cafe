// esimerkki kirjautumiset
--  admin@lazypom.fi   / admin123      (role admin)
--   maija@example.com  / password123   (customer)
--   matti@example.com  / password123   (customer)

SET NAMES utf8mb4;

INSERT INTO Users (phone_number, name, email, password, role) VALUES
(NULL, 'Admin', 'admin@lazypom.fi', '$2b$10$oR18v5mlS60IwV4jZs78cOxrcj2KgugfmwtaAGSskdkz251fdsRnq', 'admin'),
('0401234567', 'Maija Meikäläinen', 'maija@example.com', '$2b$10$egdn4qSs9LPHrI5bfYzI6eOaSyrFP9EDyaqoZEU5cwexyTWdU3.CG', 'customer'),
('0507654321', 'Matti Virtanen', 'matti@example.com', '$2b$10$egdn4qSs9LPHrI5bfYzI6eOaSyrFP9EDyaqoZEU5cwexyTWdU3.CG', 'customer');

-- EU:n säätämät allergeenit, jotka pitää mainita
INSERT INTO Allergens (name) VALUES
('Gluten'), ('Crustaceans'), ('Eggs'), ('Fish'), ('Peanuts'), ('Soy'), ('Milk'),
('Nuts'), ('Celery'), ('Mustard'), ('Sesame'), ('Sulphites'), ('Lupin'), ('Molluscs');

INSERT INTO Products (name, description, price, menu_type, category, dietary_info, image_url) VALUES
('Foccacia bread w jamon serrano', 'Daily food', 5.90, 'daily', 'food', NULL, '/food.jpg'),
('Flat white', 'Daily drink', 3.90, 'daily', 'drink', 'Lactose-free milk available', '/drink.jpg'),
('Chicken jerky', 'Daily dog treat', 1.50, 'daily', 'dog_treat', 'Grain-free', '/dogtreat.jpg'),
('Lentil soup', 'Warm soup with fresh bread', 6.50, 'regular', 'food', 'Vegan', '/food.jpg'),
('Chicken pasta', 'Creamy chicken pasta', 7.90, 'regular', 'food', NULL, '/food.jpg'),
('Oat latte', 'Espresso with oat milk', 4.20, 'regular', 'drink', 'Vegan, Milk-free', '/drink.jpg'),
('Pumpkin biscuit', 'Baked in-house for dogs', 1.80, 'regular', 'dog_treat', NULL, '/dogtreat.jpg'),
('Pumpkin cheesecake', 'Weekly special', 4.50, 'weekly_special', 'food', NULL, '/food.jpg'),
('Cinnamon bun', 'Weekly special', 3.20, 'weekly_special', 'food', 'Milk-free', '/food.jpg'),
('Puppuccino', 'Weekly special for dogs', 1.20, 'weekly_special', 'dog_treat', NULL, '/dogtreat.jpg');

INSERT INTO ProductAllergens (product_id, allergen_id)
SELECT p.product_id, a.allergen_id
FROM (
  SELECT 'Foccacia bread w jamon serrano' AS product, 'Gluten' AS allergen
  UNION ALL SELECT 'Flat white', 'Milk'
  UNION ALL SELECT 'Lentil soup', 'Celery'
  UNION ALL SELECT 'Chicken pasta', 'Gluten'
  UNION ALL SELECT 'Chicken pasta', 'Milk'
  UNION ALL SELECT 'Chicken pasta', 'Eggs'
  UNION ALL SELECT 'Oat latte', 'Gluten'
  UNION ALL SELECT 'Pumpkin biscuit', 'Gluten'
  UNION ALL SELECT 'Pumpkin biscuit', 'Eggs'
  UNION ALL SELECT 'Pumpkin cheesecake', 'Gluten'
  UNION ALL SELECT 'Pumpkin cheesecake', 'Milk'
  UNION ALL SELECT 'Pumpkin cheesecake', 'Eggs'
  UNION ALL SELECT 'Cinnamon bun', 'Gluten'
  UNION ALL SELECT 'Cinnamon bun', 'Eggs'
  UNION ALL SELECT 'Puppuccino', 'Milk'
) AS pairs
JOIN Products p ON p.name = pairs.product
JOIN Allergens a ON a.name = pairs.allergen;


INSERT INTO Orders (pickup_phone, total_price, order_time, pickup_time, status, pickup_name, user_id) VALUES
('0401234567', 7.40, NOW() - INTERVAL 5 MINUTE, NOW() + INTERVAL 25 MINUTE, 'new', 'Maija Meikäläinen', 2),
('0507654321', 15.80, NOW() - INTERVAL 12 MINUTE, NOW() + INTERVAL 30 MINUTE, 'new', 'Matti Virtanen', 3),
('0401234567', 5.40, NOW() - INTERVAL 40 MINUTE, NOW() + INTERVAL 5 MINUTE, 'ready', 'Maija Meikäläinen', 2),
('0449998888', 6.50, NOW() - INTERVAL 55 MINUTE, NOW() - INTERVAL 10 MINUTE, 'ready', 'Guest customer', NULL),
('0507654321', 11.80, NOW() - INTERVAL 3 HOUR, NOW() - INTERVAL 2 HOUR, 'collected', 'Matti Virtanen', 3);

INSERT INTO OrderItems (quantity, price_at_order, order_id, product_id) VALUES
(1, 4.20, 1, 6),
(1, 3.20, 1, 9),
(2, 7.90, 2, 5),
(1, 3.90, 3, 2),
(1, 1.50, 3, 3),
(1, 6.50, 4, 4),
(2, 5.90, 5, 1);

-- Gallerian oletuskuvat
INSERT INTO GalleryImages (image_id, image_url) VALUES
(1, '/dog1.jpg'),
(2, '/dog2.jpg'),
(3, '/dog3.jpg'),
(4, '/dog4.jpg');
