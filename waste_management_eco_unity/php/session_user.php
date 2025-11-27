<?php
session_start();
require_once '../includes/config.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

try {
    $userManager = new UserManager();
    
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        // Check if user is logged in
        if (!isset($_SESSION['user_id']) || !isset($_SESSION['sid'])) {
            Response::json(['error' => 'User not logged in', 'logged_in' => false]);
            exit;
        }
        
        $userId = $_SESSION['user_id'];
        $user = $userManager->getUser($userId);
        
        if ($user) {
            $user['logged_in'] = true;
            $user['session_username'] = $_SESSION['sid'];
            Response::json($user);
        } else {
            Response::json(['error' => 'User not found in database', 'logged_in' => false]);
        }
    } 
    elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        // Check if user is logged in
        if (!isset($_SESSION['user_id'])) {
            Response::json(['success' => false, 'message' => 'User not logged in']);
            exit;
        }
        
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input) {
            Response::json(['success' => false, 'message' => 'Invalid JSON input']);
            exit;
        }
        
        $action = $input['action'] ?? '';
        
        if ($action === 'earn_points') {
            $userId = $_SESSION['user_id'];
            $points = isset($input['points']) ? (int)$input['points'] : 0;
            
            if ($points > 0 && $points <= 1000) {
                $user = $userManager->addPoints($userId, $points);
                if ($user) {
                    Response::json(['success' => true, 'user' => $user, 'message' => 'Points added successfully']);
                } else {
                    Response::json(['success' => false, 'message' => 'Failed to add points']);
                }
            } else {
                Response::json(['success' => false, 'message' => 'Invalid points amount (1-1000 allowed)']);
            }
        } elseif ($action === 'logout') {
            // Destroy session
            session_destroy();
            Response::json(['success' => true, 'message' => 'Logged out successfully']);
        } else {
            Response::json(['success' => false, 'message' => 'Unknown action']);
        }
    }
    
} catch (Exception $e) {
    Response::json(['error' => $e->getMessage()]);
}
?>