/**
 * JCOET Professional Website JavaScript
 * Version: 2.0
 * Description: Modern, modular, production-ready JavaScript
 */

(function() {
    'use strict';

    // ========================================
    // 1. UTILITY FUNCTIONS
    // ========================================
    
    const utils = {
        // Debounce function for performance
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        // Throttle function for scroll events
        throttle(func, limit) {
            let inThrottle;
            return function(...args) {
                if (!inThrottle) {
                    func.apply(this, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },

        // Check if element is in viewport
        isInViewport(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        },

        // Smooth scroll to element
        scrollToElement(element, offset = 0) {
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    // ========================================
    // 2. HEADER & NAVIGATION
    // ========================================
    
    const Navigation = {
        init() {
            this.header = document.getElementById('site-header');
            this.menuToggle = document.getElementById('menu-toggle');
            this.navMain = document.getElementById('nav-main');
            this.dropdownToggles = document.querySelectorAll('.dropdown-toggle');
            
            if (this.header) {
                this.setupScrollBehavior();
            }
            
            if (this.menuToggle && this.navMain) {
                this.setupMobileMenu();
            }
            
            if (this.dropdownToggles.length > 0) {
                this.setupDropdowns();
            }
            
            this.setupActiveLinks();
        },

        setupScrollBehavior() {
            const handleScroll = utils.throttle(() => {
                if (window.scrollY > 100) {
                    this.header.classList.add('is-scrolled');
                } else {
                    this.header.classList.remove('is-scrolled');
                }
            }, 100);

            window.addEventListener('scroll', handleScroll);
        },

        setupMobileMenu() {
            this.menuToggle.addEventListener('click', () => {
                const isExpanded = this.menuToggle.getAttribute('aria-expanded') === 'true';
                this.menuToggle.setAttribute('aria-expanded', !isExpanded);
                this.navMain.classList.toggle('is-open');
                document.body.classList.toggle('menu-open');
                
                // Change icon
                const icon = this.menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.toggle('fa-bars');
                    icon.classList.toggle('fa-times');
                }
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!this.navMain.contains(e.target) && !this.menuToggle.contains(e.target)) {
                    this.menuToggle.setAttribute('aria-expanded', 'false');
                    this.navMain.classList.remove('is-open');
                    document.body.classList.remove('menu-open');
                    
                    const icon = this.menuToggle.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });

            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.navMain.classList.contains('is-open')) {
                    this.menuToggle.click();
                }
            });
        },

        setupDropdowns() {
            this.dropdownToggles.forEach(toggle => {
                toggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
                    
                    // Close all other dropdowns
                    this.dropdownToggles.forEach(t => {
                        if (t !== toggle) {
                            t.setAttribute('aria-expanded', 'false');
                            t.classList.remove('active');
                            const menu = t.nextElementSibling;
                            if (menu) menu.classList.remove('active');
                        }
                    });
                    
                    // Toggle current dropdown
                    toggle.setAttribute('aria-expanded', !isExpanded);
                    toggle.classList.toggle('active');
                    const menu = toggle.nextElementSibling;
                    if (menu) menu.classList.toggle('active');
                });
            });

            // Close dropdowns when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.menu-item')) {
                    this.dropdownToggles.forEach(toggle => {
                        toggle.setAttribute('aria-expanded', 'false');
                        toggle.classList.remove('active');
                        const menu = toggle.nextElementSibling;
                        if (menu) menu.classList.remove('active');
                    });
                }
            });
        },

        setupActiveLinks() {
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            const links = document.querySelectorAll('.menu a[data-page]');
            
            links.forEach(link => {
                const linkPage = link.getAttribute('href');
                if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
                    link.classList.add('active');
                }
            });
        }
    };

    // ========================================
    // 3. FORMS
    // ========================================
    
    const Forms = {
        init() {
            this.forms = document.querySelectorAll('form[data-validate]');
            if (this.forms.length > 0) {
                this.setupValidation();
            }
        },

        setupValidation() {
            this.forms.forEach(form => {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    
                    if (this.validateForm(form)) {
                        this.handleSubmit(form);
                    }
                });

                // Real-time validation
                const inputs = form.querySelectorAll('input, select, textarea');
                inputs.forEach(input => {
                    input.addEventListener('blur', () => {
                        this.validateField(input);
                    });
                });
            });
        },

        validateForm(form) {
            let isValid = true;
            const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
            
            inputs.forEach(input => {
                if (!this.validateField(input)) {
                    isValid = false;
                }
            });
            
            return isValid;
        },

        validateField(field) {
            const value = field.value.trim();
            let isValid = true;
            let errorMessage = '';

            // Remove previous error
            this.removeError(field);

            // Required validation
            if (field.hasAttribute('required') && !value) {
                isValid = false;
                errorMessage = 'This field is required';
            }

            // Email validation
            if (field.type === 'email' && value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email address';
                }
            }

            // Phone validation
            if (field.type === 'tel' && value) {
                const phoneRegex = /^[0-9]{10}$/;
                if (!phoneRegex.test(value.replace(/\D/g, ''))) {
                    isValid = false;
                    errorMessage = 'Please enter a valid 10-digit phone number';
                }
            }

            if (!isValid) {
                this.showError(field, errorMessage);
            }

            return isValid;
        },

        showError(field, message) {
            field.classList.add('error');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = message;
            errorDiv.style.color = 'var(--color-error)';
            errorDiv.style.fontSize = 'var(--text-sm)';
            errorDiv.style.marginTop = 'var(--space-1)';
            field.parentNode.appendChild(errorDiv);
        },

        removeError(field) {
            field.classList.remove('error');
            const errorDiv = field.parentNode.querySelector('.error-message');
            if (errorDiv) {
                errorDiv.remove();
            }
        },

        async handleSubmit(form) {
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            
            // Collect form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            try {
                // TODO: Replace with actual API endpoint
                // const response = await fetch('/api/submit', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify(data)
                // });
                
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // Show success message
                this.showNotification('Thank you! Your submission has been received.', 'success');
                form.reset();
                
            } catch (error) {
                this.showNotification('Sorry, something went wrong. Please try again.', 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        },

        showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: var(--space-4) var(--space-6);
                background: ${type === 'success' ? 'var(--color-success)' : 'var(--color-error)'};
                color: white;
                border-radius: var(--radius-md);
                box-shadow: var(--shadow-xl);
                z-index: var(--z-tooltip);
                animation: slideInRight 0.3s ease-out;
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.3s ease-out';
                setTimeout(() => notification.remove(), 300);
            }, 5000);
        }
    };

    // ========================================
    // 4. ANIMATIONS
    // ========================================
    
    const Animations = {
        init() {
            this.observeElements();
        },

        observeElements() {
            const elements = document.querySelectorAll('[data-animate]');
            
            if ('IntersectionObserver' in window) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            observer.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                });

                elements.forEach(el => observer.observe(el));
            } else {
                // Fallback for browsers without IntersectionObserver
                elements.forEach(el => el.classList.add('is-visible'));
            }
        }
    };

    // ========================================
    // 5. ACCESSIBILITY
    // ========================================
    
    const Accessibility = {
        init() {
            this.setupKeyboardNavigation();
            this.setupSkipLinks();
        },

        setupKeyboardNavigation() {
            // Trap focus in modals
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    const modal = document.querySelector('.modal.is-open');
                    if (modal) {
                        this.trapFocus(e, modal);
                    }
                }
            });
        },

        trapFocus(e, container) {
            const focusableElements = container.querySelectorAll(
                'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled])'
            );
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        },

        setupSkipLinks() {
            const skipLink = document.querySelector('.skip-link');
            if (skipLink) {
                skipLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    const target = document.querySelector(skipLink.getAttribute('href'));
                    if (target) {
                        target.setAttribute('tabindex', '-1');
                        target.focus();
                    }
                });
            }
        }
    };

    // ========================================
    // 6. PERFORMANCE
    // ========================================
    
    const Performance = {
        init() {
            this.lazyLoadImages();
        },

        lazyLoadImages() {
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
                // Fallback: load all images immediately
                images.forEach(img => {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                });
            }
        }
    };

    // ========================================
    // 7. FACULTY MANAGEMENT SYSTEM
    // ========================================
    
    const FacultyManager = {
        allFaculty: [],
        filteredFaculty: [],
        
        init() {
            console.log('🔷 FacultyManager: Initializing...');
            this.facultyGrid = document.getElementById('faculty-grid');
            this.searchInput = document.getElementById('faculty-search');
            this.departmentFilter = document.getElementById('department-filter');
            this.noMessageEl = document.getElementById('no-faculty-message');
            
            console.log('🔷 FacultyManager: DOM Elements found:', {
                gridFound: !!this.facultyGrid,
                searchFound: !!this.searchInput,
                filterFound: !!this.departmentFilter,
                messageFound: !!this.noMessageEl
            });
            
            // Only initialize if we're on the academics page
            if (!this.facultyGrid) {
                console.log('🔷 FacultyManager: Not on academics page, skipping initialization');
                return;
            }
            
            this.loadFacultyData();
            this.setupEventListeners();
        },
        
        async loadFacultyData() {
            try {
                console.log('🔷 FacultyManager: Loading faculty data from data/faculty.json...');
                const response = await fetch('data/faculty.json');
                
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                
                const data = await response.json();
                console.log('🔷 FacultyManager: Raw JSON received:', data);
                console.log('🔷 FacultyManager: Faculty array exists:', !!data.faculty);
                console.log('🔷 FacultyManager: Faculty array length:', data.faculty ? data.faculty.length : 0);
                
                this.allFaculty = data.faculty || [];
                console.log(`🔷 FacultyManager: Loaded ${this.allFaculty.length} faculty members`);
                console.log('🔷 FacultyManager: Faculty sample:', this.allFaculty[0]);
                console.log('🔷 FacultyManager: All faculty:', this.allFaculty);
                
                // Set filteredFaculty for subsequent filtering operations
                this.filteredFaculty = [...this.allFaculty];
                console.log('🔷 FacultyManager: Filtered faculty set to:', this.filteredFaculty.length);
                
                // Initial render of all faculty, bypassing filters for the first display
                this.renderFaculty();
                console.log('✅ FacultyManager: Initial rendering complete');
            } catch (error) {
                console.error('❌ FacultyManager Error loading faculty data:', error);
                console.error('❌ Error details:', {
                    message: error.message,
                    stack: error.stack
                });
                this.showEmptyState('Failed to load faculty data');
            }
        },
        
        setupEventListeners() {
            if (this.searchInput) {
                this.searchInput.addEventListener('input', utils.debounce(() => {
                    this.applyFilters();
                }, 300));
            }
            
            if (this.departmentFilter) {
                this.departmentFilter.addEventListener('change', () => {
                    this.applyFilters();
                });
            }
        },
        
        applyFilters() {
            const searchTerm = this.searchInput.value.toLowerCase();
            const selectedDepartment = this.departmentFilter.value; // Get the raw value
            
            console.log('🔷 FacultyManager: Applying filters...', {
                searchTerm: searchTerm || '(empty)',
                selectedDepartment: selectedDepartment || '(all)',
                totalFaculty: this.allFaculty.length
            });
            
            this.filteredFaculty = this.allFaculty.filter(faculty => {
                const matchesSearch = !searchTerm || 
                    faculty.name.toLowerCase().includes(searchTerm) ||
                    (faculty.qualification && faculty.qualification.toLowerCase().includes(searchTerm)) ||
                    faculty.specialization.toLowerCase().includes(searchTerm) ||
                    faculty.designation.toLowerCase().includes(searchTerm);
                
                // Determine if we should filter by department
                // Treat empty string, "all", or "all departments" (case-insensitive) as "show all"
                const shouldFilterByDepartment = !(
                    selectedDepartment === '' ||
                    selectedDepartment.toLowerCase() === 'all' ||
                    selectedDepartment.toLowerCase() === 'all departments'
                );

                const matchesDept = !shouldFilterByDepartment || faculty.department === selectedDepartment;
                
                const matches = matchesSearch && matchesDept;
                
                console.log(`   - ${faculty.name}: Search: ${matchesSearch} (Term: "${searchTerm}"), Dept: ${matchesDept} (Selected: "${selectedDepartment}")`);
                
                return matches;
            });
            
            console.log(`🔷 FacultyManager: Filter result: ${this.filteredFaculty.length} matches`);
            
            this.renderFaculty();
        },
        
        renderFaculty(facultyListToRender = this.filteredFaculty) { // Use filteredFaculty by default
            console.log(`🔷 FacultyManager: Rendering ${facultyListToRender.length} faculty members...`);
            console.log('🔷 FacultyManager: Faculty list to render:', facultyListToRender);
            
            if (facultyListToRender.length === 0) {
                console.warn('⚠️ FacultyManager: No faculty to render, showing empty state');
                this.showEmptyState('No faculty members found matching your criteria');
                return;
            }
            
            if (this.noMessageEl) {
                this.noMessageEl.style.display = 'none'; // Ensure empty state message is hidden
            }
            
            this.facultyGrid.innerHTML = facultyListToRender.map(faculty => this.createFacultyCard(faculty)).join('');
            console.log('✅ FacultyManager: Faculty cards rendered successfully');
            console.log('✅ FacultyManager: Cards in DOM:', this.facultyGrid.children.length);
        },
        
        createFacultyCard(faculty) {
            return `
                <div class="faculty-card" data-animate="fade-in">
                    <div class="faculty-avatar">
                        ${faculty.image ? `<img src="${faculty.image}" alt="${faculty.name}" class="faculty-image" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\\'fa-solid fa-user-tie faculty-avatar-placeholder\\'></i>';">` : `<i class="fa-solid fa-user-tie faculty-avatar-placeholder"></i>`}
                    </div>
                    <div class="faculty-info">
                        <div class="faculty-name">${faculty.name}</div>
                        <div class="faculty-designation">${faculty.designation}</div>
                        <div class="faculty-department">
                            <i class="fa-solid fa-graduation-cap" style="margin-right: var(--space-1);"></i>
                            ${faculty.department}
                        </div>
                        <div class="faculty-specialization">
                            <strong>Specialization:</strong> ${faculty.specialization}
                        </div>
                        <div class="faculty-experience">
                            <i class="fa-solid fa-briefcase"></i>
                            <span>${faculty.experience}</span>
                        </div>
                    </div>
                    <div class="faculty-contact">
                        <a href="mailto:${faculty.email}" class="faculty-email">
                            <i class="fa-solid fa-envelope" style="margin-right: var(--space-1);"></i>
                            ${faculty.email}
                        </a>
                    </div>
                </div>
            `;
        },
        
        showEmptyState(message) {
            this.facultyGrid.innerHTML = `
                <div style="grid-column: 1 / -1;">
                    <div class="empty-state">
                        <i class="fa-solid fa-search"></i>
                        <h3>${message}</h3>
                        <p>Try adjusting your search or filter criteria</p>
                    </div>
                </div>
            `;
            this.noMessageEl.style.display = 'none';
        }
    };

    // ========================================
    // 8. INITIALIZATION
    // ========================================
    
    function init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initializeApp);
        } else {
            initializeApp();
        }
    }

    function initializeApp() {
        Navigation.init();
        Forms.init();
        Animations.init();
        Accessibility.init();
        Performance.init();
        FacultyManager.init();
        
        // Log initialization (remove in production)
        console.log('✅ JCOET Professional Website Initialized');
    }

    // Start the application
    init();

    // Export for external use if needed
    window.JCOET = {
        utils,
        Navigation,
        Forms,
        Animations,
        Accessibility,
        Performance,
        FacultyManager
    };

})();
