// About Page Interactive Features

class AboutPageAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.createParticles();
        this.setupScrollProgress();
        this.setupIntersectionObserver();
        this.setupCounterAnimation();
        this.setupSkillBars();
        this.setup3DCardEffect();
        this.setupScrollAnimations();
    }

    // Create floating particles
    createParticles() {
        const particlesContainer = document.querySelector('.particles-container');
        if (!particlesContainer) return;

        // Clear any existing particles first
        particlesContainer.innerHTML = '';

        const particleCount = 60;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Spread particles across the width
            particle.style.left = (i * (100 / particleCount)) + (Math.random() * 2) + '%';
            
            // Stagger animation delays for continuous effect
            particle.style.animationDelay = (i * 0.3) + 's';
            
            // Vary animation duration
            particle.style.animationDuration = (12 + (i % 8)) + 's';
            
            // Random size for depth effect
            const size = 2 + (i % 4);
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            particlesContainer.appendChild(particle);
        }
    }

    // Scroll progress bar
    setupScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }

    // Intersection Observer for animations
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, observerOptions);

        // Observe timeline items
        document.querySelectorAll('.timeline-item').forEach(item => {
            observer.observe(item);
        });

        // Observe skill items
        document.querySelectorAll('.skill-item').forEach(item => {
            observer.observe(item);
        });

        // Observe stat boxes
        document.querySelectorAll('.stat-box').forEach(item => {
            observer.observe(item);
        });
    }

    // Animated counter for statistics
    setupCounterAnimation() {
        const counters = document.querySelectorAll('.stat-number');
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current) + (counter.getAttribute('data-suffix') || '');
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + (counter.getAttribute('data-suffix') || '');
                }
            };

            updateCounter();
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    animateCounter(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    // Skill bars animation
    setupSkillBars() {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progress = entry.target.querySelector('.skill-progress');
                    const percentage = progress.getAttribute('data-percentage');
                    progress.style.setProperty('--skill-width', percentage + '%');
                    entry.target.classList.add('animate');
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.skill-item').forEach(item => {
            skillObserver.observe(item);
        });
    }

    // 3D card tilt effect
    setup3DCardEffect() {
        const card = document.querySelector('.profile-card-3d');
        if (!card) return;

        const inner = card.querySelector('.profile-card-inner');
        if (!inner) return;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation based on mouse position
            const rotateX = ((y - centerY) / centerY) * 15; // Max 15 degrees
            const rotateY = ((centerX - x) / centerX) * 15; // Max 15 degrees
            
            // Apply 3D transform with smooth transition
            inner.style.transform = `perspective(1500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });

        card.addEventListener('mouseleave', () => {
            // Reset to default state
            inner.style.transform = 'perspective(1500px) rotateX(0) rotateY(0) translateZ(0)';
        });
    }

    // Scroll-triggered animations
    setupScrollAnimations() {
        const fadeElements = document.querySelectorAll('.fade-in-up');
        
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        fadeElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            fadeObserver.observe(element);
        });
    }
}

// Floating Action Button
class FloatingActionButton {
    constructor() {
        this.createFAB();
    }

    createFAB() {
        const fabContainer = document.createElement('div');
        fabContainer.className = 'fab-container';
        
        const fabButton = document.createElement('button');
        fabButton.className = 'fab-button';
        fabButton.innerHTML = '↑';
        fabButton.setAttribute('aria-label', 'Scroll to top');
        
        fabButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Show/hide based on scroll position
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                fabContainer.style.opacity = '1';
                fabContainer.style.pointerEvents = 'auto';
            } else {
                fabContainer.style.opacity = '0';
                fabContainer.style.pointerEvents = 'none';
            }
        });

        fabContainer.style.opacity = '0';
        fabContainer.style.transition = 'opacity 0.3s ease';
        fabContainer.style.pointerEvents = 'none';

        fabContainer.appendChild(fabButton);
        document.body.appendChild(fabContainer);
    }
}

// Tech card interactions
class TechStackInteractions {
    constructor() {
        this.setupTechCards();
    }

    setupTechCards() {
        const techCards = document.querySelectorAll('.tech-card');
        
        techCards.forEach(card => {
            card.addEventListener('click', () => {
                // Add a pulse animation on click
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = '';
                }, 10);
                
                // Create ripple effect
                this.createRipple(card, event);
            });
        });
    }

    createRipple(element, event) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(99, 102, 241, 0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple-effect 0.6s ease-out';
        ripple.style.pointerEvents = 'none';

        element.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }
}

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-effect {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new AboutPageAnimations();
    new FloatingActionButton();
    new TechStackInteractions();
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Activate special effect
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// Add rainbow animation
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);
