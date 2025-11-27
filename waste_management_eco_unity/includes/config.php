<?php
// Database Configuration for Eco Unity Intelligent Prototype
class Database {
    private static $connection = null;
    
    public static function connect() {
        if (self::$connection === null) {
            try {
                self::$connection = new PDO(
                    'mysql:host=localhost;dbname=eco_unity_intelligent;charset=utf8mb4',
                    'root', // Change username
                    '',      // Change password
                    [
                        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                        PDO::ATTR_EMULATE_PREPARES => false,
                        PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci"
                    ]
                );
            } catch (PDOException $e) {
                error_log("Database connection failed: " . $e->getMessage());
                die(json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]));
            }
        }
        return self::$connection;
    }
}

// User Manager
class UserManager {
    private $db;
    
    public function __construct() {
        $this->db = Database::connect();
    }
    
    public function getUser($id) {
        try {
            $stmt = $this->db->prepare("SELECT * FROM ussers WHERE id = ?");
            $stmt->execute([$id]);
            return $stmt->fetch(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            error_log("Error getting user: " . $e->getMessage());
            return false;
        }
    }

    public function addPoints($userId, $points) {
        try {
            $stmt = $this->db->prepare("UPDATE ussers SET points = points + ? WHERE id = ?");
            $stmt->execute([$points, $userId]);
            
            // Check for new achievements
            $this->checkAchievements($userId);
            
            return $this->getUser($userId);
        } catch (PDOException $e) {
            error_log("Error adding points: " . $e->getMessage());
            return false;
        }
    }    public function spendPoints($userId, $points) {
        $user = $this->getUser($userId);
        if ($user['points'] >= $points) {
            $stmt = $this->db->prepare("UPDATE ussers SET points = points - ? WHERE id = ?");
            $stmt->execute([$points, $userId]);
            return true;
        }
        return false;
    }
    
    private function checkAchievements($userId) {
        $user = $this->getUser($userId);
        $points = $user['points'];
        
        // Achievement rules
        $achievements = [
            1 => 10,   // First Points - 10 points
            4 => 100,  // Point Collector - 100 points
            5 => 500,  // Point Master - 500 points
            6 => 700,  // Big Earner - 700 points
            7 => 1000, // Century Club - 1000 points
            8 => 5000  // VIP Status - 5000 points
        ];
        
        foreach ($achievements as $achId => $required) {
            if ($points >= $required) {
                // Check if user already has this achievement
                $stmt = $this->db->prepare("SELECT id FROM user_achievements WHERE user_id = ? AND achievement_id = ?");
                $stmt->execute([$userId, $achId]);
                
                if (!$stmt->fetch()) {
                    // Grant achievement
                    $stmt = $this->db->prepare("INSERT INTO user_achievements (user_id, achievement_id) VALUES (?, ?)");
                    $stmt->execute([$userId, $achId]);
                }
            }
        }
        
        // Check event-based achievements
        $this->checkEventAchievements($userId);
    }
    
    private function checkEventAchievements($userId) {
        // Count user's registered events
        $stmt = $this->db->prepare("SELECT COUNT(*) as event_count FROM registered_event WHERE username = (SELECT username FROM ussers WHERE id = ?)");
        $stmt->execute([$userId]);
        $result = $stmt->fetch();
        $eventCount = $result['event_count'];
        
        // Event-based achievement rules
        $eventAchievements = [
            9 => 1,  // Event Beginner - 1 event
            2 => 3,  // Community Helper - 3 events  
            3 => 5   // Eco Warrior - 5 events
        ];
        
        foreach ($eventAchievements as $achId => $required) {
            if ($eventCount >= $required) {
                // Check if user already has this achievement
                $stmt = $this->db->prepare("SELECT id FROM user_achievements WHERE user_id = ? AND achievement_id = ?");
                $stmt->execute([$userId, $achId]);
                
                if (!$stmt->fetch()) {
                    // Grant achievement
                    $stmt = $this->db->prepare("INSERT INTO user_achievements (user_id, achievement_id) VALUES (?, ?)");
                    $stmt->execute([$userId, $achId]);
                }
            }
        }
    }
    
    public function checkFirstEventAchievement($userId) {
        // Check if this is the user's first event registration
        $stmt = $this->db->prepare("SELECT COUNT(*) as event_count FROM registered_event WHERE username = (SELECT username FROM ussers WHERE id = ?)");
        $stmt->execute([$userId]);
        $result = $stmt->fetch();
        
        if ($result['event_count'] == 1) {
            // Check if user already has the first event achievement
            $stmt = $this->db->prepare("SELECT id FROM user_achievements WHERE user_id = ? AND achievement_id = 9");
            $stmt->execute([$userId]);
            
            if (!$stmt->fetch()) {
                // Grant first event achievement
                $stmt = $this->db->prepare("INSERT INTO user_achievements (user_id, achievement_id) VALUES (?, ?)");
                $stmt->execute([$userId, 9]);
                return true; // Achievement awarded
            }
        }
        return false; // No achievement awarded
    }
    
    public function getLeaderboard() {
        $stmt = $this->db->prepare("SELECT * FROM ussers ORDER BY points DESC LIMIT 10");
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    public function getUserAchievements($userId) {
        $stmt = $this->db->prepare("
            SELECT a.*, 
                   CASE WHEN ua.achievement_id IS NOT NULL THEN 1 ELSE 0 END as earned
            FROM achievements a
            LEFT JOIN user_achievements ua ON a.achievement_id = ua.achievement_id AND ua.user_id = ?
            ORDER BY a.achievement_id
        ");
        $stmt->execute([$userId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    public function getRewards() {
        $stmt = $this->db->prepare("SELECT * FROM rewards ORDER BY cost");
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    public function redeemReward($userId, $rewardId) {
        $stmt = $this->db->prepare("SELECT cost FROM rewards WHERE id = ?");
        $stmt->execute([$rewardId]);
        $reward = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($reward && $this->spendPoints($userId, $reward['cost'])) {
            $stmt = $this->db->prepare("INSERT INTO user_rewards (user_id, reward_id) VALUES (?, ?)");
            $stmt->execute([$userId, $rewardId]);
            return true;
        }
        return false;
    }
}

//API Response
class Response {
    public static function json($data) {
        header('Content-Type: application/json');
        echo json_encode($data);
        exit;
    }
}
?>