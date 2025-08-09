<?php
header('Content-Type: application/json');
$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['user_id'], $data['total_amount'], $data['items'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid data']);
    exit;
}

$user_id = intval($data['user_id']);
$total_amount = floatval($data['total_amount']);
$items = $data['items'];

// เชื่อมต่อฐานข้อมูล (แก้ตาม config ของคุณ)
$conn = new mysqli('localhost', 'username', 'password', 'database');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['error' => 'DB connection failed']);
    exit;
}

$conn->begin_transaction();

try {
    // สร้าง order
    $stmt = $conn->prepare("INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, 'pending')");
    $stmt->bind_param('id', $user_id, $total_amount);
    $stmt->execute();
    $order_id = $stmt->insert_id;
    $stmt->close();

    // เพิ่ม order_items
    $stmtItem = $conn->prepare("INSERT INTO order_items (order_id, product_type, product_id, quantity, price) VALUES (?, ?, ?, ?, ?)");
    foreach ($items as $item) {
        $product_type = $conn->real_escape_string($item['product_type']);
        $product_id = intval($item['product_id']);
        $quantity = intval($item['quantity']);
        $price = floatval($item['price']);

        $stmtItem->bind_param('isiid', $order_id, $product_type, $product_id, $quantity, $price);
        $stmtItem->execute();
    }
    $stmtItem->close();

    $conn->commit();

    echo json_encode(['success' => true, 'order_id' => $order_id]);
} catch (Exception $e) {
    $conn->rollback();
    http_response_code(500);
    echo json_encode(['error' => 'Failed to create order']);
}

$conn->close();
?>
