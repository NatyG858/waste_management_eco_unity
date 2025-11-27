<?php
header('Content-Type: application/json');
include '../includes/db_connect.php';

try {
    // Get all feedback from database ordered by creation date (newest first)
    $sql = "SELECT id, username, email, rating, experience, ideas, created_at 
            FROM feedback 
            ORDER BY created_at DESC";
    
    $result = $conn->query($sql);
    
    $feedbacks = [];
    
    if ($result && $result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            // Format the date for display
            $row['formatted_date'] = date('F j, Y', strtotime($row['created_at']));
            $row['time_ago'] = timeAgo($row['created_at']);
            $feedbacks[] = $row;
        }
        
        echo json_encode([
            'success' => true,
            'data' => $feedbacks,
            'count' => count($feedbacks)
        ]);
    } else {
        echo json_encode([
            'success' => true,
            'data' => [],
            'count' => 0,
            'message' => 'No feedback found in database'
        ]);
    }
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'error' => 'Database error: ' . $e->getMessage()
    ]);
}

$conn->close();

// Function to calculate time ago
function timeAgo($datetime) {
    $time = time() - strtotime($datetime);
    
    if ($time < 60) return 'Just now';
    if ($time < 3600) return floor($time/60) . ' minutes ago';
    if ($time < 86400) return floor($time/3600) . ' hours ago';
    if ($time < 2592000) return floor($time/86400) . ' days ago';
    if ($time < 31536000) return floor($time/2592000) . ' months ago';
    return floor($time/31536000) . ' years ago';
}
?>