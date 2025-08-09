<?php
$servername = "localhost";
$username = "root";
$password = "";

// เชื่อมต่อ MySQL
$conn = new mysqli($servername, $username, $password);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// ดึงชื่อฐานข้อมูลทั้งหมด
$result = $conn->query("SHOW DATABASES");
if (!$result) {
    die("Failed to list databases: " . $conn->error);
}

$systemDBs = ['mysql', 'information_schema', 'performance_schema', 'sys'];
$dropErrors = [];

while ($row = $result->fetch_assoc()) {
    $db = $row['Database'];
    if (!in_array($db, $systemDBs)) {
        $dropSQL = "DROP DATABASE `$db`";
        if ($conn->query($dropSQL) === TRUE) {
            echo "Dropped database: $db<br>";
        } else {
            $dropErrors[] = "Error dropping $db: " . $conn->error;
        }
    }
}

if (!empty($dropErrors)) {
    echo "Some errors occurred:<br>";
    foreach ($dropErrors as $err) {
        echo $err . "<br>";
    }
} else {
    echo "All user databases dropped successfully.";
}

$conn->close();
?>
