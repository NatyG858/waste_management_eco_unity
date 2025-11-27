<?php 
session_start();
ob_start(); 
include '../includes/db_connect.php';
include '../includes/config.php';

// Check if user is logged in
if (!isset($_SESSION['sid'])) {
    header('Location: ../templates/login_page.html');
    exit();
}

// Check if form was submitted with POST method
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../templates/events_page.html');
    exit();
}

// Get and validate form data
$event_name = isset($_POST['event_name']) ? trim($_POST['event_name']) : '';
$event_address = isset($_POST['event_address']) ? trim($_POST['event_address']) : '';
$event_date = isset($_POST['event_date']) ? $_POST['event_date'] : '';
$points = isset($_POST['points']) ? (int)$_POST['points'] : 0;
$username = $_SESSION['sid']; // Use session username
$email = isset($_POST['email']) ? trim($_POST['email']) : '';

// Enhanced validation
if (empty($event_name) || empty($event_address) || empty($event_date) || empty($email)) {
    die('<div style="text-align: center; margin-top: 50px;"><h2 style="color: red;">Error</h2><p>Please fill all required fields</p><a href="../templates/events_page.html">Back to Events</a></div>');
}

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    die('<div style="text-align: center; margin-top: 50px;"><h2 style="color: red;">Error</h2><p>Please enter a valid email address</p><a href="../templates/events_page.html">Back to Events</a></div>');
}

// Check if user already has any registration (due to unique username constraint)
$check_user_sql = "SELECT event_id, event_name, event_date FROM registered_event WHERE username = ?";
$check_user_stmt = $conn->prepare($check_user_sql);

if (!$check_user_stmt) {
    die('<div style="text-align: center; margin-top: 50px;"><h2 style="color: red;">Database Error</h2><p>Failed to prepare statement: ' . $conn->error . '</p><a href="../templates/events_page.html">Back to Events</a></div>');
}

$check_user_stmt->bind_param("s", $username);
$check_user_stmt->execute();
$user_result = $check_user_stmt->get_result();

if ($user_result->num_rows > 0) {
    // User already has a registration - check if it's for the same event
    $existing_reg = $user_result->fetch_assoc();
    
    if ($existing_reg['event_name'] == $event_name && $existing_reg['event_date'] == $event_date) {
        die('<div style="text-align: center; margin-top: 50px;"><h2 style="color: orange;">Already Registered</h2><p>You are already registered for this specific event!</p><a href="../templates/events_page.html">Back to Events</a></div>');
    } else {
        // User wants to register for a different event - update existing registration
        $update_sql = "UPDATE registered_event SET event_name = ?, event_address = ?, event_date = ?, points = ?, email = ? WHERE username = ?";
        $update_stmt = $conn->prepare($update_sql);
        
        if (!$update_stmt) {
            die('<div style="text-align: center; margin-top: 50px;"><h2 style="color: red;">Database Error</h2><p>Failed to prepare update statement: ' . $conn->error . '</p><a href="../templates/events_page.html">Back to Events</a></div>');
        }
        
        $update_stmt->bind_param("sssiss", $event_name, $event_address, $event_date, $points, $email, $username);
        
        if ($update_stmt->execute()) {
            $registration_success = true;
            $action_message = "updated your registration to";
        } else {
            die('<div style="text-align: center; margin-top: 50px;"><h2 style="color: red;">Update Failed</h2><p>Error: ' . htmlspecialchars($update_stmt->error) . '</p><a href="../templates/events_page.html">Back to Events</a></div>');
        }
        $update_stmt->close();
    }
} else {
    // No existing registration - insert new one
    $insert_sql = "INSERT INTO registered_event (event_name, event_address, event_date, points, username, email) VALUES (?, ?, ?, ?, ?, ?)";
    $insert_stmt = $conn->prepare($insert_sql);

    if (!$insert_stmt) {
        die('<div style="text-align: center; margin-top: 50px;"><h2 style="color: red;">Database Error</h2><p>Failed to prepare insert statement: ' . $conn->error . '</p><a href="../templates/events_page.html">Back to Events</a></div>');
    }

    $insert_stmt->bind_param("sssiss", $event_name, $event_address, $event_date, $points, $username, $email);

    if ($insert_stmt->execute()) {
        $registration_success = true;
        $action_message = "registered for";
        $is_first_event = true; // Flag to check for first event achievement
    } else {
        die('<div style="text-align: center; margin-top: 50px;"><h2 style="color: red;">Registration Failed</h2><p>Error: ' . htmlspecialchars($insert_stmt->error) . '</p><a href="../templates/events_page.html">Back to Events</a></div>');
    }
    $insert_stmt->close();
}

$check_user_stmt->close();

if (isset($registration_success) && $registration_success) {
    // Get user ID for achievement checking
    $user_id = null;
    if (isset($_SESSION['user_id'])) {
        $user_id = $_SESSION['user_id'];
    } else {
        // Try to find user by username
        $find_user = "SELECT id FROM ussers WHERE username = ?";
        $find_stmt = $conn->prepare($find_user);
        if ($find_stmt) {
            $find_stmt->bind_param("s", $username);
            $find_stmt->execute();
            $user_result = $find_stmt->get_result();
            if ($user_row = $user_result->fetch_assoc()) {
                $user_id = $user_row['id'];
            }
            $find_stmt->close();
        }
    }
    
    // Award points to user if event has points
    $points_awarded = false;
    if ($points > 0 && $user_id) {
        $update_points = "UPDATE ussers SET points = points + ? WHERE id = ?";
        $points_stmt = $conn->prepare($update_points);
        
        if ($points_stmt) {
            $points_stmt->bind_param("ii", $points, $user_id);
            if ($points_stmt->execute()) {
                $points_awarded = true;
            }
            $points_stmt->close();
        }
    }
    
    // Check for first event achievement
    $first_event_achievement_awarded = false;
    if ($user_id && isset($is_first_event) && $is_first_event) {
        try {
            $userManager = new UserManager();
            $first_event_achievement_awarded = $userManager->checkFirstEventAchievement($user_id);
            
            // Also check other achievements if points were awarded
            if ($points_awarded) {
                $userManager->addPoints($user_id, 0); // This will trigger achievement checks without adding extra points
            }
        } catch (Exception $e) {
            error_log("Error checking achievements: " . $e->getMessage());
        }
    }
    
    echo "<div style='text-align: center; margin-top: 50px; padding: 20px; font-family: Arial, sans-serif;'>";
    echo "<h2 style='color: green;'>Event Registration Successful!</h2>";
    echo "<h4>You have successfully " . $action_message . ": <strong>" . htmlspecialchars($event_name) . "</strong></h4>";
    echo "<h4><strong>Event Date:</strong> " . htmlspecialchars($event_date) . "</h4>";
    echo "<h4><strong>Location:</strong> " . htmlspecialchars($event_address) . "</h4>";
    
    if ($points > 0 && $points_awarded) {
        echo "<h5 style='color: green;'>You earned <strong>" . $points . " points</strong> for registering!</h5>";
    } else if ($points > 0) {
        echo "<h5 style='color: orange;'>Registration successful, but points could not be awarded. Please contact support.</h5>";
    }
    
    if (isset($first_event_achievement_awarded) && $first_event_achievement_awarded) {
        echo "<div style='background: linear-gradient(45deg, #bdf8ccff, #c9ebd7ff); position: relative; padding: 15px; margin-left: 200px; margin-right: 200px; border-radius: 10px; border: 2px solid #076974ff;'>";
        echo "<h3 style='color: #0b5c72ff; margin: 0;'>Achievement Unlocked!</h3>";
        echo "<p style='color: #2d76b2ff; margin: 5px 0; font-weight: bold;'>Event Beginner - You registered for your first event!</p>";
        echo "</div>";
    }
    
    echo "<br><div style='margin-top: 20px;'>";
    echo "<a href='../templates/events_page.html' style='background: #29937eff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 5px;'>Back to Events</a> ";
    echo "<a href='../templates/rewards_page.html' style='background: #0e5e74ff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 5px;'>View Rewards</a>";
    echo "</div></div>";
}

$conn->close();
?>

