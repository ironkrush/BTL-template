// SEO-Optimized JavaScript for Artificial Turf Website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initSmoothScrolling();
    initFAQAccordion();
    initContactFormTracking();
    initScrollAnimations();
    initPhoneClickTracking();
    initServiceAreaInteractions();
    
    // SEO: Add structured data for user interactions
    trackUserEngagement();
});

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // SEO: Track navigation clicks for analytics
                trackEvent('Navigation', 'Click', targetId);
            }
        });
    });
}

// Enhanced FAQ accordion functionality
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const summary = item.querySelector('summary');
        
        summary.addEventListener('click', function(e) {
            // Close other open FAQ items for better UX
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.hasAttribute('open')) {
                    otherItem.removeAttribute('open');
                }
            });
            
            // Track FAQ interactions for SEO insights
            const question = summary.textContent.trim();
            trackEvent('FAQ', 'Toggle', question);
        });
    });
}

// Contact form and CTA tracking
function initContactFormTracking() {
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const buttonText = this.textContent.trim();
            const buttonType = this.classList.contains('btn-primary') ? 'Primary CTA' : 'Secondary CTA';
            
            // Track CTA clicks for conversion optimization
            trackEvent('CTA', 'Click', `${buttonType}: ${buttonText}`);
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// Phone number click tracking
function initPhoneClickTracking() {
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            const phoneNumber = this.getAttribute('href').replace('tel:', '');
            trackEvent('Contact', 'Phone Click', phoneNumber);
        });
    });
}

// Service area interactions
function initServiceAreaInteractions() {
    const areaItems = document.querySelectorAll('.area-item');
    
    areaItems.forEach(item => {
        item.addEventListener('click', function() {
            const areaName = this.textContent.trim();
            trackEvent('Service Area', 'Click', areaName);
            
            // Add visual feedback
            this.style.backgroundColor = '#7cb342';
            this.style.color = 'white';
            setTimeout(() => {
                this.style.backgroundColor = '';
                this.style.color = '';
            }, 1000);
        });
    });
}

// Scroll animations for better user experience
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Track section views for SEO analytics
                const sectionName = entry.target.id || entry.target.className.split(' ')[0];
                trackEvent('Section View', 'Scroll', sectionName);
            }
        });
    }, observerOptions);
    
    // Observe all major sections
    const sections = document.querySelectorAll('section, .hero');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// User engagement tracking for SEO insights
function trackUserEngagement() {
    let startTime = Date.now();
    let maxScroll = 0;
    
    // Track scroll depth
    window.addEventListener('scroll', function() {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        maxScroll = Math.max(maxScroll, scrollPercent);
    });
    
    // Track time on page and scroll depth when user leaves
    window.addEventListener('beforeunload', function() {
        const timeOnPage = Math.round((Date.now() - startTime) / 1000);
        trackEvent('Engagement', 'Time on Page', timeOnPage);
        trackEvent('Engagement', 'Max Scroll Depth', maxScroll);
    });
    
    // Track page visibility changes
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            const timeOnPage = Math.round((Date.now() - startTime) / 1000);
            trackEvent('Engagement', 'Page Hidden', timeOnPage);
        } else {
            startTime = Date.now();
            trackEvent('Engagement', 'Page Visible', 'Resumed');
        }
    });
}

// Generic event tracking function
function trackEvent(category, action, label) {
    // Google Analytics 4 tracking (if implemented)
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label,
            custom_parameter_1: 'Artificial Turf Boca Raton'
        });
    }
    
    // Console logging for development (remove in production)
    console.log(`Event Tracked: ${category} - ${action} - ${label}`);
}

// Form validation and submission (if contact form is added)
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const message = formData.get('message');
            
            if (!name || !email || !phone) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Track form submission
            trackEvent('Form', 'Submit', 'Contact Form');
            
            // Show success message
            showNotification('Thank you! We\'ll contact you soon.', 'success');
            
            // Reset form
            this.reset();
        });
    }
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.backgroundColor = '#7cb342';
            break;
        case 'error':
            notification.style.backgroundColor = '#f44336';
            break;
        default:
            notification.style.backgroundColor = '#2196f3';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Mobile menu toggle (if mobile menu is implemented)
function initMobileMenu() {
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuButton && navMenu) {
        mobileMenuButton.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
            
            trackEvent('Navigation', 'Mobile Menu Toggle', 'Menu');
        });
    }
}

// Lazy loading for images (SEO performance optimization)
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Performance monitoring for SEO
function monitorPerformance() {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            const loadTime = Math.round(perfData.loadEventEnd - perfData.loadEventStart);
            
            trackEvent('Performance', 'Page Load Time', loadTime);
        }, 0);
    });
}

// Initialize performance monitoring
monitorPerformance();

// Add CSS animations for scroll effects
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .notification {
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
`;
document.head.appendChild(style);
