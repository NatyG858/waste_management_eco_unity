// Star rating functionality
    const stars = document.querySelectorAll('.star');
    const ratingInput = document.getElementById('rating');
    
    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            const rating = index + 1;
            ratingInput.value = rating;
            
            // Update star display
            stars.forEach((s, i) => {
                if (i < rating) {
                    s.classList.add('active');
                    s.style.color = '#ffc107';
                } else {
                    s.classList.remove('active');
                    s.style.color = '#ddd';
                }
            });
        });
        
        // Hover effect
        star.addEventListener('mouseover', () => {
            const rating = index + 1;
            stars.forEach((s, i) => {
                if (i < rating) {
                    s.style.color = '#ffc107';
                } else {
                    s.style.color = '#ddd';
                }
            });
        });
    });
    
    // Reset to selected rating on mouse leave
    document.querySelector('.rating-stars').addEventListener('mouseleave', () => {
        const currentRating = parseInt(ratingInput.value);
        stars.forEach((s, i) => {
            if (i < currentRating) {
                s.style.color = '#ffc107';
            } else {
                s.style.color = '#ddd';
            }
        });
    });
    
    // Initialize stars
    stars.forEach((s, i) => {
        if (i < 5) { // Default 5 stars
            s.style.color = '#ffc107';
        }
    });

    // View All Feedback button functionality
    document.getElementById('viewAllBtn').addEventListener('click', function() {
        showFeedbackModal();
    });

    function showFeedbackModal() {
        const modal = document.getElementById('feedbackModal');
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Load feedback from database
        loadDatabaseFeedback();
    }

    function closeFeedbackModal() {
        const modal = document.getElementById('feedbackModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }

    function loadDatabaseFeedback() {
        const feedbackList = document.getElementById('feedbackList');
        const feedbackCount = document.getElementById('feedbackCount');
        
        // Show loading state
        feedbackList.innerHTML = `
            <div class="loading-message">
                <div class="spinner"></div>
                <p>Loading feedback from database...</p>
            </div>
        `;
        feedbackCount.textContent = 'Loading...';

        // Fetch feedback from database
        fetch('../php/get_all_feedback.php')
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    feedbackCount.textContent = `${data.count} Reviews`;
                    
                    if (data.count > 0) {
                        displayFeedbackFromDatabase(data.data);
                    } else {
                        feedbackList.innerHTML = `
                            <div class="no-feedback-message">
                                <div class="no-feedback-icon"></div>
                                <h3>No Feedback Yet</h3>
                                <p>Be the first to share your experience!</p>
                                <button class="close-modal-btn" onclick="closeFeedbackModal()">Submit Feedback</button>
                            </div>
                        `;
                    }
                } else {
                    feedbackList.innerHTML = `
                        <div class="error-message">
                            <div class="error-icon"></div>
                            <h3>Error Loading Feedback</h3>
                            <p>Unable to load feedback from database.</p>
                            <p><small>Error: ${data.error || 'Unknown error'}</small></p>
                            <button class="retry-btn" onclick="loadDatabaseFeedback()">Try Again</button>
                        </div>
                    `;
                    feedbackCount.textContent = 'Error';
                }
            })
            .catch(error => {
                console.error('Error fetching feedback:', error);
                feedbackList.innerHTML = `
                    <div class="error-message">
                        <div class="error-icon"></div>
                        <h3>Connection Error</h3>
                        <p>Unable to connect to the server.</p>
                        <p><small>Please check your internet connection.</small></p>
                        <button class="retry-btn" onclick="loadDatabaseFeedback()">Retry</button>
                    </div>
                `;
                feedbackCount.textContent = 'Error';
            });
    }

    function displayFeedbackFromDatabase(feedbacks) {
        const feedbackList = document.getElementById('feedbackList');
        
        const feedbackHTML = feedbacks.map(feedback => {
            const stars = '★'.repeat(feedback.rating) + '☆'.repeat(5 - feedback.rating);
            
            return `
                <div class="feedback-item" data-feedback-id="${feedback.id}">
                    <div class="feedback-header">
                        <div class="user-info">
                            <h4>${escapeHtml(feedback.username)}</h4>
                            <div class="feedback-meta">
                                <span class="feedback-date">${feedback.formatted_date}</span>
                                <span class="time-ago">${feedback.time_ago}</span>
                            </div>
                        </div>
                        <div class="rating-display" title="${feedback.rating} out of 5 stars">
                            ${stars}
                            <span class="rating-number">(${feedback.rating}/5)</span>
                        </div>
                    </div>
                    <div class="feedback-content">
                        <div class="experience-section">
                            <strong>Experience:</strong>
                            <p>${escapeHtml(feedback.experience)}</p>
                        </div>
                        ${feedback.ideas && feedback.ideas.trim() ? `
                            <div class="ideas-section">
                                <strong>Suggestions:</strong>
                                <p>${escapeHtml(feedback.ideas)}</p>
                            </div>
                        ` : ''}
                    </div>
                    <div class="feedback-footer">
                        <small class="feedback-id">ID: #${feedback.id}</small>
                    </div>
                </div>
            `;
        }).join('');

        feedbackList.innerHTML = feedbackHTML;
        
        // Add animation to feedback items
        setTimeout(() => {
            const items = feedbackList.querySelectorAll('.feedback-item');
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 50);
    }

    // Helper function to escape HTML and prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('feedbackModal');
        if (event.target === modal) {
            closeFeedbackModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeFeedbackModal();
        }
    });
