// UI Effects Library - Again Wise
// Advanced interactions and visual effects

class UIEffects {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollReveal();
        this.setupCounterAnimations();
        this.setupMagneticButtons();
        this.setupCursorTrail();
        this.setupParallax();
        this.setupTypingEffect();
    }

    // Scroll Reveal Animation
    setupScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal');

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // Animated Counter
    setupCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number');

        const animateCounter = (element) => {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    element.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    element.textContent = target.toLocaleString();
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

    // Magnetic Button Effect
    setupMagneticButtons() {
        const magneticButtons = document.querySelectorAll('.magnetic-btn');

        magneticButtons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0) scale(1)';
            });
        });
    }

    // Cursor Trail Effect
    setupCursorTrail() {
        if (window.innerWidth < 768) return; // Skip on mobile

        let lastX = 0, lastY = 0;
        let throttle = false;

        document.addEventListener('mousemove', (e) => {
            if (throttle) return;
            throttle = true;

            setTimeout(() => {
                throttle = false;
            }, 50);

            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.left = e.clientX + 'px';
            trail.style.top = e.clientY + 'px';
            document.body.appendChild(trail);

            setTimeout(() => trail.remove(), 1000);
        });
    }

    // Parallax Effect
    setupParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;

            parallaxElements.forEach(element => {
                const speed = element.getAttribute('data-parallax') || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // Typing Effect
    setupTypingEffect() {
        const typingElements = document.querySelectorAll('[data-typing]');

        typingElements.forEach(element => {
            const text = element.getAttribute('data-typing');
            const speed = parseInt(element.getAttribute('data-typing-speed')) || 100;
            let index = 0;

            element.textContent = '';

            const type = () => {
                if (index < text.length) {
                    element.textContent += text.charAt(index);
                    index++;
                    setTimeout(type, speed);
                }
            };

            // Start typing when element is visible
            const typingObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !element.classList.contains('typed')) {
                        element.classList.add('typed');
                        type();
                    }
                });
            }, { threshold: 0.5 });

            typingObserver.observe(element);
        });
    }

    // Card Tilt Effect (3D)
    static setupCardTilt(card) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    }

    // Stagger Animation
    static staggerAnimation(elements, delay = 100) {
        elements.forEach((element, index) => {
            element.style.animationDelay = `${index * delay}ms`;
            element.classList.add('stagger-item');
        });
    }

    // Smooth Scroll to Element
    static scrollToElement(elementId, offset = 80) {
        const element = document.getElementById(elementId);
        if (element) {
            const top = element.offsetTop - offset;
            window.scrollTo({
                top: top,
                behavior: 'smooth'
            });
        }
    }

    // Add Glow on Scroll
    static addGlowOnScroll(element, threshold = 100) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > threshold) {
                element.classList.add('neon-glow');
            } else {
                element.classList.remove('neon-glow');
            }
        });
    }
}

// Initialize UI Effects
document.addEventListener('DOMContentLoaded', () => {
    const uiEffects = new UIEffects();

    // Setup card tilt for service cards
    document.querySelectorAll('.service-card').forEach(card => {
        UIEffects.setupCardTilt(card);
    });

    // Stagger service cards
    const serviceCards = document.querySelectorAll('.service-card');
    UIEffects.staggerAnimation(serviceCards, 150);

    // Add glow to navbar on scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        UIEffects.addGlowOnScroll(navbar, 50);
    }

    console.log('%c✨ UI Effects Loaded', 'color: #00f3ff; font-size: 16px; font-weight: bold;');
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UIEffects;
}
