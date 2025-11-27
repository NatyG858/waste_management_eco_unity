// Event details data
const eventDetails = {
    park: {
        title: "Park Cleanup Initiative",
        image: "../static/images/park.png",
        date: "December 15, 2025",
        time: "9:00 AM - 2:00 PM",
        location: "Central Community Park, Birmingham",
        whatToBring: [
            "Comfortable clothing and closed-toe shoes",
            "Water bottle and snacks",
            "Gloves (we'll provide extras if needed)",
            "Positive attitude and team spirit!"
        ],
        benefits: [
            "Earn 50 community points",
            "Free lunch provided",
            "Meet like-minded community members",
            "Certificate of participation"
        ],
        organizer: "Council Birmingham",
        contact: "events@ecounity.org | 0121-555-0123"
    },
   
    river: {
        title: "Riverbank Restoration Project",
        image: "../static/images/river_1.png",
        date: "January 22, 2026", 
        time: "10:00 AM - 4:00 PM",
        location: "River Severn, Worcester",
        whatToBring: [
            "Weather-appropriate clothing",
            "Wellington boots or waterproof shoes",
            "Packed lunch and drinks",
            "Camera to document progress"
        ],
        benefits: [
            "Earn 75 community points",
            "Learn about river ecosystems",
            "Hands-on conservation experience",
            "Take home native plant seedlings"
        ],
        organizer: "River Conservation Network",
        contact: "rivers@ecounity.org | 01905-555-0789"
    }
};

// Function to show event details in modal
function showEventDetails(eventType) {
    const event = eventDetails[eventType];
    const modal = document.getElementById('eventModal');
    const modalContent = document.getElementById('modalContent');
    
    modalContent.innerHTML = `
        <div class="event-detail-header">
            <img src="${event.image}" alt="${event.title}" class="modal-image">
            <h2>${event.title}</h2>
        </div>
        
        <div class="event-info-grid">
            <div class="info-section">
                <h3>Event Details</h3>
                <p><strong>Date:</strong> ${event.date}</p>
                <p><strong>Time:</strong> ${event.time}</p>
                <p><strong>Location:</strong> ${event.location}</p>
            </div>
            
            <div class="info-section">
                <h3>What to Bring</h3>
                <ul>
                    ${event.whatToBring.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            
            <div class="info-section">
                <h3>Benefits & Rewards</h3>
                <ul>
                    ${event.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                </ul>
            </div>
            
            <div class="contact-section">
                <h3>Contact Information</h3>
                <p><strong>Organized by:</strong> ${event.organizer}</p>
                <p><strong>Contact:</strong> ${event.contact}</p>
            </div>
        </div>
        
        <div class="modal-actions">
            <button class="register-btn" onclick="scrollToRegistration()">Register for Event</button>
            <button class="close-btn" onclick="closeModal()">Close</button>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Function to close modal
function closeModal() {
    const modal = document.getElementById('eventModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Function to scroll to registration section
function scrollToRegistration() {
    closeModal();
    document.querySelector('.container-form').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('eventModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});