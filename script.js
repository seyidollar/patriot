/**
 * PATRIOT GLOBAL ENTERPRISE - JAVASCRIPT
 * Infrastructure & Sovereignty Theme
 * Mobile-First Architecture
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initNavigation();
    initSmoothScroll();
    initScrollAnimations();
    initFormHandling();
    initDivisionLinks();
    initNavbarScroll();
});

/**
 * Navigation Module
 * Mobile menu toggle and close on link click
 */
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!navToggle || !navMenu) return;
    
    // Toggle menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        toggleMenuIcon(navToggle);
    });
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            resetMenuIcon(navToggle);
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            resetMenuIcon(navToggle);
        }
    });
}

function toggleMenuIcon(toggle) {
    const spans = toggle.querySelectorAll('span');
    if (spans.length === 3) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    }
}

function resetMenuIcon(toggle) {
    const spans = toggle.querySelectorAll('span');
    if (spans.length === 3) {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

/**
 * Smooth Scroll Module
 * Smooth scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            e.preventDefault();
            
            const navbar = document.getElementById('navbar');
            const navbarHeight = navbar ? navbar.offsetHeight : 0;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
}

/**
 * Scroll Animations Module
 * Intersection Observer for fade-in animations
 */
function initScrollAnimations() {
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add stagger delay for grouped elements
                const delay = entry.target.dataset.stagger ? index * 100 : 0;
                
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    const animatedElements = document.querySelectorAll(
        '.division-card, .spec-card, .client-card, .project-item, .section-header'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

/**
 * Navbar Scroll Effect
 * Add background on scroll
 */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    let lastScroll = 0;
    const scrollThreshold = 50;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }, { passive: true });
}

/**
 * Form Handling Module
 * Handle form submission with WhatsApp integration
 */
function initFormHandling() {
    const form = document.getElementById('auditForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!validateForm(data)) {
            return;
        }
        
        // Construct WhatsApp message
        const message = constructWhatsAppMessage(data);
        const whatsappUrl = `https://wa.me/2348012345678?text=${encodeURIComponent(message)}`;
        
        // Show success state
        showFormSuccess(form);
        
        // Redirect to WhatsApp after short delay
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
        }, 1000);
    });
}

function validateForm(data) {
    const required = ['serviceType', 'fullName', 'phone', 'email', 'location', 'projectScale'];
    
    for (const field of required) {
        if (!data[field] || data[field].trim() === '') {
            showFieldError(field);
            return false;
        }
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showFieldError('email', 'Please enter a valid email address');
        return false;
    }
    
    // Phone validation (Nigerian format)
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,20}$/;
    if (!phoneRegex.test(data.phone)) {
        showFieldError('phone', 'Please enter a valid phone number');
        return false;
    }
    
    return true;
}

function showFieldError(fieldId, customMessage) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    
    field.style.borderColor = '#ff4444';
    
    // Shake animation
    field.style.animation = 'shake 0.5s ease';
    setTimeout(() => {
        field.style.animation = '';
    }, 500);
    
    // Focus the field
    field.focus();
    
    // Remove error state on input
    field.addEventListener('input', function() {
        this.style.borderColor = '';
    }, { once: true });
}

function constructWhatsAppMessage(data) {
    return `*SITE AUDIT REQUEST - PATRIOT GLOBAL*

*Service Type:* ${data.serviceType}
*Name:* ${data.fullName}
*Phone:* ${data.phone}
*Email:* ${data.email}
*Location:* ${data.location}
*Project Scale:* ${data.projectScale}

*Project Details:*
${data.message || 'No additional details provided.'}

---
Sent from patriotglobal.ng`;
}

function showFormSuccess(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = `
        <span>Request Sent!</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    `;
    submitBtn.style.background = '#25D366';
    
    // Reset form
    form.reset();
    
    // Reset button after delay
    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
    }, 3000);
}

/**
 * Division Links Module
 * Pre-fill service type in contact form when clicking division CTAs
 */
function initDivisionLinks() {
    const divisionLinks = document.querySelectorAll('.division-cta');
    
    divisionLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const service = this.dataset.service;
            if (!service) return;
            
            // Store selected service
            sessionStorage.setItem('selectedService', service);
        });
    });
    
    // Check for stored service when page loads or when reaching contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const storedService = sessionStorage.getItem('selectedService');
                    if (storedService) {
                        const serviceSelect = document.getElementById('serviceType');
                        if (serviceSelect) {
                            serviceSelect.value = storedService;
                            sessionStorage.removeItem('selectedService');
                            
                            // Highlight the field
                            serviceSelect.style.background = 'rgba(255, 183, 0, 0.1)';
                            setTimeout(() => {
                                serviceSelect.style.background = '';
                            }, 2000);
                        }
                    }
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(contactSection);
    }
}

/**
 * Utility: Debounce function for performance
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Utility: Lazy load images (placeholder for future image implementation)
 */
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

// Add shake animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-5px); }
        40% { transform: translateX(5px); }
        60% { transform: translateX(-5px); }
        80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);
