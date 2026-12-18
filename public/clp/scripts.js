// Create animated particles
function createParticles() {
  const container = document.getElementById('particles');
  const particleCount = Math.min(50, Math.floor(window.innerWidth / 20));

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 3 + 's';
    particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
    container.appendChild(particle);
  }
}

// Render shared dynamic layout (navbar, accessible hamburger, sidebar, footer)
function renderSharedLayout() {
  const navLinks = [
    { href: 'https://www.dkgrouplabs.com/', label: 'Visit Group Organization', external: true },
    { href: '/clp/index.html', label: 'Home' },
    { href: '/clp/internship-structure.html', label: 'Internship Structure' },
    { href: '/clp/what-you-will-learn.html', label: 'What You Will Learn' },
    { href: '/clp/projects.html', label: 'Projects' },
    { href: '/clp/outcomes.html', label: 'Outcomes' },
    { href: '/clp/testimonials.html', label: 'Testimonials' },
    { href: '/clp/pricing.html', label: 'Pricing' },
    { href: '/clp/about-us.html', label: 'About Us' }
  ];

  const hamburger = document.getElementById('hamburgerMenu') || document.querySelector('.hamburger-menu');
  if (hamburger) {
    hamburger.setAttribute('role', 'button');
    hamburger.setAttribute('tabindex', '0');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-controls', 'sidebar');
  }

  const sidebar = document.getElementById('sidebar') || document.querySelector('.sidebar');
  if (sidebar) {
    sidebar.setAttribute('role', 'dialog');
    sidebar.setAttribute('aria-label', 'Site navigation');
    const sidebarLogoLink = sidebar.querySelector('.sidebar-header a');
    if (sidebarLogoLink) {
      sidebarLogoLink.setAttribute('href', '/clp/index.html');
      sidebarLogoLink.removeAttribute('target');
      sidebarLogoLink.removeAttribute('rel');
    }
    const sidebarLogoImg = sidebar.querySelector('.sidebar-logo');
    if (sidebarLogoImg) {
      sidebarLogoImg.setAttribute('src', '/clp/DKG.png');
    }
    const closeBtn = sidebar.querySelector('.close-btn');
    if (closeBtn) {
      closeBtn.setAttribute('aria-label', 'Close navigation menu');
    }
    const sidebarNav = sidebar.querySelector('.sidebar-nav');
    if (sidebarNav) {
      const currentPath = window.location.pathname;
      sidebarNav.innerHTML = navLinks.map((item) => {
        const isCurrent = !item.external && (currentPath === item.href || (item.href === '/clp/index.html' && (currentPath === '/clp' || currentPath === '/clp/')));
        const attrs = item.external ? 'target="_blank" rel="noopener noreferrer"' : '';
        const activeStyle = isCurrent ? 'style="border-left-color:#60a5fa;color:#60a5fa;background:rgba(96,165,250,0.12);"' : '';
        return `<a href="${item.href}" class="nav-link" ${attrs} ${activeStyle}>${item.label}</a>`;
      }).join('');
    }
  }

  const logoLink = document.querySelector('nav .logo a');
  if (logoLink) {
    logoLink.setAttribute('href', '/clp/index.html');
    logoLink.removeAttribute('target');
    logoLink.removeAttribute('rel');
  }
  const logoImg = document.querySelector('nav .logo-img');
  if (logoImg) {
    logoImg.setAttribute('src', '/clp/DKG.png');
  }

  const footer = document.querySelector('.footer');
  if (footer) {
    footer.innerHTML = `&copy; 2026 DKG Labs Pvt. Ltd. | <a href="/Contact">Contact Us</a>`;
  }

  // Redirect any mailto: links to Gmail compose for direct browser email composition
  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    const raw = link.getAttribute('href').replace(/^mailto:/i, '');
    const [address, query] = raw.split('?');
    const params = new URLSearchParams(query || '');
    const su = params.get('subject') || 'Inquiry - DKG Labs CLP';
    link.setAttribute('href', `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}&su=${encodeURIComponent(su)}`);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });
}

// Initialize sidebar functionality
function initializeSidebar() {
  const hamburgerMenu = document.querySelector('.hamburger-menu');
  const sidebar = document.querySelector('.sidebar');
  const sidebarOverlay = document.querySelector('.sidebar-overlay');
  const closeBtn = document.querySelector('.close-btn');

  if (!hamburgerMenu || !sidebar) return;

  const setSidebarState = (isOpen) => {
    hamburgerMenu.classList.toggle('active', isOpen);
    sidebar.classList.toggle('active', isOpen);
    if (sidebarOverlay) sidebarOverlay.classList.toggle('active', isOpen);
    hamburgerMenu.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  hamburgerMenu.addEventListener('click', () => {
    setSidebarState(!sidebar.classList.contains('active'));
  });

  hamburgerMenu.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSidebarState(!sidebar.classList.contains('active'));
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => setSidebarState(false));
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => setSidebarState(false));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
      setSidebarState(false);
    }
  });
}

// Scroll animations
function handleScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in');

  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('visible');
    }
  });
}

// Smooth scrolling for anchor links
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

// Navigation background on scroll
function handleNavScroll() {
  const nav = document.querySelector('nav');
  if (window.scrollY > 100) {
    nav.style.background = 'rgba(15, 15, 35, 0.98)';
  } else {
    nav.style.background = 'rgba(15, 15, 35, 0.95)';
  }
}

// Responsive particle count
function updateParticles() {
  const container = document.getElementById('particles');
  const currentCount = container.children.length;
  const targetCount = Math.min(50, Math.floor(window.innerWidth / 20));

  if (currentCount !== targetCount) {
    container.innerHTML = '';
    createParticles();
  }
}

// Smooth scroll functionality for hero CTA
function initializeSmoothScroll() {
  const ctaButton = document.querySelector('.hero .cta-button');
  const targetSection = document.getElementById('registration-section') || document.querySelector('.registration-section') || document.querySelector('.split-section');

  if (ctaButton && targetSection) {
    ctaButton.addEventListener('click', (e) => {
      e.preventDefault();
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  }
}

// Interactive ROI Calculator (used on pricing.html)
function initializeRoiCalculator() {
  const salaryInput = document.getElementById('roiSalary');
  const gstCheckbox = document.getElementById('roiIncludeGst');
  const outputEl = document.getElementById('roiOutput');
  if (!salaryInput || !outputEl) return;

  const updateRoi = () => {
    const lpa = parseFloat(salaryInput.value) || 0;
    const includeGst = gstCheckbox ? gstCheckbox.checked : true;
    const baseFee = 29000;
    const investment = includeGst ? Math.round(baseFee * 1.18) : baseFee;
    const annualSalary = lpa * 100000;
    const multiple = investment > 0 ? (annualSalary / investment).toFixed(1) : '0.0';
    outputEl.textContent = `Return: ${multiple}x in first year (₹${annualSalary.toLocaleString('en-IN')} / ₹${investment.toLocaleString('en-IN')})`;
  };

  salaryInput.addEventListener('input', updateRoi);
  if (gstCheckbox) gstCheckbox.addEventListener('change', updateRoi);
  updateRoi();
}

// Initialize fade-in animations
function initializeAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe all elements with fade-in class
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
}

// Initialize particle animation
function initializeParticles() {
  const heroSection = document.querySelector('.hero');
  if (!heroSection) return;

  const particlesContainer = document.createElement('div');
  particlesContainer.className = 'hero-particles';
  heroSection.appendChild(particlesContainer);

  // Create particles
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random position
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    // Random animation delay
    particle.style.animationDelay = Math.random() * 3 + 's';
    
    particlesContainer.appendChild(particle);
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  renderSharedLayout();
  initializeSidebar();
  initializeSmoothScroll();
  initializeRoiCalculator();
  initializeAnimations();
  initializeParticles();
});

window.addEventListener('scroll', () => {
  handleScrollAnimations();
  handleNavScroll();
});

window.addEventListener('resize', () => {
  updateParticles();
});

