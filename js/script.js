/* ==============================================
   SEMANTIC PORTFOLIO - JAVASCRIPT
   ============================================== */

/**
 * Mobile Menu Toggle
 * Handles the hamburger menu for mobile navigation
 */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');

    if (!menuToggle || !navList) return;

    menuToggle.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
        navList.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = navList.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.setAttribute('aria-expanded', 'false');
            navList.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navList.contains(event.target);
        const isClickOnToggle = menuToggle.contains(event.target);

        if (!isClickInsideNav && !isClickOnToggle && navList.classList.contains('active')) {
            menuToggle.setAttribute('aria-expanded', 'false');
            navList.classList.remove('active');
        }
    });

    // Close menu when pressing Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && navList.classList.contains('active')) {
            menuToggle.setAttribute('aria-expanded', 'false');
            navList.classList.remove('active');
            menuToggle.focus();
        }
    });
}

/**
 * Form Validation and Submission
 * Handles contact form validation and submission
 */
function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', async function(event) {
        event.preventDefault();

        // Clear previous errors
        clearErrors();

        // Validate form
        if (!validateForm()) {
            return;
        }

        // Simulate form submission
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        // In a real application, you would send this to a server
        console.log('Form submitted with data:', data);

        // Show success message
        showFormStatus('success', 'Thank you! Your message has been sent successfully.');

        // Reset form
        this.reset();

        // Scroll to status message
        const statusElement = document.getElementById('form-status');
        statusElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

/**
 * Validate Form
 * Checks all form fields for validity
 */
function validateForm() {
    const form = document.querySelector('.contact-form');
    const fields = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    fields.forEach(field => {
        const error = validateField(field);
        if (error) {
            isValid = false;
        }
    });

    return isValid;
}

/**
 * Validate Individual Field
 * Validates a single form field and displays error if needed
 */
function validateField(field) {
    const errorElement = document.getElementById(field.id + '-error');
    let error = '';

    // Check if field is empty
    if (!field.value.trim()) {
        error = `${field.previousElementSibling.textContent.replace('*', '').trim()} is required.`;
    }
    // Check email format
    else if (field.type === 'email' && !isValidEmail(field.value)) {
        error = 'Please enter a valid email address.';
    }

    if (error) {
        field.setAttribute('aria-invalid', 'true');
        errorElement.textContent = error;
        errorElement.setAttribute('role', 'alert');
        return true;
    } else {
        field.setAttribute('aria-invalid', 'false');
        errorElement.textContent = '';
        return false;
    }
}

/**
 * Validate Email
 * Simple email validation
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Clear Form Errors
 * Removes all error messages from the form
 */
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });

    const formInputs = document.querySelectorAll('input[required], textarea[required]');
    formInputs.forEach(input => {
        input.setAttribute('aria-invalid', 'false');
    });
}

/**
 * Show Form Status
 * Displays success or error message
 */
function showFormStatus(type, message) {
    const statusElement = document.getElementById('form-status');
    if (!statusElement) return;

    statusElement.textContent = message;
    statusElement.className = `form-status ${type}`;

    // Clear status after 5 seconds
    setTimeout(() => {
        statusElement.className = 'form-status';
        statusElement.textContent = '';
    }, 5000);
}

/**
 * Real-time Field Validation
 * Validates fields as the user types
 */
function initRealTimeValidation() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const fields = form.querySelectorAll('input[required], textarea[required]');

    fields.forEach(field => {
        field.addEventListener('blur', function() {
            validateField(this);
        });

        field.addEventListener('input', function() {
            if (this.getAttribute('aria-invalid') === 'true') {
                validateField(this);
            }
        });
    });
}

/**
 * Set Active Navigation Link
 * Highlights the current page in navigation
 */
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        }
    });
}

/**
 * Keyboard Navigation for Cards
 * Allows keyboard navigation through project/skill cards
 */
function initKeyboardNavigation() {
    const cards = document.querySelectorAll('.project-card, .skill-card, .project-item');

    cards.forEach((card, index) => {
        card.setAttribute('tabindex', '0');

        card.addEventListener('keydown', function(event) {
            if (event.key === 'ArrowDown' && index < cards.length - 1) {
                event.preventDefault();
                cards[index + 1].focus();
            } else if (event.key === 'ArrowUp' && index > 0) {
                event.preventDefault();
                cards[index - 1].focus();
            }
        });
    });
}

/**
 * Smooth Scroll
 * Handles smooth scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Set focus on target
            target.focus();
        });
    });
}

/**
 * Lazy Loading Images
 * Implements native lazy loading for images
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
    });
}

/**
 * Announce Page Changes
 * For screen reader users when the page changes
 */
function announcePageChange() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const h1 = main.querySelector('h1');
    if (h1) {
        // Create or update live region
        let liveRegion = document.querySelector('[role="status"][aria-live="polite"]');
        if (!liveRegion) {
            liveRegion = document.createElement('div');
            liveRegion.setAttribute('role', 'status');
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.className = 'sr-only';
            document.body.appendChild(liveRegion);
        }

        liveRegion.textContent = h1.textContent;
    }
}

/**
 * Handle Window Resize
 * Close mobile menu on resize
 */
function initWindowResize() {
    let resizeTimer;

    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function() {
            const menuToggle = document.querySelector('.menu-toggle');
            const navList = document.querySelector('.nav-list');

            if (window.innerWidth > 768) {
                menuToggle.setAttribute('aria-expanded', 'false');
                navList.classList.remove('active');
            }
        }, 250);
    });
}

/**
 * Add Focus Styles
 * Enhances focus styles for better keyboard navigation visibility
 */
function initFocusStyles() {
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-nav');
    });
}

/**
 * Initialize All Functions
 * Runs when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio Website Initialized');

    // Initialize all features
    initMobileMenu();
    initContactForm();
    initRealTimeValidation();
    setActiveNavLink();
    initKeyboardNavigation();
    initSmoothScroll();
    initLazyLoading();
    announcePageChange();
    initWindowResize();
    initFocusStyles();

    // Add keyboard-nav CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        body.keyboard-nav :focus {
            outline: 3px solid #2563eb !important;
            outline-offset: 2px !important;
        }
    `;
    document.head.appendChild(style);
});

/**
 * Handle Page Visibility
 * Reset menu when user returns to page
 */
document.addEventListener('visibilitychange', function() {
    if (document.hidden) return;

    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');

    if (menuToggle && navList) {
        menuToggle.setAttribute('aria-expanded', 'false');
        navList.classList.remove('active');
    }
});

/**
 * Add CSS for responsive navigation
 * Mobile menu responsive styles
 */
(function() {
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .nav-list {
                position: static;
                max-height: none;
                overflow: visible;
                border: none;
                padding: 0;
                flex-direction: row;
                gap: 1rem;
                transition: none;
            }

            .nav-list.active {
                max-height: 400px;
                flex-direction: column;
            }
        }

        /* Ensure proper keyboard navigation */
        button:focus,
        a:focus {
            outline: 3px solid #2563eb;
            outline-offset: 2px;
            border-radius: 2px;
        }

        /* Ensure links in footer are accessible */
        footer a:focus {
            outline-color: #06b6d4;
        }
    `;
    document.head.appendChild(style);
})();
