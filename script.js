// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbar();
    initNinjaStars();
    initAnimations();
    initBackToTop();
    initFormValidation();
    initServiceCards();
    initSocialCards();
    
    // Add scroll event listener for navbar and back-to-top button
    window.addEventListener('scroll', handleScroll);
    
    // Initial check for scroll position
    handleScroll();
    
    console.log("Accurate Cyber Defense website initialized successfully!");
});

// Navbar functionality
function initNavbar() {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-bars');
            this.querySelector('i').classList.toggle('fa-times');
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            if (navToggle.querySelector('i').classList.contains('fa-times')) {
                navToggle.querySelector('i').classList.remove('fa-times');
                navToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });
    
    // Highlight active nav link based on scroll position
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').substring(1) === current) {
                item.classList.add('active');
            }
        });
    });
}

// Ninja Star Animation
function initNinjaStars() {
    const container = document.getElementById('ninjaStarContainer');
    const starCount = 15; // Number of ninja stars
    
    for (let i = 0; i < starCount; i++) {
        createNinjaStar(container);
    }
    
    // Create new ninja stars periodically
    setInterval(() => {
        if (document.querySelectorAll('.ninja-star').length < starCount) {
            createNinjaStar(container);
        }
    }, 2000);
}

function createNinjaStar(container) {
    const star = document.createElement('div');
    star.className = 'ninja-star';
    
    // Random position
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * window.innerHeight;
    
    // Random movement direction and distance
    const angle = Math.random() * Math.PI * 2;
    const distance = 100 + Math.random() * 300;
    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;
    
    // Random size and rotation speed
    const size = 10 + Math.random() * 20;
    const duration = 3 + Math.random() * 7;
    
    // Set initial position and properties
    star.style.left = `${startX}px`;
    star.style.top = `${startY}px`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.setProperty('--move-x', `${moveX}px`);
    star.style.setProperty('--move-y', `${moveY}px`);
    
    // Apply random color variation
    const hue = 270 + Math.random() * 40; // Purple to blue range
    star.style.background = `linear-gradient(45deg, hsl(${hue}, 80%, 60%), hsl(${hue + 20}, 80%, 60%))`;
    
    // Add animation
    star.style.animation = `ninjaStarMove ${duration}s linear forwards`;
    
    container.appendChild(star);
    
    // Remove star after animation completes
    setTimeout(() => {
        if (star.parentNode === container) {
            container.removeChild(star);
        }
    }, duration * 1000);
}

// Initialize animations on scroll
function initAnimations() {
    const animatedElements = document.querySelectorAll('.feature-card, .service-card, .social-card, .info-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
    
    // Animate hero title lines
    const titleLines = document.querySelectorAll('.title-line');
    titleLines.forEach((line, index) => {
        line.style.opacity = '0';
        line.style.transform = 'translateY(30px)';
        line.style.transition = `opacity 0.8s ease ${index * 0.2}s, transform 0.8s ease ${index * 0.2}s`;
        
        setTimeout(() => {
            line.style.opacity = '1';
            line.style.transform = 'translateY(0)';
        }, 500 + index * 200);
    });
    
    // Animate hero subtitle
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        heroSubtitle.style.opacity = '0';
        heroSubtitle.style.transform = 'translateY(20px)';
        heroSubtitle.style.transition = 'opacity 0.8s ease 0.8s, transform 0.8s ease 0.8s';
        
        setTimeout(() => {
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 1300);
    }
}

// Back to Top button functionality
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Handle scroll events
function handleScroll() {
    const navbar = document.querySelector('.navbar');
    const backToTopBtn = document.getElementById('backToTop');
    
    // Navbar background on scroll
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 12, 41, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 12, 41, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    }
    
    // Show/hide back to top button
    if (backToTopBtn) {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
}

// Form validation
function initFormValidation() {
    const contactForm = document.querySelector('.contact-form');
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            const name = this.querySelector('input[name="name"]');
            const email = this.querySelector('input[name="email"]');
            const message = this.querySelector('textarea[name="message"]');
            
            let isValid = true;
            
            // Reset error states
            [name, email, message].forEach(field => {
                field.style.borderColor = '';
            });
            
            // Validate name
            if (!name.value.trim()) {
                name.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value)) {
                email.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validate message
            if (!message.value.trim()) {
                message.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    alert('Thank you for your message! We will contact you soon.');
                    this.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            }
        });
    }
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[name="email"]');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!email.value.trim() || !emailRegex.test(email.value)) {
                email.style.borderColor = 'var(--danger-color)';
                return;
            }
            
            // Show success message
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Subscribing...';
            submitBtn.disabled = true;
            
            // Simulate subscription
            setTimeout(() => {
                alert('Thank you for subscribing to our security newsletter!');
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
}

// Service cards interaction
function initServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.service-icon');
            icon.style.transform = 'scale(1.1) rotate(10deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.service-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Social cards interaction
function initSocialCards() {
    const socialCards = document.querySelectorAll('.social-card');
    
    socialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.social-icon');
            icon.style.transform = 'scale(1.2) rotate(15deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.social-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Cyber cube animation
function initCyberCube() {
    const cube = document.querySelector('.cyber-cube');
    if (!cube) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let cubeX = 0;
    let cubeY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    });
    
    function animateCube() {
        // Smooth follow mouse
        cubeX += (mouseX * 30 - cubeX) * 0.05;
        cubeY += (mouseY * 30 - cubeY) * 0.05;
        
        cube.style.transform = `rotateX(${-20 - cubeY}deg) rotateY(${cubeX}deg)`;
        
        requestAnimationFrame(animateCube);
    }
    
    animateCube();
}

// Initialize cyber cube animation when page is fully loaded
window.addEventListener('load', initCyberCube);

// Add floating animation to hero shield
function initFloatingShield() {
    const shieldCenter = document.querySelector('.shield-center');
    if (shieldCenter) {
        shieldCenter.style.animation = 'pulse 3s infinite alternate, float 6s ease-in-out infinite';
    }
}

// Initialize floating shield
window.addEventListener('load', initFloatingShield);