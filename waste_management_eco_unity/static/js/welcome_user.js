// Session management and user welcome script
let currentUserId = null;
let isLoggedIn = false;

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
        } else {
            document.getElementById('sessionWelcome').innerHTML = '<span style="color: #e5ffd5ff;">Please log in to access all features</span>';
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
        
        if (data.logged_in) {
            status.textContent = 'Connected & Logged In';
            status.className = 'connection-status status-ok';
            setTimeout(() => { status.style.display = 'none'; }, 3000);
        } else {
            status.textContent = 'Please log in';
            status.className = 'connection-status status-error';
        }
    } catch (error) {
        status.textContent = 'Connection Failed';
        status.className = 'connection-status status-error';
    }
}

function showNotification(message, type = 'success') {
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
        }
    });
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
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
            window.location.href = 'login_page.html';
        });
    }
}