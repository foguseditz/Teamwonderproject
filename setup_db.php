<?php
// ข้อมูลการเชื่อมต่อ (ปรับตาม XAMPP ของคุณ)
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "ballistic_store";  // ให้ตรงกับ CREATE DATABASE



// เชื่อมต่อ MySQL (ยังไม่ระบุ DB)
$conn = new mysqli($servername, $username, $password);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}


// สร้างฐานข้อมูลถ้ายังไม่มี
$sqlCreateDB = "CREATE DATABASE IF NOT EXISTS $dbname CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci";
if (!$conn->query($sqlCreateDB)) {
    die("Error creating database: " . $conn->error);
}
echo "Database created or exists.<br>";

// ปิด connection เดิม
$conn->close();

// เชื่อมต่อใหม่โดยระบุฐานข้อมูล
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection with DB failed: " . $conn->connect_error);
}

// สร้างตาราง
$sqlCreateTables = "
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    role VARCHAR(20) DEFAULT 'user'
);

CREATE TABLE IF NOT EXISTS armor_brands (
    brand_id INT AUTO_INCREMENT PRIMARY KEY,
    brand_name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS armor_categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS armors (
    armor_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    brand_id INT,
    category_id INT,
    stock INT DEFAULT 0,
    image_url TEXT,
    FOREIGN KEY (brand_id) REFERENCES armor_brands(brand_id),
    FOREIGN KEY (category_id) REFERENCES armor_categories(category_id)
);

CREATE TABLE IF NOT EXISTS helmet_brands (
    brand_id INT AUTO_INCREMENT PRIMARY KEY,
    brand_name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS helmet_categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS helmets (
    helmet_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    brand_id INT,
    category_id INT,
    stock INT DEFAULT 0,
    image_url TEXT,
    FOREIGN KEY (brand_id) REFERENCES helmet_brands(brand_id),
    FOREIGN KEY (category_id) REFERENCES helmet_categories(category_id)
);

CREATE TABLE IF NOT EXISTS orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10,2) NOT NULL,
    status ENUM('pending','paid','shipped','completed','cancelled') DEFAULT 'pending',
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE IF NOT EXISTS order_items (
    order_item_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_type ENUM('armor','helmet') NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id)
);
";

if ($conn->multi_query($sqlCreateTables)) {
    do {
        // รัน query ทุกคำสั่ง
        if ($result = $conn->store_result()) {
            $result->free();
        }
    } while ($conn->next_result());
    echo "Tables created successfully.<br>";
} else {
    echo "Error creating tables: " . $conn->error;
}

$conn->close();
?>
