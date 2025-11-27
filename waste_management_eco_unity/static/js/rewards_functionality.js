let currentUserId = null; // Will be set from session
        let isLoggedIn = false;
        
        // Load initial data
        document.addEventListener('DOMContentLoaded', function() {
            checkConnection();
            initializeUser();
        });
        
        async function initializeUser() {
            try {
                const response = await fetch('../php/session_user.php');
                const data = await response.json();
                
                if (data.logged_in) {
                    currentUserId = data.id;
                    isLoggedIn = true;
                    document.getElementById('sessionWelcome').innerHTML = `<span style="color: #e5ffd5ff;">Welcome back, ${data.username || data.session_username}!</span>`;
                    loadData();
                } else {
                    // User not logged in, redirect to login
                    document.getElementById('sessionWelcome').innerHTML = '<span style="color: #e5ffd5ff;">Please log in to view rewards</span>';
                    document.getElementById('username').textContent = 'Not logged in';
                    document.getElementById('userPoints').textContent = '0';
                    
                    setTimeout(() => {
                        if (confirm('You need to log in to access rewards. Redirect to login page?')) {
                            window.location.href = 'login_page.html';
                        }
                    }, 2000);
                }
            } catch (error) {
                console.error('Error checking session:', error);
                document.getElementById('sessionWelcome').innerHTML = '<span style="color: #e5ffd5ff;">Session check failed</span>';
            }
        }
        
        async function checkConnection() {
            const status = document.getElementById('connectionStatus');
            try {
                const response = await fetch('../php/session_user.php');
                const data = await response.json();
                
                if (data.error && !data.logged_in) {
                    status.textContent = 'Please log in first';
                    status.className = 'connection-status status-error';
                } else if (data.logged_in) {
                    status.textContent = 'Connected & Logged In';
                    status.className = 'connection-status status-ok';
                    setTimeout(() => { status.style.display = 'none'; }, 3000);
                } else {
                    status.textContent = 'Connection Error';
                    status.className = 'connection-status status-error';
                }
            } catch (error) {
                status.textContent = 'Connection Failed: ' + error.message;
                status.className = 'connection-status status-error';
            }
        }
        
        async function loadData() {
            await loadUser();
            await loadAchievements();
            await loadRewards();
            await loadLeaderboard();
        }
        
        async function loadUser() {
            if (!isLoggedIn || !currentUserId) {
                document.getElementById('username').textContent = 'Please log in';
                document.getElementById('userPoints').textContent = '0';
                const sessionElement = document.getElementById('sessionWelcome');
                if (sessionElement) {
                    sessionElement.innerHTML = '<span style="color: #e5ffd5ff;">User not logged in</span>';
                }
                return;
            }
            
            try {
                const response = await fetch('../php/session_user.php');
                const data = await response.json();
                
                if (data.error || !data.logged_in) {
                    console.error('Session error:', data.error);
                    document.getElementById('username').textContent = 'Session expired';
                    document.getElementById('userPoints').textContent = '0';
                    const sessionElement = document.getElementById('sessionWelcome');
                    if (sessionElement) {
                        sessionElement.innerHTML = '<span style="color: #e5ffd5ff;">Please log in again</span>';
                    }
                    setTimeout(() => {
                        window.location.href = 'login_page.html';
                    }, 3000);
                    return;
                }
                
                document.getElementById('username').textContent = data.username || data.session_username || 'Unknown User';
                document.getElementById('userPoints').textContent = data.points || 0;
                const sessionElement = document.getElementById('sessionWelcome');
                if (sessionElement) {
                    sessionElement.innerHTML = `<span style="color: #e5ffd5ff;">Welcome back, ${data.username || data.session_username}!</span>`;
                }
            } catch (error) {
                console.error('Error loading user:', error);
                document.getElementById('username').textContent = 'Connection Error';
                document.getElementById('userPoints').textContent = '0';
                const sessionElement = document.getElementById('sessionWelcome');
                if (sessionElement) {
                    sessionElement.innerHTML = '<span style="color: #e5ffd5ff;">Network connection failed</span>';
                }
            }
        }
        
        async function loadAchievements() {
            if (!isLoggedIn || !currentUserId) {
                document.getElementById('achievements').innerHTML = '<p class="error">Please log in to view achievements</p>';
                return;
            }
            
            try {
                const response = await fetch(`../php/achievements.php?user_id=${currentUserId}`);
                const data = await response.json();
                
                if (data.error) {
                    console.error('Achievements API error:', data.error);
                    document.getElementById('achievements').innerHTML = '<p class="error">Error loading achievements: ' + data.error + '</p>';
                    return;
                }
                
                const container = document.getElementById('achievements');
                container.innerHTML = '';
                
                if (data.length === 0) {
                    container.innerHTML = '<p class="loading">No achievements available yet. Start earning points to unlock achievements!</p>';
                    return;
                }
                
                data.forEach(achievement => {
                    const card = document.createElement('div');
                    card.className = `card ${achievement.earned ? 'earned' : 'locked'}`;
                    
                    card.innerHTML = `
                        <h4>${achievement.title}</h4>
                        <p>${achievement.description}</p>
                        <small>${achievement.required_points} points required</small>
                        ${achievement.earned ? '<div style=\"color: #27ae60; font-weight: bold; margin-top: 10px;\">✓ Earned!</div>' : ''}
                    `;
                    
                    container.appendChild(card);
                });
            } catch (error) {
                console.error('Error loading achievements:', error);
                document.getElementById('achievements').innerHTML = '<p class="error">Network error loading achievements</p>';
            }
        }
        
        async function loadRewards() {
            if (!isLoggedIn) {
                document.getElementById('rewards').innerHTML = '<p class="error">Please log in to view rewards</p>';
                return;
            }
            
            try {
                // Show loading state
                document.getElementById('rewards').innerHTML = '<p class="loading">Loading rewards...</p>';
                
                const response = await fetch('../php/rewards.php');
                const data = await response.json();
                
                if (data.error) {
                    console.error('Rewards API error:', data.error);
                    document.getElementById('rewards').innerHTML = '<p class="error">Error loading rewards: ' + data.error + '</p>';
                    return;
                }
                
                const container = document.getElementById('rewards');
                container.innerHTML = '';
                
                const userResponse = await fetch('../php/session_user.php');
                const userData = await userResponse.json();
                
                if (!userData.logged_in) {
                    container.innerHTML = '<p class="error">Session expired. Please log in again.</p>';
                    return;
                }
                
                const userPoints = userData.points || 0;
                
                if (data.length === 0) {
                    container.innerHTML = '<p class="loading">No rewards available at the moment. Check back later!</p>';
                    return;
                }
                
                data.forEach(reward => {
                    const canAfford = userPoints >= reward.cost;
                    
                    const card = document.createElement('div');
                    card.className = 'card';
                    
                    if (!canAfford) {
                        card.style.opacity = '0.6';
                    }
                    
                    card.innerHTML = `
                        <h4>${reward.name}</h4>
                        <p>${reward.description}</p>
                        <p><strong>${reward.cost} points</strong></p>
                        <button class=\"btn\" ${!canAfford ? 'disabled' : ''} 
                                onclick=\"redeemReward(${reward.id})\">
                            ${canAfford ? 'Redeem' : 'Not enough points'}
                        </button>
                    `;
                    
                    container.appendChild(card);
                });
            } catch (error) {
                console.error('Error loading rewards:', error);
                document.getElementById('rewards').innerHTML = '<p class="error">Network error loading rewards</p>';
            }
        }
        
        async function loadLeaderboard() {
            try {
                const response = await fetch('../php/leaderboard.php');
                const data = await response.json();
                
                if (data.error) {
                    console.error('Leaderboard API error:', data.error);
                    document.getElementById('leaderboard').innerHTML = '<tr><td colspan="3" class="error">Error loading leaderboard: ' + data.error + '</td></tr>';
                    return;
                }
                
                const tbody = document.getElementById('leaderboard');
                tbody.innerHTML = '';
                
                if (data.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="3" style="text-align: center; font-style: italic;">No users found. Be the first to earn points!</td></tr>';
                    return;
                }
                
                data.forEach((user, index) => {
                    const tr = document.createElement('tr');
                    const isCurrentUser = user.id === currentUserId;
                    
                    if (isCurrentUser) {
                        tr.style.backgroundColor = '#e8f5e8';
                        tr.style.fontWeight = 'bold';
                    }
                    
                    tr.innerHTML = `
                        <td>${index + 1}</td>
                        <td>${user.username}${isCurrentUser ? ' (You)' : ''}</td>
                        <td>${user.points}</td>
                    `;
                    tbody.appendChild(tr);
                });
            } catch (error) {
                console.error('Error loading leaderboard:', error);
                document.getElementById('leaderboard').innerHTML = '<tr><td colspan="3" class="error">Network error loading leaderboard</td></tr>';
            }
        }
        
        async function earnPoints(points) {
            if (!isLoggedIn) {
                showNotification('Please log in to earn points', 'error');
                return;
            }
            
            // Disable the button temporarily
            const buttons = document.querySelectorAll('.btn');
            buttons.forEach(btn => btn.disabled = true);
            
            try {
                const response = await fetch('../php/session_user.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        action: 'earn_points',
                        points: points
                    })
                });
                
                const data = await response.json();
                if (data.success) {
                    showNotification(`You earned ${points} points!`, 'success');
                    loadData(); // Refresh all data
                } else {
                    showNotification('Error: ' + data.message, 'error');
                    if (data.message.includes('not logged in')) {
                        window.location.href = 'login_page.html';
                    }
                }
            } catch (error) {
                console.error('Error earning points:', error);
                showNotification('Error earning points', 'error');
            } finally {
                // Re-enable buttons
                setTimeout(() => {
                    buttons.forEach(btn => btn.disabled = false);
                }, 1000);
            }
        }
        
        async function redeemReward(rewardId) {
            if (!isLoggedIn) {
                showNotification('Please log in to redeem rewards', 'error');
                return;
            }
            
            try {
                const response = await fetch('../php/rewards.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        action: 'redeem',
                        user_id: currentUserId,
                        reward_id: rewardId
                    })
                });
                
                const data = await response.json();
                if (data.success) {
                    showNotification('Reward redeemed successfully!', 'success');
                    loadData(); // Refresh all data
                } else {
                    showNotification('Error: ' + data.message, 'error');
                }
            } catch (error) {
                console.error('Error redeeming reward:', error);
                showNotification('Error redeeming reward', 'error');
            }
        }
        
        function showNotification(message, type = 'success') {
            // Remove any existing notifications first
            const existingNotifications = document.querySelectorAll('.notification');
            existingNotifications.forEach(notification => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            });
            
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            notification.textContent = message;
            
            // Add click to dismiss
            notification.addEventListener('click', () => {
                if (document.body.contains(notification)) {
                    notification.style.opacity = '0';
                    notification.style.transform = 'translateX(100%)';
                    setTimeout(() => {
                        if (document.body.contains(notification)) {
                            document.body.removeChild(notification);
                        }
                    }, 300);
                }
            });
            
            document.body.appendChild(notification);
            
            // Auto-remove after 5 seconds
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    notification.style.opacity = '0';
                    notification.style.transform = 'translateX(100%)';
                    setTimeout(() => {
                        if (document.body.contains(notification)) {
                            document.body.removeChild(notification);
                        }
                    }, 300);
                }
            }, 5000);
        }
        
        function logout() {
            if (confirm('Are you sure you want to logout?')) {
                showNotification('Logging out...', 'success');
                fetch('../php/session_user.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        action: 'logout'
                    })
                }).then(() => {
                    window.location.href = 'login_page.html';
                }).catch(() => {
                    // Even if logout fails, redirect to login
                    window.location.href = 'login_page.html';
                });
            }
        }
   
        
        function refreshData() {
            const refreshBtn = document.getElementById('refreshBtn');
            if (refreshBtn) {
                refreshBtn.disabled = true;
                refreshBtn.textContent = 'Loading...';
            }
            
            showNotification('Refreshing data...', 'success');
            
            loadData().finally(() => {
                if (refreshBtn) {
                    refreshBtn.disabled = false;
                    refreshBtn.textContent = 'Refresh';
                }
            });
        }