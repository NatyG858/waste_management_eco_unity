// Form validation function
function validateForm(form) {
    const username = form.querySelector('input[name="username"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    
    if (username === '') {
        alert('Please enter your full name');
        form.querySelector('input[name="username"]').focus();
        return false;
    }
    
    if (email === '') {
        alert('Please enter your email address');
        form.querySelector('input[name="email"]').focus();
        return false;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        form.querySelector('input[name="email"]').focus();
        return false;
    }
    
    return true;
}