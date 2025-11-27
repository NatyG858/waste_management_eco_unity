// Smooth scroll to section function
        function scrollToSection(sectionId) {
            const element = document.querySelector('.' + sectionId);
            if (element) {
                element.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                // Add highlight effect
                element.style.backgroundColor = '#e8f5e8';
                setTimeout(() => {
                    element.style.backgroundColor = '';
                }, 2000);
            }
        }

        // Add click tracking for video links
        document.addEventListener('DOMContentLoaded', function() {
            const videoLinks = document.querySelectorAll('.watch-btn');
            videoLinks.forEach(link => {
                link.addEventListener('click', function() {
                    console.log('Video accessed:', this.textContent);
                    // You can add analytics tracking here
                });
            });
            // Initialize session management
            checkConnection();
            initializeUser();
        });

        