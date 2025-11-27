<?php
require_once '../includes/config.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

try {
    $userId = isset($_GET['user_id']) ? (int)$_GET['user_id'] : 1;
    
    if ($userId <= 0) {
        Response::json(['error' => 'Invalid user ID']);
        exit;
    }
    
    $userManager = new UserManager();
    $achievements = $userManager->getUserAchievements($userId);
    
    if ($achievements !== false) {
        Response::json($achievements);
    } else {
        Response::json(['error' => 'Failed to fetch achievements']);
    }
    
} catch (Exception $e) {
    Response::json(['error' => $e->getMessage()]);
}
?>