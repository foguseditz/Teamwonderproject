<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");

// ข้อมูลการเชื่อมต่อ MySQL
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "ballistic_store";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

// Query รวมข้อมูล helmets + brands + categories + image_url
$sql = "
  SELECT 
    h.helmet_id, h.name, h.description, h.price, h.brand_id, b.brand_name, 
    h.category_id, c.category_name, h.stock, h.image_url
  FROM helmets h
  LEFT JOIN helmet_brands b ON h.brand_id = b.brand_id
  LEFT JOIN helmet_categories c ON h.category_id = c.category_id
";

$result = $conn->query($sql);

$data = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
} else {
    echo json_encode(["error" => $conn->error]);
    exit;
}

echo json_encode($data);

$conn->close();
?>
