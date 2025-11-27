<?php 
session_start();
include '../includes/db_connect.php';

// Check if user is logged in (optional for feedback)
$username = isset($_SESSION['sid']) ? $_SESSION['sid'] : (isset($_POST['username']) ? $_POST['username'] : 'Anonymous');

// Get form data
$email = trim($_POST['email']);
$rating = (int)$_POST['rating'];
$experience = trim($_POST['experience']);
$ideas = isset($_POST['ideas']) ? trim($_POST['ideas']) : '';

// Validation 
if (empty($email) || $rating < 1 || $rating > 5 || empty($experience)) {
    die('Please fill all required fields with valid data');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    die('Invalid email format');
}

// Insert feedback
$sql = "INSERT INTO feedback (username, email, rating, experience, ideas) VALUES (?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssiss", $username, $email, $rating, $experience, $ideas);

if ($stmt->execute()) {
    // Award 5 points for leaving feedback if user is logged in
    if (isset($_SESSION['user_id'])) {
        $update_points = "UPDATE ussers SET points = points + 5 WHERE id = ?";
        $points_stmt = $conn->prepare($update_points);
        $points_stmt->bind_param("i", $_SESSION['user_id']);
        $points_stmt->execute();
        $points_message = "<p><strong>You earned 5 points for leaving feedback!</strong></p>";
    } else {
        $points_message = "";
    }
    
    echo "<div style='text-align: center; margin-top: 50px; font-family: Arial, sans-serif;'>";
    echo "<h2 style='color: #27ae60;'>Thank you for your feedback!</h2>";
    echo "<p>Your feedback has been submitted successfully.</p>";
    echo $points_message;
    echo "<p><a href='../templates/feedback_page.html' style='background: #29937eff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 5px;'>Leave Another Feedback</a> ";
    echo "<a href='../templates/rewards_page.html' style='background: #0e5e74ff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 5px;'>View Rewards</a> ";
    echo "</div>";
} else {
    echo "<div style='text-align: center; margin-top: 50px;'>";
    echo "<h2 style='color: #e74c3c;'>Error!</h2>";
    echo "<p>There was an error submitting your feedback. Please try again.</p>";
    echo "<a href='../templates/feedback_page.html'>Go Back</a>";
    echo "</div>";
}

$conn->close();
?>


