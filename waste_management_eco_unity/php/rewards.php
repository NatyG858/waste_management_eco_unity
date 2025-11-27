<?php
require_once '../includes/config.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

try {
    $userManager = new UserManager();
    
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $rewards = $userManager->getRewards();
        if ($rewards) {
            Response::json($rewards);
        } else {
            Response::json(['error' => 'No rewards found']);
        }
    } 
    elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input) {
            Response::json(['success' => false, 'message' => 'Invalid JSON input']);
            exit;
        }
        
        $action = $input['action'] ?? '';
        
        if ($action === 'redeem') {
            $userId = isset($input['user_id']) ? (int)$input['user_id'] : 1;
            $rewardId = isset($input['reward_id']) ? (int)$input['reward_id'] : 0;
            
            if ($userId <= 0 || $rewardId <= 0) {
                Response::json(['success' => false, 'message' => 'Invalid user ID or reward ID']);
                exit;
            }
            
            if ($userManager->redeemReward($userId, $rewardId)) {
                Response::json(['success' => true, 'message' => 'Reward redeemed successfully']);
            } else {
                Response::json(['success' => false, 'message' => 'Not enough points or reward not found']);
            }
        } else {
            Response::json(['success' => false, 'message' => 'Unknown action']);
        }
    }
    
} catch (Exception $e) {
    Response::json(['error' => $e->getMessage()]);
}
?>