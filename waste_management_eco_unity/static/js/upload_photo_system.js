// Application state
        let appState = {
            points: parseInt(localStorage.getItem('ecoPoints')) || 0,
            level: parseInt(localStorage.getItem('ecoLevel')) || 1,
            todayUploads: parseInt(localStorage.getItem('todayUploads')) || 0,
            achievements: JSON.parse(localStorage.getItem('achievements')) || [],
            beforePhoto: null,
            afterPhoto: null
        };

        // Achievement definitions
        const achievements = {
            firstUpload: { name: "First Step", description: "Upload your first photo evidence!", points: 10 },
            fiveUploads: { name: "Getting Started", description: "Upload 5 photo evidences!", points: 25 },
            tenUploads: { name: "Eco Warrior", description: "Upload 10 photo evidences!", points: 50 },
            hundredPoints: { name: "Point Collector", description: "Earn 100 points!", points: 20 },
            levelTwo: { name: "Level Up", description: "Reach Level 2!", points: 30 }
        };

        // DOM elements
        const beforeZone = document.getElementById('beforeZone');
        const afterZone = document.getElementById('afterZone');
        const beforeInput = document.getElementById('beforeInput');
        const afterInput = document.getElementById('afterInput');
        const submitBtn = document.getElementById('submitBtn');
        const activityType = document.getElementById('activityType');
        const pointsDisplay = document.getElementById('pointsDisplay');
        const levelDisplay = document.getElementById('levelDisplay');
        const todayUploadsDisplay = document.getElementById('todayUploads');

        // Initialize app
        function initializeApp() {
            updateDisplays();
            setupEventListeners();
            checkDailyReset();
        }

        function updateDisplays() {
            pointsDisplay.textContent = `${appState.points} Points`;
            levelDisplay.textContent = `Level ${appState.level}`;
            todayUploadsDisplay.textContent = appState.todayUploads;
        }

        function checkDailyReset() {
            const lastReset = localStorage.getItem('lastReset');
            const today = new Date().toDateString();
            
            if (lastReset !== today) {
                appState.todayUploads = 0;
                localStorage.setItem('todayUploads', '0');
                localStorage.setItem('lastReset', today);
                updateDisplays();
            }
        }

        function setupEventListeners() {
            // File input handlers
            beforeInput.addEventListener('change', (e) => handleFileSelect(e, 'before'));
            afterInput.addEventListener('change', (e) => handleFileSelect(e, 'after'));
            
            // Drag and drop handlers
            setupDragAndDrop(beforeZone, beforeInput, 'before');
            setupDragAndDrop(afterZone, afterInput, 'after');
            
            // Form handlers
            activityType.addEventListener('change', validateForm);
            submitBtn.addEventListener('click', handleSubmit);
        }

        function setupDragAndDrop(zone, input, type) {
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                zone.classList.add('dragover');
            });
            
            zone.addEventListener('dragleave', () => {
                zone.classList.remove('dragover');
            });
            
            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('dragover');
                const files = e.dataTransfer.files;
                if (files.length > 0) {
                    handleFile(files[0], type);
                }
            });
        }

        function handleFileSelect(e, type) {
            const file = e.target.files[0];
            if (file) {
                handleFile(file, type);
            }
        }

        function handleFile(file, type) {
            // Validate file
            if (!file.type.startsWith('image/')) {
                alert('Please select an image file.');
                return;
            }
            
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                alert('File size must be less than 5MB.');
                return;
            }
            
            // Store file and create preview
            if (type === 'before') {
                appState.beforePhoto = file;
                createPreview(file, 'beforePreview', type);
            } else {
                appState.afterPhoto = file;
                createPreview(file, 'afterPreview', type);
            }
            
            validateForm();
        }

        function createPreview(file, containerId, type) {
            const container = document.getElementById(containerId);
            const reader = new FileReader();
            
            reader.onload = (e) => {
                container.innerHTML = `
                    <img src="${e.target.result}" class="preview-image" alt="${type} photo">
                    <button class="remove-btn" onclick="removePhoto('${type}')">&times;</button>
                `;
            };
            
            reader.readAsDataURL(file);
        }

        function removePhoto(type) {
            if (type === 'before') {
                appState.beforePhoto = null;
                document.getElementById('beforePreview').innerHTML = '';
                beforeInput.value = '';
            } else {
                appState.afterPhoto = null;
                document.getElementById('afterPreview').innerHTML = '';
                afterInput.value = '';
            }
            validateForm();
        }

        function validateForm() {
            const isValid = appState.beforePhoto && 
                           appState.afterPhoto && 
                           activityType.value &&
                           appState.todayUploads < 10;
            
            submitBtn.disabled = !isValid;
            
            if (appState.todayUploads >= 10) {
                submitBtn.textContent = "Daily Upload Limit Reached";
            } else {
                submitBtn.textContent = "Submit Evidence & Earn Points";
            }
        }

        function handleSubmit() {
            if (submitBtn.disabled) return;
            
            // Show progress
            const progressBar = document.getElementById('progressBar');
            const progressFill = document.getElementById('progressFill');
            
            progressBar.style.display = 'block';
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing...';
            
            // Simulate upload process
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 30;
                if (progress > 100) progress = 100;
                
                progressFill.style.width = progress + '%';
                
                if (progress >= 100) {
                    clearInterval(interval);
                    setTimeout(completeSubmission, 500);
                }
            }, 200);
        }

        function completeSubmission() {
            // Calculate points
            const activityPoints = parseInt(activityType.selectedOptions[0].dataset.points) || 0;
            const participantsMultiplier = parseInt(document.getElementById('participants').value) || 1;
            const bonusPoints = participantsMultiplier > 1 ? Math.floor(participantsMultiplier * 5) : 0;
            const totalPoints = activityPoints + bonusPoints;
            
            // Update app state
            appState.points += totalPoints;
            appState.todayUploads += 1;
            
            // Check for level up
            const newLevel = Math.floor(appState.points / 100) + 1;
            const leveledUp = newLevel > appState.level;
            appState.level = newLevel;
            
            // Save to localStorage
            localStorage.setItem('ecoPoints', appState.points);
            localStorage.setItem('ecoLevel', appState.level);
            localStorage.setItem('todayUploads', appState.todayUploads);
            
            // Show success animation
            showSuccess(totalPoints);
            
            // Check achievements
            checkAchievements();
            
            // Reset form
            setTimeout(resetForm, 3000);
            
            // Update displays
            updateDisplays();
        }

        function showSuccess(points) {
            const successAnimation = document.getElementById('successAnimation');
            const pointsEarned = document.getElementById('pointsEarned');
            const progressBar = document.getElementById('progressBar');
            
            pointsEarned.textContent = `+${points} Points`;
            progressBar.style.display = 'none';
            successAnimation.style.display = 'block';
            
            // Add some celebration effects
            createConfetti();
        }

        function createConfetti() {
            // Simple confetti effect using CSS animations
            for (let i = 0; i < 50; i++) {
                setTimeout(() => {
                    const confetti = document.createElement('div');
                    confetti.innerHTML = ['🎉', '🌟', '⭐', '🎊'][Math.floor(Math.random() * 4)];
                    confetti.style.position = 'fixed';
                    confetti.style.left = Math.random() * window.innerWidth + 'px';
                    confetti.style.top = '-50px';
                    confetti.style.fontSize = '20px';
                    confetti.style.zIndex = '9999';
                    confetti.style.pointerEvents = 'none';
                    confetti.style.animation = 'fall 3s linear forwards';
                    
                    document.body.appendChild(confetti);
                    
                    setTimeout(() => {
                        if (confetti.parentNode) {
                            confetti.parentNode.removeChild(confetti);
                        }
                    }, 3000);
                }, i * 100);
            }
        }

        function checkAchievements() {
            const totalUploads = parseInt(localStorage.getItem('totalUploads')) || 0;
            const newTotalUploads = totalUploads + 1;
            localStorage.setItem('totalUploads', newTotalUploads);
            
            // Check various achievements
            if (newTotalUploads === 1 && !appState.achievements.includes('firstUpload')) {
                showAchievement('firstUpload');
            } else if (newTotalUploads === 5 && !appState.achievements.includes('fiveUploads')) {
                showAchievement('fiveUploads');
            } else if (newTotalUploads === 10 && !appState.achievements.includes('tenUploads')) {
                showAchievement('tenUploads');
            } else if (appState.points >= 100 && !appState.achievements.includes('hundredPoints')) {
                showAchievement('hundredPoints');
            } else if (appState.level >= 2 && !appState.achievements.includes('levelTwo')) {
                showAchievement('levelTwo');
            }
        }

        function showAchievement(achievementKey) {
            const achievement = achievements[achievementKey];
            appState.achievements.push(achievementKey);
            localStorage.setItem('achievements', JSON.stringify(appState.achievements));
            
            // Award bonus points
            appState.points += achievement.points;
            localStorage.setItem('ecoPoints', appState.points);
            
            // Show achievement popup
            const overlay = document.getElementById('achievementOverlay');
            const popup = document.getElementById('achievementPopup');
            const content = document.getElementById('achievementContent');
            
            content.innerHTML = `
                <h3>${achievement.name}</h3>
                <p>${achievement.description}</p>
                <div style="font-size: 1.5em; color: #ff6b6b; margin: 15px 0;">
                    +${achievement.points} Bonus Points!
                </div>
            `;
            
            overlay.style.display = 'block';
            popup.style.display = 'block';
            
            updateDisplays();
        }

        function closeAchievement() {
            document.getElementById('achievementOverlay').style.display = 'none';
            document.getElementById('achievementPopup').style.display = 'none';
        }

        function resetForm() {
            // Clear photos
            appState.beforePhoto = null;
            appState.afterPhoto = null;
            document.getElementById('beforePreview').innerHTML = '';
            document.getElementById('afterPreview').innerHTML = '';
            beforeInput.value = '';
            afterInput.value = '';
            
            // Clear form fields
            document.getElementById('activityType').value = '';
            document.getElementById('location').value = '';
            document.getElementById('description').value = '';
            document.getElementById('participants').value = '1';
            
            // Hide success animation
            document.getElementById('successAnimation').style.display = 'none';
            document.getElementById('progressBar').style.display = 'none';
            
            // Reset button
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submit Evidence & Earn Points';
        }

        // Add CSS animation for confetti
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fall {
                0% {
                    transform: translateY(-50px) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Initialize the app when page loads
        initializeApp();
   