/**
 * JCOET Premium Animations
 * Version: 1.0
 * Description: Sophisticated animations and microinteractions
 */

(function() {
    'use strict';

    // ========================================
    // ANIMATED COUNTERS
    // ========================================
    const AnimatedCounters = {
        init() {
            const counters = document.querySelectorAll('[data-count]');
            if (counters.length === 0) return;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            counters.forEach(counter => observer.observe(counter));
        },

        animateCounter(element) {
            const target = parseInt(element.getAttribute('data-count'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    element.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    element.textContent = target;
                }
            };

            updateCounter();
        }
    };

    // ========================================
    // PARALLAX EFFECTS
    // ========================================
    const ParallaxEffects = {
        init() {
            this.elements = document.querySelectorAll('[data-parallax]');
            if (this.elements.length === 0) return;

            window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });
        },

        handleScroll() {
            const scrolled = window.pageYOffset;

            this.elements.forEach(element => {
                const speed = element.getAttribute('data-parallax') || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        }
    };

    // ========================================
    // MAGNETIC BUTTONS
    // ========================================
    const MagneticButtons = {
        init() {
            const buttons = document.querySelectorAll('.btn, .faculty-card');
            
            buttons.forEach(button => {
                button.addEventListener('mousemove', this.handleMouseMove.bind(this));
                button.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
            });
        },

        handleMouseMove(e) {
            const button = e.currentTarget;
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const moveX = x * 0.1;
            const moveY = y * 0.1;

            button.style.transform = `translate(${moveX}px, ${moveY}px)`;
        },

        handleMouseLeave(e) {
            const button = e.currentTarget;
            button.style.transform = '';
        }
    };

    // ========================================
    // SMOOTH REVEAL ANIMATIONS
    // ========================================
    const SmoothReveal = {
        init() {
            const elements = document.querySelectorAll('[data-reveal]');
            if (elements.length === 0) return;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('revealed');
                        }, index * 100);
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            elements.forEach(element => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                element.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
                observer.observe(element);
            });
        }
    };

    // Add revealed class styles
    const style = document.createElement('style');
    style.textContent = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // ========================================
    // CURSOR GLOW EFFECT
    // ========================================
    const CursorGlow = {
        init() {
            // Only on desktop
            if (window.innerWidth < 1024) return;

            this.cursor = document.createElement('div');
            this.cursor.className = 'cursor-glow';
            this.cursor.style.cssText = `
                position: fixed;
                width: 400px;
                height: 400px;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(15, 118, 110, 0.15) 0%, transparent 70%);
                pointer-events: none;
                z-index: 9999;
                transform: translate(-50%, -50%);
                transition: opacity 0.3s;
                opacity: 0;
            `;
            document.body.appendChild(this.cursor);

            document.addEventListener('mousemove', this.handleMouseMove.bind(this));
            document.addEventListener('mouseenter', () => this.cursor.style.opacity = '1');
            document.addEventListener('mouseleave', () => this.cursor.style.opacity = '0');
        },

        handleMouseMove(e) {
            requestAnimationFrame(() => {
                this.cursor.style.left = e.clientX + 'px';
                this.cursor.style.top = e.clientY + 'px';
            });
        }
    };

    // ========================================
    // FLOATING ELEMENTS
    // ========================================
    const FloatingElements = {
        init() {
            const elements = document.querySelectorAll('[data-float]');
            
            elements.forEach((element, index) => {
                const delay = index * 0.5;
                const duration = 3 + (index % 3);
                
                element.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
            });
        }
    };

    // ========================================
    // GRADIENT ANIMATION
    // ========================================
    const GradientAnimation = {
        init() {
            const gradients = document.querySelectorAll('[data-gradient-animate]');
            
            gradients.forEach(element => {
                element.style.backgroundSize = '200% 200%';
                element.style.animation = 'gradientShift 15s ease infinite';
            });
        }
    };

    // ========================================
    // STAGGER FADE IN
    // ========================================
    const StaggerFadeIn = {
        init() {
            const containers = document.querySelectorAll('[data-stagger]');
            
            containers.forEach(container => {
                const children = container.children;
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            Array.from(children).forEach((child, index) => {
                                setTimeout(() => {
                                    child.style.opacity = '1';
                                    child.style.transform = 'translateY(0)';
                                }, index * 100);
                            });
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.2 });

                Array.from(children).forEach(child => {
                    child.style.opacity = '0';
                    child.style.transform = 'translateY(20px)';
                    child.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
                });

                observer.observe(container);
            });
        }
    };

    // ========================================
    // IMAGE LAZY LOAD WITH FADE
    // ========================================
    const LazyLoadImages = {
        init() {
            const images = document.querySelectorAll('img[data-src]');
            
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.style.opacity = '0';
                        img.style.transition = 'opacity 0.6s ease-in-out';
                        
                        img.src = img.dataset.src;
                        img.onload = () => {
                            img.style.opacity = '1';
                            img.removeAttribute('data-src');
                        };
                        
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        }
    };

    // ========================================
    // SCROLL PROGRESS INDICATOR
    // ========================================
    const ScrollProgress = {
        init() {
            const progressBar = document.createElement('div');
            progressBar.className = 'scroll-progress';
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                height: 3px;
                background: linear-gradient(90deg, #0f766e 0%, #d97706 100%);
                z-index: 10000;
                transform-origin: left;
                transform: scaleX(0);
                transition: transform 0.1s ease-out;
            `;
            document.body.appendChild(progressBar);

            window.addEventListener('scroll', () => {
                const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
                const scrolled = (window.pageYOffset / windowHeight);
                progressBar.style.transform = `scaleX(${scrolled})`;
            }, { passive: true });
        }
    };

    // ========================================
    // RIPPLE EFFECT ON CLICK
    // ========================================
    const RippleEffect = {
        init() {
            const elements = document.querySelectorAll('.btn, .card');
            
            elements.forEach(element => {
                element.addEventListener('click', this.createRipple.bind(this));
            });
        },

        createRipple(e) {
            const button = e.currentTarget;
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;

            const style = document.createElement('style');
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
            `;
            if (!document.querySelector('style[data-ripple]')) {
                style.setAttribute('data-ripple', '');
                document.head.appendChild(style);
            }

            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        }
    };

    // ========================================
    // SMOOTH SCROLL TO ANCHOR
    // ========================================
    const SmoothScrollAnchors = {
        init() {
            const links = document.querySelectorAll('a[href^="#"]');
            
            links.forEach(link => {
                link.addEventListener('click', (e) => {
                    const href = link.getAttribute('href');
                    if (href === '#') return;
                    
                    const target = document.querySelector(href);
                    if (target) {
                        e.preventDefault();
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        }
    };

    // ========================================
    // INITIALIZATION
    // ========================================
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initializeAnimations);
        } else {
            initializeAnimations();
        }
    }

    function initializeAnimations() {
        console.log('🎨 Premium Animations: Initializing...');
        
        AnimatedCounters.init();
        ParallaxEffects.init();
        MagneticButtons.init();
        SmoothReveal.init();
        CursorGlow.init();
        FloatingElements.init();
        GradientAnimation.init();
        StaggerFadeIn.init();
        LazyLoadImages.init();
        ScrollProgress.init();
        RippleEffect.init();
        SmoothScrollAnchors.init();
        
        console.log('✅ Premium Animations: Initialized');
    }

    // Start the application
    init();

    // Export for external use
    window.PremiumAnimations = {
        AnimatedCounters,
        ParallaxEffects,
        MagneticButtons,
        SmoothReveal,
        CursorGlow,
        FloatingElements,
        GradientAnimation,
        StaggerFadeIn,
        LazyLoadImages,
        ScrollProgress,
        RippleEffect,
        SmoothScrollAnchors
    };

})();
