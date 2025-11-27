<?php 
session_start();
ob_start();
include '../includes/db_connect.php';

//Input validation
if (!isset($_POST['username']) || !isset($_POST['email']) || !isset($_POST['password'])) {
    die('Missing required fields');
}

$username = trim($_POST['username']);
$email = trim($_POST['email']);
$password = trim($_POST['password']);
$user_type = isset($_POST['user_type']) ? $_POST['user_type'] : 'user';

//Validation
if (empty($username) || empty($email) || empty($password)) {
    die('Please fill all fields');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    die('Invalid email format');
}

// Check if username or email already exists
$check_sql = "SELECT registration_id FROM registration WHERE username = ? OR email = ?";
$check_stmt = $conn->prepare($check_sql);
$check_stmt->bind_param("ss", $username, $email);
$check_stmt->execute();
$result = $check_stmt->get_result();

if ($result->num_rows > 0) {
    die('Username or email already exists');
}

// Insert new user
$sql = "INSERT INTO registration (username, email, password, user_type) VALUES (?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssss", $username, $email, $password, $user_type);

if ($stmt->execute()) {
    // Also create user in ussers table for points
    $user_sql = "INSERT INTO ussers (username, points) VALUES (?, 0)";
    $user_stmt = $conn->prepare($user_sql);
    $user_stmt->bind_param("s", $username);
    $user_stmt->execute();
    
    header("Location: ../templates/login_page.html?registered=1");
    exit();
} else {
    echo "Registration failed. Please try again.";
}

$conn->close();
?>