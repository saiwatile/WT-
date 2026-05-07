document.addEventListener('DOMContentLoaded', () => {
  const pageKey = document.body.dataset.page || '';
  const siteHeader = document.querySelector('.site-header');
  const navWrap = siteHeader ? siteHeader.querySelector('.nav-wrap') : null;

  const navItems = [
    { key: 'home', label: 'Home', href: 'index.html' },
    {
      key: 'about',
      label: 'About',
      children: [
        { label: 'Institute', href: 'about.html#institute' },
        { label: 'Core Values', href: 'about.html#core-values' },
        { label: 'Infrastructure', href: 'about.html#infrastructure' },
        { label: 'Approvals & Accreditations', href: 'about.html#approvals' },
        { label: 'Sustainability Development', href: 'about.html#sustainability' }
      ]
    },
    {
      key: 'academics',
      label: 'Academics',
      children: [
        { label: 'Departments', href: 'academics.html#departments' },
        { label: 'Academic Calendar', href: 'academics.html#calendar' },
        { label: 'Syllabus', href: 'academics.html#syllabus' },
        { label: 'Examination', href: 'academics.html#examination' },
        { label: 'Results', href: 'academics.html#results' },
        { label: 'International Relations', href: 'academics.html#international' }
      ]
    },
    {
      key: 'admissions',
      label: 'Admissions',
      children: [
        { label: 'Undergraduate - F.Y. B.Tech.', href: 'admissions.html#ug' },
        { label: 'Undergraduate - DSE', href: 'admissions.html#dse' },
        { label: 'Institute Information Brochure', href: 'admissions.html#brochure' },
        { label: 'Admission Notifications', href: 'admissions.html#notifications' },
        { label: 'International Students', href: 'admissions.html#international' },
        { label: 'Hostel Accommodation', href: 'admissions.html#hostel' },
        { label: 'AICTE Scholarship', href: 'admissions.html#scholarship' },
        { label: 'Important Dates', href: 'admissions.html#dates' },
        { label: 'Apply Now', href: 'admissions.html#apply' }
      ]
    },
    {
      key: 'placements',
      label: 'Placements',
      children: [
        { label: 'Placement Stats', href: 'placements.html#stats' },
        { label: 'Top Recruiters', href: 'placements.html#recruiters' },
        { label: 'Placed Students Gallery', href: 'placements.html#gallery' },
        { label: 'Placement Cell Info', href: 'placements.html#cell' },
        { label: 'Training Programs', href: 'placements.html#training' },
        { label: 'Package Data', href: 'placements.html#packages' }
      ]
    },
    {
      key: 'iqac',
      label: 'IQAC',
      children: [
        { label: 'About IQAC', href: 'iqac.html#about' },
        { label: 'AQAR Reports', href: 'iqac.html#aqar' },
        { label: 'SSR Documents', href: 'iqac.html#ssr' },
        { label: 'Criteria Data', href: 'iqac.html#criteria' },
        { label: 'Reports Download', href: 'iqac.html#downloads' }
      ]
    },
    {
      key: 'alumni',
      label: 'Alumni',
      children: [
        { label: 'Alumni Network', href: 'alumni.html#network' },
        { label: 'Toppers Gallery', href: 'alumni.html#toppers' },
        { label: 'Success Stories', href: 'alumni.html#stories' },
        { label: 'Testimonials', href: 'alumni.html#testimonials' },
        { label: 'Alumni Achievements', href: 'alumni.html#achievements' },
        { label: 'Alumni Registration', href: 'alumni.html#register' }
      ]
    },
    {
      key: 'rankings',
      label: 'Rankings',
      children: [
        { label: 'NIRF Ranking', href: 'rankings.html#nirf' },
        { label: 'NAAC Grade A+', href: 'rankings.html#naac' },
        { label: 'Awards & Accolades', href: 'rankings.html#awards' },
        { label: 'NBA Accreditation', href: 'rankings.html#nba' }
      ]
    },
    {
      key: 'projects',
      label: 'Projects',
      children: [
        { label: 'Student Projects', href: 'projects.html#student' },
        { label: 'Research Projects', href: 'projects.html#research' },
        { label: 'Consultancy', href: 'projects.html#consultancy' },
        { label: 'Patents', href: 'projects.html#patents' }
      ]
    },
    {
      key: 'announcements',
      label: 'Announcements',
      children: [
        { label: 'Notices', href: 'announcements.html#notices' },
        { label: 'Events', href: 'announcements.html#events' },
        { label: 'News', href: 'announcements.html#news' },
        { label: 'Tender Notices', href: 'announcements.html#tender' }
      ]
    },
    {
      key: 'career',
      label: 'Career',
      children: [
        { label: 'Faculty Recruitment', href: 'career.html#faculty' },
        { label: 'Staff Recruitment', href: 'career.html#staff' },
        { label: 'Current Openings', href: 'career.html#openings' }
      ]
    },
    { key: 'contact', label: 'Contact', href: 'contact.html' }
  ];

  const renderMenuItems = () => navItems.map((item) => {
    if (item.children) {
      return `
        <li class="menu-item has-dropdown" data-nav-item="${item.key}">
          <button class="dropdown-toggle" type="button" data-dropdown-toggle aria-expanded="false">
            <span>${item.label}</span><span class="dropdown-caret" aria-hidden="true">▾</span>
          </button>
          <ul class="dropdown-menu" data-dropdown-menu>
            ${item.children.map((child) => `<li><a href="${child.href}">${child.label}</a></li>`).join('')}
          </ul>
        </li>
      `;
    }
    return `<li class="menu-item" data-nav-item="${item.key}"><a href="${item.href}" data-nav-link>${item.label}</a></li>`;
  }).join('');

  if (navWrap) {
    navWrap.innerHTML = `
      <a class="brand" href="index.html">JCOET</a>
      <button class="menu-toggle" id="menu-toggle" aria-label="Toggle menu" aria-expanded="false">Menu</button>
      <nav class="nav-main" aria-label="Primary navigation">
        <ul class="menu">
          ${renderMenuItems()}
          <li class="menu-item enquire-item"><a class="btn-enquire" href="contact.html#enquiry-form">Enquire Now</a></li>
        </ul>
      </nav>
    `;
  }

  const menuToggle = document.getElementById('menu-toggle');
  const dropdownToggles = document.querySelectorAll('[data-dropdown-toggle]');
  const closeAllDropdowns = () => {
    dropdownToggles.forEach((toggle) => {
      toggle.setAttribute('aria-expanded', 'false');
      const menu = toggle.parentElement ? toggle.parentElement.querySelector('[data-dropdown-menu]') : null;
      if (menu) {
        menu.classList.remove('open');
      }
    });
  };

  if (menuToggle && siteHeader) {
    menuToggle.addEventListener('click', () => {
      const isOpen = siteHeader.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      if (!isOpen) {
        closeAllDropdowns();
      }
    });
  }

  dropdownToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const parent = toggle.parentElement;
      if (!parent) {
        return;
      }

      const targetMenu = parent.querySelector('[data-dropdown-menu]');
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

      if (window.innerWidth <= 980) {
        closeAllDropdowns();
      }

      if (targetMenu) {
        const nextState = !isExpanded;
        toggle.setAttribute('aria-expanded', String(nextState));
        targetMenu.classList.toggle('open', nextState);
      }
    });
  });

  document.addEventListener('click', (event) => {
    const inDropdown = event.target.closest('.has-dropdown');
    const inToggle = event.target.closest('[data-dropdown-toggle]');
    if (!inDropdown && !inToggle) {
      closeAllDropdowns();
    }
  });

  const activeItem = document.querySelector(`[data-nav-item="${pageKey}"]`);
  if (activeItem) {
    const directLink = activeItem.querySelector('[data-nav-link]');
    const directToggle = activeItem.querySelector('[data-dropdown-toggle]');
    if (directLink) {
      directLink.classList.add('active');
      directLink.setAttribute('aria-current', 'page');
    }
    if (directToggle) {
      directToggle.classList.add('active');
      directToggle.setAttribute('aria-current', 'page');
    }
  }

  const yearNode = document.getElementById('footer-year');
  if (yearNode) {
    yearNode.textContent = String(new Date().getFullYear());
  }
});
