<?php
// MariaDB Database Configuration
$servername = "localhost";
$username = "root"; // default XAMPP MariaDB username
$password = ""; // default XAMPP MariaDB password
$dbname = "eco_unity_intelligent";

// Create connection with improved error handling
try {
    $conn = new mysqli($servername, $username, $password, $dbname);
    
    // Set charset for MariaDB
    if (!$conn->set_charset("utf8mb4")) {
        throw new Exception("Error setting charset: " . $conn->error);
    }
    
    // Check connection
    if ($conn->connect_error) {
        throw new Exception("Connection failed: " . $conn->connect_error);
    }
    
    // Set MariaDB specific settings with error checking
    if (!$conn->query("SET SESSION sql_mode = 'TRADITIONAL'")) {
        error_log("Warning: Could not set SQL mode: " . $conn->error);
    }
    
    if (!$conn->query("SET SESSION time_zone = '+00:00'")) {
        error_log("Warning: Could not set timezone: " . $conn->error);
    }
    
} catch (Exception $e) {
    error_log("MariaDB connection failed: " . $e->getMessage());
    
    // Return different error messages based on context
    if (defined('DOING_AJAX') || isset($_POST) && !empty($_POST)) {
        die(json_encode(['success' => false, 'error' => 'Database connection failed']));
    } else {
        die('<div style="text-align: center; margin-top: 50px;"><h2 style="color: red;">Database Connection Error</h2><p>Unable to connect to the database. Please try again later.</p></div>');
    }
}
?>