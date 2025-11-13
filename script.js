
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();                     // stop the normal submit

    // Grab the fields
    const name    = document.getElementById('name');
    const email   = document.getElementById('email');
    const message = document.getElementById('message');
    const feedback = document.getElementById('feedback');

    // Simple validation
    let hasError = false;

    // Clear previous states
    [name, email, message].forEach(el => el.classList.remove('error', 'success'));

    if (!name.value.trim()) {
        name.classList.add('error');
        hasError = true;
    } else {
        name.classList.add('success');
    }

    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.classList.add('error');
        hasError = true;
    } else {
        email.classList.add('success');
    }

    if (!message.value.trim()) {
        message.classList.add('error');
        hasError = true;
    } else {
        message.classList.add('success');
    }

    // Show a message
    if (hasError) {
        feedback.textContent = 'Please correct the highlighted fields.';
        feedback.style.color = '#e74c3c';
    } else {
        feedback.textContent = 'Thanks! Your message has been sent.';
        feedback.style.color = '#2ecc71';
        // Here you could also send the data via fetch() to a server
    }
});