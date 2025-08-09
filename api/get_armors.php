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

// Query รวมข้อมูล armors + brands + categories
$sql = "
  SELECT 
    a.armor_id, a.name, a.description, a.price, a.brand_id, b.brand_name, 
    a.category_id, c.category_name, a.stock, a.image_url
  FROM armors a
  LEFT JOIN armor_brands b ON a.brand_id = b.brand_id
  LEFT JOIN armor_categories c ON a.category_id = c.category_id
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
