// LIC Consultant Website JavaScript - Interactive LIC Color Scheme

// LIC Colors and Data
const LIC_COLORS = {
    primaryBlue: '#1D4E9E',
    mikadoYellow: '#FBC707',
    darkBlue: '#024282',
    goldenYellow: '#f8c301',
    lightBlue: '#4A7BC8',
    white: '#ffffff',
    darkGray: '#333333'
};

// Data from JSON
const policiesData = [
    {
        "name": "LIC New Tech Term",
        "type": "Term Insurance",
        "planNumber": "954",
        "keyFeatures": "Level/Increasing Sum Assured, Flexible premium options",
        "entryAge": "18-65 years",
        "minSumAssured": "Rs. 25 Lakhs"
    },
    {
        "name": "LIC Jeevan Utsav",
        "type": "Whole Life",
        "planNumber": "771", 
        "keyFeatures": "Guaranteed annual payout 10% after PPT, Whole life coverage",
        "entryAge": "90 days-65 years",
        "minSumAssured": "Rs. 5 Lakhs"
    },
    {
        "name": "LIC New Endowment Plan",
        "type": "Endowment",
        "planNumber": "714",
        "keyFeatures": "Protection + Savings, Flexible premium frequency",
        "entryAge": "8-50 years", 
        "minSumAssured": "Rs. 2 Lakhs"
    },
    {
        "name": "LIC New Jeevan Anand",
        "type": "Endowment",
        "planNumber": "715",
        "keyFeatures": "Endowment + Whole life, Lifetime coverage with maturity benefit",
        "entryAge": "18-50 years",
        "minSumAssured": "Rs. 2 Lakhs"
    },
    {
        "name": "LIC Index Plus",
        "type": "ULIP",
        "planNumber": "873",
        "keyFeatures": "ULIP with NIFTY 50 exposure, Guaranteed additions",
        "entryAge": "90 days-60 years",
        "minSumAssured": "Rs. 7-10 times premium"
    },
    {
        "name": "LIC New Pension Plus", 
        "type": "Pension Plan",
        "planNumber": "867",
        "keyFeatures": "Retirement corpus building, Flexible premium payments",
        "entryAge": "25-75 years",
        "minSumAssured": "Varies"
    }
];

const servicesData = [
    {
        "title": "Policy Consultation",
        "description": "Expert guidance to choose the right LIC policy based on your financial goals and needs",
        "icon": "💼"
    },
    {
        "title": "Claims Assistance", 
        "description": "Complete support throughout the claims process to ensure quick and hassle-free settlements",
        "icon": "📋"
    },
    {
        "title": "Portfolio Review",
        "description": "Regular review of your insurance portfolio to ensure optimal coverage and benefits",
        "icon": "📊"
    },
    {
        "title": "New Applications",
        "description": "Streamlined application process for new LIC policies with expert documentation support",
        "icon": "📝"
    }
];

const benefitsData = [
    {
        "title": "Trusted Expertise",
        "description": "Years of experience helping clients navigate LIC policies and maximize their benefits"
    },
    {
        "title": "Personalized Service",
        "description": "Tailored insurance solutions designed specifically for your unique financial situation"
    },
    {
        "title": "Ongoing Support", 
        "description": "Lifetime relationship with dedicated support for all your insurance needs"
    },
    {
        "title": "Best Value",
        "description": "Help you find the most suitable policies that offer maximum coverage at optimal premiums"
    }
];

// Global variables
let mobileMenuBtn, navMenu, contactForm, policyModal, modalClose, modalBody, loadingSpinner;
let countersAnimated = false;
let isScrolling = false;

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    initializeWebsite();
    showLoadingSpinner();
    
    // Hide loading spinner after content is loaded
    setTimeout(() => {
        hideLoadingSpinner();
        triggerEntranceAnimations();
    }, 1000);
});

function initializeElements() {
    mobileMenuBtn = document.getElementById('mobileMenuBtn');
    navMenu = document.getElementById('navMenu');
    contactForm = document.getElementById('contactForm');
    policyModal = document.getElementById('policyModal');
    modalClose = document.getElementById('modalClose');
    modalBody = document.getElementById('modalBody');
    loadingSpinner = document.getElementById('loadingSpinner');
}

function initializeWebsite() {
    populateServices();
    populatePolicies();
    populateBenefits();
    initializeMobileMenu();
    initializeContactForm();
    initializeModal();
    initializeSmoothScrolling();
    initializeScrollAnimations();
    initializeHeaderEffects();
    initializeCounterAnimations();
    initializeInteractiveElements();
}

// Loading Spinner Functions
function showLoadingSpinner() {
    if (loadingSpinner) {
        loadingSpinner.classList.remove('hidden');
    }
}

function hideLoadingSpinner() {
    if (loadingSpinner) {
        loadingSpinner.classList.add('hidden');
    }
}

// Entrance Animations
function triggerEntranceAnimations() {
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }
}

// Populate Services Section with Interactive Elements
function populateServices() {
    const servicesGrid = document.getElementById('servicesGrid');
    if (!servicesGrid) return;

    servicesGrid.innerHTML = servicesData.map((service, index) => `
        <div class="service-card" style="animation-delay: ${index * 0.2}s">
            <div class="service-icon" style="font-size: 3rem; margin-bottom: 1rem;">${service.icon}</div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
            <button class="btn btn--primary cta-button" onclick="scrollToSection('contact')">
                <span>Learn More</span>
                <i class="btn-icon">→</i>
            </button>
        </div>
    `).join('');
}

// Populate Policies Section with Interactive Cards - Fixed click behavior
function populatePolicies() {
    const policiesGrid = document.getElementById('policiesGrid');
    if (!policiesGrid) return;

    policiesGrid.innerHTML = policiesData.map((policy, index) => `
        <div class="policy-card" data-policy-index="${index}" style="animation-delay: ${index * 0.1}s">
            <div class="policy-header">
                <h3>${policy.name}</h3>
                <span class="policy-type">${policy.type}</span>
            </div>
            <div class="policy-body">
                <div class="policy-details">
                    <div class="policy-detail">
                        <strong>Plan Number:</strong>
                        <span>${policy.planNumber}</span>
                    </div>
                    <div class="policy-detail">
                        <strong>Entry Age:</strong>
                        <span>${policy.entryAge}</span>
                    </div>
                    <div class="policy-detail">
                        <strong>Min Sum Assured:</strong>
                        <span>${policy.minSumAssured}</span>
                    </div>
                </div>
                <p class="policy-features">${policy.keyFeatures}</p>
                <button class="btn btn--outline btn--full-width policy-details-btn">
                    <span>View Details</span>
                    <i class="btn-icon">→</i>
                </button>
            </div>
        </div>
    `).join('');

    // Add click event listeners to policy cards
    const policyCards = document.querySelectorAll('.policy-card');
    policyCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const policyIndex = parseInt(this.getAttribute('data-policy-index'));
            openPolicyModal(policyIndex);
        });
    });
}

// Populate Benefits Section
function populateBenefits() {
    const benefitsGrid = document.getElementById('benefitsGrid');
    if (!benefitsGrid) return;

    benefitsGrid.innerHTML = benefitsData.map((benefit, index) => `
        <div class="benefit-card" style="animation-delay: ${index * 0.15}s">
            <h3>${benefit.title}</h3>
            <p>${benefit.description}</p>
        </div>
    `).join('');
}

// Enhanced Mobile Menu with LIC Colors
function initializeMobileMenu() {
    if (!mobileMenuBtn || !navMenu) return;

    mobileMenuBtn.addEventListener('click', function(e) {
        e.preventDefault();
        toggleMobileMenu();
    });

    // Close mobile menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMobileMenu();
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!navMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
            closeMobileMenu();
        }
    });
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = mobileMenuBtn.querySelectorAll('span');
    spans.forEach((span, index) => {
        if (navMenu.classList.contains('active')) {
            if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
            if (index === 1) span.style.opacity = '0';
            if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            span.style.transform = 'none';
            span.style.opacity = '1';
        }
    });
}

function closeMobileMenu() {
    navMenu.classList.remove('active');
    mobileMenuBtn.classList.remove('active');
    
    const spans = mobileMenuBtn.querySelectorAll('span');
    spans.forEach(span => {
        span.style.transform = 'none';
        span.style.opacity = '1';
    });
}

// Enhanced Contact Form with LIC Styling
function initializeContactForm() {
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleFormSubmission();
    });

    // Add interactive focus effects to form fields
    const formControls = contactForm.querySelectorAll('.form-control');
    formControls.forEach(control => {
        control.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        control.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
}

function handleFormSubmission() {
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const email = formData.get('email');
    const interest = formData.get('interest');
    const message = formData.get('message');

    // Enhanced validation
    if (!name || !phone) {
        showNotification('Please fill in all required fields (Name and Phone).', 'error');
        focusFirstEmptyField();
        return;
    }

    // Phone validation
    const phoneRegex = /^[+]?[\d\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(phone)) {
        showNotification('Please enter a valid phone number.', 'error');
        document.getElementById('phone').focus();
        return;
    }

    // Email validation (if provided)
    if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            document.getElementById('email').focus();
            return;
        }
    }

    // Animate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Sending...</span>';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';



    // Simulate form submission with progress
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += 20;
        submitBtn.innerHTML = `<span>Sending... ${progress}%</span>`;
        
        if (progress >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
                showNotification(`Thank you, ${name}! Your message has been received. We'll contact you soon at ${phone}.`, 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                
                // Reset form focus states
                const formGroups = contactForm.querySelectorAll('.form-group');
                formGroups.forEach(group => group.classList.remove('focused'));
            }, 500);
        }
    }, 300);
}

function focusFirstEmptyField() {
    const requiredFields = contactForm.querySelectorAll('input[required], select[required]');
    for (let field of requiredFields) {
        if (!field.value) {
            field.focus();
            break;
        }
    }
}

// Enhanced Notification System with LIC Colors
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.style.transform = 'translateX(100%)';
        setTimeout(() => existingNotification.remove(), 300);
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;

    // Add to page with animation
    document.body.appendChild(notification);
    
    // Trigger entrance animation
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);

    // Auto remove with exit animation
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Enhanced Modal with LIC Styling
function initializeModal() {
    if (!policyModal || !modalClose) return;

    modalClose.addEventListener('click', function(e) {
        e.preventDefault();
        closePolicyModal();
    });
    
    policyModal.addEventListener('click', function(e) {
        if (e.target === policyModal || e.target.classList.contains('modal-backdrop')) {
            closePolicyModal();
        }
    });

    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !policyModal.classList.contains('hidden')) {
            closePolicyModal();
        }
    });
}

// Enhanced Policy Modal - Global function (Fixed to ensure proper modal display)
window.openPolicyModal = function(index) {
    const policy = policiesData[index];
    if (!policy || !modalBody || !policyModal) return;

    // Ensure modal elements exist
    if (policyModal.classList.contains('hidden')) {
        policyModal.classList.remove('hidden');
    }

    modalBody.innerHTML = `
        <div style="text-align: center; margin-bottom: 2rem;">
            <h2 style="color: ${LIC_COLORS.primaryBlue}; margin-bottom: 0.5rem;">${policy.name}</h2>
            <span class="policy-type" style="background: ${LIC_COLORS.mikadoYellow}; color: ${LIC_COLORS.darkBlue}; padding: 0.5rem 1rem; border-radius: 25px; font-size: 0.9rem; font-weight: bold;">${policy.type}</span>
        </div>
        
        <div style="background: linear-gradient(135deg, ${LIC_COLORS.primaryBlue}, ${LIC_COLORS.lightBlue}); color: white; padding: 1.5rem; border-radius: 12px; margin-bottom: 1.5rem;">
            <h3 style="color: ${LIC_COLORS.mikadoYellow}; margin-bottom: 1rem;">Policy Details</h3>
            <div style="display: grid; gap: 0.8rem;">
                <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid rgba(255,255,255,0.2);">
                    <strong>Plan Number:</strong>
                    <span>${policy.planNumber}</span>
                </div>
                <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid rgba(255,255,255,0.2);">
                    <strong>Entry Age:</strong>
                    <span>${policy.entryAge}</span>
                </div>
                <div style="display: flex; justify-content: space-between; padding: 0.5rem 0;">
                    <strong>Minimum Sum Assured:</strong>
                    <span>${policy.minSumAssured}</span>
                </div>
            </div>
        </div>

        <div style="margin-bottom: 1.5rem;">
            <h3 style="color: ${LIC_COLORS.primaryBlue}; margin-bottom: 1rem;">Key Features</h3>
            <p style="line-height: 1.7; color: #666;">${policy.keyFeatures}</p>
        </div>

        <div style="margin-bottom: 2rem;">
            <h3 style="color: ${LIC_COLORS.primaryBlue}; margin-bottom: 1rem;">Who Should Consider This Policy?</h3>
            <p style="line-height: 1.7; color: #666;">${getPolicySuitability(policy.type)}</p>
        </div>

        <div style="text-align: center; display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <button class="btn btn--primary btn--lg cta-button" onclick="scrollToSection('contact'); closePolicyModal();" style="background: ${LIC_COLORS.mikadoYellow}; color: ${LIC_COLORS.darkBlue};">
                <span>Get Free Consultation</span>
                <i class="btn-icon">→</i>
            </button>
            <button class="btn btn--outline btn--lg" onclick="closePolicyModal();" style="border-color: ${LIC_COLORS.primaryBlue}; color: ${LIC_COLORS.primaryBlue};">
                <span>Close</span>
            </button>
        </div>
    `;

    // Ensure modal is visible
    policyModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Add entrance animation
    const modalContent = policyModal.querySelector('.modal-content');
    if (modalContent) {
        modalContent.style.transform = 'scale(0.9)';
        modalContent.style.opacity = '0';
        
        setTimeout(() => {
            modalContent.style.transform = 'scale(1)';
            modalContent.style.opacity = '1';
        }, 10);
    }
}

// Close Policy Modal - Global function (Fixed to ensure proper modal hiding)
window.closePolicyModal = function() {
    if (!policyModal) return;
    
    const modalContent = policyModal.querySelector('.modal-content');
    if (modalContent) {
        modalContent.style.transform = 'scale(0.9)';
        modalContent.style.opacity = '0';
    }
    
    setTimeout(() => {
        policyModal.classList.add('hidden');
        policyModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Get Policy Suitability Text
function getPolicySuitability(type) {
    const suitability = {
        'Term Insurance': 'Ideal for young professionals and families looking for maximum life coverage at affordable premiums. Perfect for those with financial dependents and outstanding loans.',
        'Whole Life': 'Suitable for individuals seeking lifelong protection with guaranteed returns. Great for estate planning and long-term wealth creation.',
        'Endowment': 'Perfect for those who want a combination of insurance protection and guaranteed savings. Ideal for meeting specific financial goals like children\'s education or marriage.',
        'ULIP': 'Best for investors comfortable with market risks who want insurance coverage along with wealth creation through equity markets.',
        'Pension Plan': 'Designed for individuals planning for retirement. Ideal for building a corpus for post-retirement financial security.'
    };
    
    return suitability[type] || 'Consult with our expert to understand if this policy suits your financial goals and risk appetite.';
}

// Enhanced Smooth Scrolling with Color Transitions
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

// Enhanced Scroll to Section - Global function
window.scrollToSection = function(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const sectionTop = section.offsetTop - headerHeight - 20;
        
        // Add loading effect during scroll
        if (!isScrolling) {
            isScrolling = true;
            document.body.style.cursor = 'wait';
            
            window.scrollTo({
                top: sectionTop,
                behavior: 'smooth'
            });
            
            // Reset cursor after scroll
            setTimeout(() => {
                isScrolling = false;
                document.body.style.cursor = 'default';
            }, 1000);
        }
        
        // Close mobile menu if open
        closeMobileMenu();
        
        // Highlight target section temporarily
        section.style.boxShadow = `0 0 20px ${LIC_COLORS.mikadoYellow}40`;
        setTimeout(() => {
            section.style.boxShadow = 'none';
        }, 2000);
    }
}

// Enhanced Header Effects with LIC Colors
function initializeHeaderEffects() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        // Header background transition
        if (currentScrollY > 100) {
            header.classList.add('scrolled');
            header.style.background = `linear-gradient(135deg, ${LIC_COLORS.primaryBlue}f0, ${LIC_COLORS.darkBlue}f0)`;
        } else {
            header.classList.remove('scrolled');
            header.style.background = `linear-gradient(135deg, ${LIC_COLORS.primaryBlue}, ${LIC_COLORS.darkBlue})`;
        }

        // Hide/show header on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
}

// Counter Animations with LIC Colors
function initializeCounterAnimations() {
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };

    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                animateCounters();
                countersAnimated = true;
            }
        });
    }, observerOptions);

    // Observe both hero stats and about stats
    const heroStats = document.querySelector('.hero-stats');
    const aboutStats = document.querySelector('.about-stats');
    
    if (heroStats) counterObserver.observe(heroStats);
    if (aboutStats) counterObserver.observe(aboutStats);
}

function animateCounters() {
    const counters = document.querySelectorAll('.counter, .stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                
                // Add color animation
                counter.style.color = LIC_COLORS.mikadoYellow;
                counter.style.textShadow = `0 0 10px ${LIC_COLORS.mikadoYellow}40`;
                
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
                // Reset to original color
                setTimeout(() => {
                    counter.style.color = '';
                    counter.style.textShadow = '';
                }, 500);
            }
        };
        
        updateCounter();
    });
}

// Enhanced Scroll Animations with LIC Colors
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add LIC color accent on reveal
                entry.target.style.borderLeft = `4px solid ${LIC_COLORS.mikadoYellow}`;
                setTimeout(() => {
                    entry.target.style.borderLeft = '';
                }, 1000);
            }
        });
    }, observerOptions);

    // Observe cards and sections for animation
    setTimeout(() => {
        const animatedElements = document.querySelectorAll('.service-card, .policy-card, .benefit-card, .stat-card, .credential-item, .info-card');
        
        animatedElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s, border-left 0.3s ease`;
            scrollObserver.observe(element);
        });
    }, 100);
}

// Interactive Elements Enhancement
function initializeInteractiveElements() {
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click ripple effect
    const interactiveElements = document.querySelectorAll('.btn, .service-card, .benefit-card');
    interactiveElements.forEach(element => {
        element.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });

    // Add floating animation to hero elements
    const heroElements = document.querySelectorAll('.hero-badge, .hero-stat');
    heroElements.forEach((element, index) => {
        element.style.animation = `float 3s ease-in-out ${index * 0.5}s infinite`;
    });
}

// Create Ripple Effect with LIC Colors
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: radial-gradient(circle, ${LIC_COLORS.mikadoYellow}40 0%, transparent 70%);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 1;
    `;
    
    // Add ripple animation keyframes if not already added
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Enhanced Navigation Link Highlighting
function initializeNavLinkHighlighting() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
                link.style.background = `rgba(251, 199, 7, 0.2)`;
                link.style.color = LIC_COLORS.mikadoYellow;
            } else {
                link.style.background = '';
                link.style.color = '';
            }
        });
    });
}

// Initialize all enhanced features
document.addEventListener('DOMContentLoaded', function() {
    // Small delay to ensure all elements are loaded
    setTimeout(() => {
        initializeNavLinkHighlighting();
    }, 500);
});

// Add custom CSS animations for floating effect
const floatingAnimation = `
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
`;

// Add the animation to the document
if (!document.querySelector('#floating-animation')) {
    const style = document.createElement('style');
    style.id = 'floating-animation';
    style.textContent = floatingAnimation;
    document.head.appendChild(style);
}

// Performance Optimization: Throttled Scroll Events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll-heavy functions
window.addEventListener('scroll', throttle(function() {
    // Any additional scroll-based functionality can be added here
}, 100));

// Add completion message
console.log('LIC Consultant Website with Interactive LIC Colors - Fully Loaded! 🎉');
console.log('Colors Used:', LIC_COLORS);