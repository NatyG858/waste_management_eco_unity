<?php
require_once '../includes/config.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

try {
    $userManager = new UserManager();
    $leaderboard = $userManager->getLeaderboard();
    
    if ($leaderboard !== false) {
        Response::json($leaderboard);
    } else {
        Response::json(['error' => 'Failed to fetch leaderboard']);
    }
    
} catch (Exception $e) {
    Response::json(['error' => $e->getMessage()]);
}
?>