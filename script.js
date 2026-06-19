const menu = document.getElementById("menu");
const dropdown = document.querySelector(".dropdown");
const dropdownToggle = document.querySelector(".dropdown-toggle");
const navLinks = document.getElementById("navLinks");

// Open / Close Menu
menu.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){
        menu.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }else{
        menu.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

});


// close
const links = document.querySelectorAll("#navLinks a");

links.forEach(link => {

    link.addEventListener("click", (e) => {

        // Mobile me Services par click karne par menu close na ho
        if (
            window.innerWidth <= 768 &&
            link.classList.contains("dropdown-toggle")
        ) {
            e.preventDefault();
            dropdown.classList.toggle("active");
            return;
        }

        navLinks.classList.remove("active");
        menu.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});

// dropdown 

dropdownToggle.addEventListener("click", function(e){

    if(window.innerWidth <= 768){
        e.preventDefault();
        e.stopPropagation();
        dropdown.classList.toggle("active");
    }

});

// ============ SCROLL ANIMATIONS ============

// Check if user prefers reduced motion
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Add animation class to elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Only animate if user doesn't prefer reduced motion
            if (!prefersReducedMotion) {
                entry.target.classList.add('animate-in');
            } else {
                // Instant display for accessibility
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        } else {
            // Remove animation when element leaves view so it can animate again on re-entry
            entry.target.classList.remove('animate-in');
        }
    });
}, observerOptions);

// Observe all service boxes, why cards, tech boxes, testimonial cards
document.querySelectorAll('.service-box, .why-card, .tech-box, .testimonial-card, .about-container, .about-box').forEach(el => {
    observer.observe(el);
});


// ============ FORM VALIDATION ============

const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const submitBtn = document.getElementById('submitBtn');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const subjectError = document.getElementById('subjectError');
const messageError = document.getElementById('messageError');
const successMessage = document.getElementById('successMessage');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation functions
function validateName(name) {
    if (!name.trim()) {
        return 'Name is required';
    }
    if (name.trim().length < 3) {
        return 'Name must be at least 3 characters';
    }
    return '';
}

function validateEmail(email) {
    if (!email.trim()) {
        return 'Email is required';
    }
    if (!emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return '';
}

function validateSubject(subject) {
    if (subject.trim() && subject.trim().length < 5) {
        return 'Subject must be at least 5 characters';
    }
    return '';
}

function validateMessage(message) {
    if (!message.trim()) {
        return 'Message is required';
    }
    if (message.trim().length < 10) {
        return 'Message must be at least 10 characters';
    }
    return '';
}

// Show/hide error messages
function showError(input, errorElement, message) {
    if (message) {
        input.classList.add('error');
        input.classList.remove('success');
        errorElement.textContent = message;
        errorElement.classList.add('show');
        return false;
    } else {
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.textContent = '';
        errorElement.classList.remove('show');
        return true;
    }
}

// Real-time validation
nameInput.addEventListener('blur', () => {
    const error = validateName(nameInput.value);
    showError(nameInput, nameError, error);
});

emailInput.addEventListener('blur', () => {
    const error = validateEmail(emailInput.value);
    showError(emailInput, emailError, error);
});

subjectInput.addEventListener('blur', () => {
    const error = validateSubject(subjectInput.value);
    showError(subjectInput, subjectError, error);
});

messageInput.addEventListener('blur', () => {
    const error = validateMessage(messageInput.value);
    showError(messageInput, messageError, error);
});

// Live validation on input (remove error styling as user types)
nameInput.addEventListener('input', () => {
    if (nameInput.classList.contains('error')) {
        const error = validateName(nameInput.value);
        showError(nameInput, nameError, error);
    }
});

emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
        const error = validateEmail(emailInput.value);
        showError(emailInput, emailError, error);
    }
});

subjectInput.addEventListener('input', () => {
    if (subjectInput.classList.contains('error')) {
        const error = validateSubject(subjectInput.value);
        showError(subjectInput, subjectError, error);
    }
});

messageInput.addEventListener('input', () => {
    if (messageInput.classList.contains('error')) {
        const error = validateMessage(messageInput.value);
        showError(messageInput, messageError, error);
    }
});

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous success message
    successMessage.classList.remove('show');
    
    // Validate all fields
    const nameValid = showError(nameInput, nameError, validateName(nameInput.value));
    const emailValid = showError(emailInput, emailError, validateEmail(emailInput.value));
    const subjectValid = showError(subjectInput, subjectError, validateSubject(subjectInput.value));
    const messageValid = showError(messageInput, messageError, validateMessage(messageInput.value));

    // If all fields are valid
    if (nameValid && emailValid && subjectValid && messageValid) {
        // Show success message
        successMessage.textContent = '✓ Message sent successfully! We will get back to you soon.';
        successMessage.classList.add('show');

        // Reset form
        contactForm.reset();
        
        // Remove success styling
        nameInput.classList.remove('success');
        emailInput.classList.remove('success');
        subjectInput.classList.remove('success');
        messageInput.classList.remove('success');

        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);

        // Here you can add code to send the form data to a server
        // Example:
        // const formData = {
        //     name: nameInput.value,
        //     email: emailInput.value,
        //     subject: subjectInput.value,
        //     message: messageInput.value
        // };
        // Send to backend API
    }
});


// ============ TESTIMONIALS SLIDER ============

const testimonialContainer = document.getElementById('testimonialContainer');
const sliderDots = document.getElementById('sliderDots');

const testimonialCards = document.querySelectorAll('.testimonial-card');
let currentSlide = 0;
let autoPlayInterval;
let isAutoPlaying = true;

// Determine if slider should be active
function checkScreenSize() {
    const containerWidth = testimonialContainer.parentElement.offsetWidth;
    return window.innerWidth <= 1024;
}

// Initialize slider based on screen size
function initializeSlider() {
    const isSliderMode = checkScreenSize();
    
    if (isSliderMode) {
        testimonialContainer.classList.add('slider-mode');
        createDots();
        updateSliderPosition();
        startAutoPlay();
    } else {
        testimonialContainer.classList.remove('slider-mode');
        stopAutoPlay();
        clearDots();
    }
}

// Create dots
function createDots() {
    sliderDots.innerHTML = '';
    testimonialCards.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'dot';
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        sliderDots.appendChild(dot);
    });
}

// Clear dots
function clearDots() {
    sliderDots.innerHTML = '';
}

// Update slider position
function updateSliderPosition() {
    const offset = -currentSlide * (100 / 3);
    testimonialContainer.style.transform = `translateX(${offset}%)`;
    
    // Update active dot
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Go to specific slide
function goToSlide(index) {
    currentSlide = index % testimonialCards.length;
    updateSliderPosition();
    resetAutoPlay();
}

// Next slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % testimonialCards.length;
    updateSliderPosition();
}

// Auto play
function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        if (isAutoPlaying) {
            nextSlide();
        }
    }, 5000);
}

// Stop auto play
function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

// Reset auto play
function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
}

// Pause on hover
testimonialContainer.addEventListener('mouseenter', () => {
    isAutoPlaying = false;
});

testimonialContainer.addEventListener('mouseleave', () => {
    isAutoPlaying = true;
});

// Handle window resize
window.addEventListener('resize', () => {
    initializeSlider();
});

// Initialize on page load
initializeSlider();
