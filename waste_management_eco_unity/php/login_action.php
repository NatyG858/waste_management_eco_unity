<?php 
session_start();
ob_start(); 
include '../includes/db_connect.php';

$username = $_REQUEST['username'];
$password = $_REQUEST['password']; 
$email = $_REQUEST['email'];

$sql = "SELECT user_type FROM registration WHERE username = ? AND password = ? AND email = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $username, $password, $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    
    // Store session data
    $_SESSION["sid"] = $username;
    $_SESSION["user_type"] = $row["user_type"];
    
    // Check if user exists in ussers table, if not create them
    $checkUser = "SELECT id FROM ussers WHERE username = ?";
    $checkStmt = $conn->prepare($checkUser);
    $checkStmt->bind_param("s", $username);
    $checkStmt->execute();
    $userResult = $checkStmt->get_result();
    
    if ($userResult->num_rows == 0) {
        // Create user in ussers table with 0 points
        $insertUser = "INSERT INTO ussers (username, points) VALUES (?, 0)";
        $insertStmt = $conn->prepare($insertUser);
        $insertStmt->bind_param("s", $username);
        $insertStmt->execute();
        $userId = $conn->insert_id;
    } else {
        $userRow = $userResult->fetch_assoc();
        $userId = $userRow['id'];
    }
    
    // Store user ID in session
    $_SESSION["user_id"] = $userId;
    
    // Redirect based on user type
    if($row["user_type"] === "user") {
        header('location:../templates/home_page.html');
    }
    if($row["user_type"] === "admin") {
        header('location:../templates/home_page.html');
    }
} else {
    echo "Incorrect username or password";
}

$conn->close();
?>
