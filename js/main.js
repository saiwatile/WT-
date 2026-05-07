/**
 * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOET Global Shared F * JCOEheader'); // Ensure class exists
        } catch (e) { console.error("Header load failed", e); }
    }

    if (footerPlaceholder) {
        try {
            const resp = await fetch(pathPrefix + 'components/footer.html');
            if (resp.ok) footerPlaceholder.innerHTML = await resp.text();
            footerPlaceholder.classList.add('site-footer'); // Ensure class exists
        } catch (e) { console.error("Footer load failed", e); }
    }
}

// 2. Active State URL Mapping
function initNavigation() {
    let pageName = window.location.pathname.split('/').pop() || 'index.html';
    
    document.querySelectorAll('.nav-main .menu a').forEach(link => {
        const href = link.getAttribute('href');
        link.classList.remove('active');
        if (href === pageName) link.classList.add('active');
    });
}

// 3. Dropdown Logic
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        
        // Desktop Hover
        dropdown.addEventListener('mouseenter', () => { if (window.innerWidth >= 992) dropdown.classList.add('show'); });
        dropdown.addEventListener('mouseleave', () => { if (window.innerWidth >= 992) dropdown.classList.remove('show'); });

        // Mobile Click
        if (toggle) {
            toggle.addEventListener('click', (e) => {
                if (window.innerWidth < 992) {
                    e.preventDefault();
                    dropdown.classList.toggle('show');
                }
            });
        }
    });
}

// 4. Mobile Hamburger Menu
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if(navMenu.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }
}

// 5. Smooth Scroll - DISABLED: Navigation now routes to pages instead of scrolling
function initSmoothScroll() {
    // Scroll-based navigation is disabled. Only section links within the same page will scroll.
    // Anchor links that navigate to different pages are handled by href attributes.
}
