// ===== Hamburger Menu Toggle =====
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.getElementById('mobileNav');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
    });
});

// ===== Smooth Scrolling (for older browsers) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== Contact Form Handling =====
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString()
    };

    // Validate form
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        showMessage('Please fill in all fields', 'error');
        return;
    }

    // Save to localStorage (since this is frontend-only for Week 8)
    try {
        const submissions = JSON.parse(localStorage.getItem('submissions')) || [];
        formData.id = Date.now();
        submissions.push(formData);
        localStorage.setItem('submissions', JSON.stringify(submissions));

        // Reset form
        contactForm.reset();
        showMessage('Thank you! Your message has been sent successfully.', 'success');

        // Clear message after 3 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 3000);
    } catch (error) {
        showMessage('An error occurred. Please try again.', 'error');
        console.error('Error saving submission:', error);
    }
});

// ===== Show Form Message =====
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
}

// ===== Scroll Animation for Cards =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply scroll animation to cards
document.querySelectorAll('.service-card, .portfolio-item, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// ===== Mobile Menu Close on Outside Click =====
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header')) {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
    }
});
