/**
 * Ajay K V - Portfolio Interactive Engine
 * High-performance, clean JavaScript for animations, theme switching,
 * interactive demo modals, dynamic typing, and form handling.
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initScrollProgress();
  initDynamicTyping();
  initNavigation();
  initScrollReveal();
  initSkillsFilter();
  initProjectsFilter();
  initProjectModals();
  initResumeModal();
  initContactForm();
  initBackToTop();
});

/* --------------------------------------------------------------------------
   1. Theme Toggle (Dark / Light Mode)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  // Retrieve saved preference or check system preference
  const savedTheme = localStorage.getItem('portfolio_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme) {
    htmlRoot.setAttribute('data-theme', savedTheme);
  } else if (!prefersDark) {
    htmlRoot.setAttribute('data-theme', 'light');
  } else {
    htmlRoot.setAttribute('data-theme', 'dark');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

      htmlRoot.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio_theme', newTheme);

      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`, 'info');
    });
  }
}

/* --------------------------------------------------------------------------
   2. Scroll Progress Bar
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;
    const progress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = `${progress}%`;
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   3. Dynamic Typing Effect (Hero Section)
   -------------------------------------------------------------------------- */
function initDynamicTyping() {
  const typingElement = document.getElementById('dynamic-typing');
  if (!typingElement) return;

  const roles = [
    'Software Engineering',
    'Cybersecurity & Threat Analysis',
    'Artificial Intelligence & ML',
    'Full-Stack Development',
    'Algorithmic Problem Solving'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at full word
      typingSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* --------------------------------------------------------------------------
   4. Navigation & Active Section Spy
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navToggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navBackdrop = document.getElementById('nav-backdrop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Mobile Menu Toggle
  function toggleMobileMenu(isOpen) {
    const shouldOpen = isOpen !== undefined ? isOpen : !navMenu.classList.contains('open');
    navMenu.classList.toggle('open', shouldOpen);
    navBackdrop.style.display = shouldOpen ? 'block' : 'none';
    navToggleBtn.setAttribute('aria-expanded', shouldOpen);

    const menuIcon = navToggleBtn.querySelector('.menu-icon');
    const closeIcon = navToggleBtn.querySelector('.close-icon');
    if (menuIcon && closeIcon) {
      menuIcon.style.display = shouldOpen ? 'none' : 'block';
      closeIcon.style.display = shouldOpen ? 'block' : 'none';
    }
  }

  if (navToggleBtn) {
    navToggleBtn.addEventListener('click', () => toggleMobileMenu());
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', () => toggleMobileMenu(false));
  }

  // Close mobile menu on link click & smooth scroll
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMobileMenu(false);
    });
  });

  // Active Section Spy on Scroll
  function highlightActiveNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveNav, { passive: true });
}

/* --------------------------------------------------------------------------
   5. Reveal on Scroll (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');
  if (!revealElements.length) return;

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, parseInt(delay, 10));
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/* --------------------------------------------------------------------------
   6. Skills Filter Tabs
   -------------------------------------------------------------------------- */
function initSkillsFilter() {
  const filterTabs = document.querySelectorAll('.skill-tab-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
          card.style.animation = 'fade-in-card 0.35s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Projects Filter Tabs
   -------------------------------------------------------------------------- */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fade-in-card 0.35s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8. Project Details & Interactive Live Demo Modals
   -------------------------------------------------------------------------- */
const projectData = {
  erp: {
    title: 'College ERP Management System',
    subtitle: 'Centralized Administrative & Academic Platform',
    icon: 'ri-building-4-line',
    badge: 'Enterprise Software & Database',
    description: `Developed a college ERP system to manage academic and administrative activities through a centralized platform. Implemented modules for student management, faculty management, attendance, academic records, and other college-related operations. Designed a user-friendly interface to simplify access to college information and improve administrative efficiency.`,
    highlights: [
      'Developed a college ERP system to manage academic and administrative activities through a centralized platform.',
      'Implemented modules for student management, faculty management, attendance, academic records, and other college-related operations.',
      'Designed a user-friendly interface to simplify access to college information and improve administrative efficiency.'
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Python', 'MySQL'],
    demoHtml: `
      <div class="interactive-demo-box">
        <div class="demo-title"><i class="ri-dashboard-3-line"></i> Architecture Overview</div>
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.75rem;">
          Modules include: <strong>Student Admission Portal</strong>, <strong>Faculty Roster & Workload</strong>, <strong>Attendance Management</strong>, and <strong>Academic Records</strong>.
        </p>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
          <span class="tech-pill" style="color: #10b981;">✔ Admin Module</span>
          <span class="tech-pill" style="color: #06b6d4;">✔ Faculty Module</span>
          <span class="tech-pill" style="color: #3b82f6;">✔ Student Module</span>
          <span class="tech-pill" style="color: #f59e0b;">✔ MySQL Database</span>
        </div>
      </div>
    `
  },
  password: {
    title: 'Password Strength Analyzer',
    subtitle: 'Entropy Evaluation & Machine Learning Security Tool',
    icon: 'ri-lock-password-line',
    badge: 'Cybersecurity & Machine Learning',
    description: `Developed a password security tool that evaluates password strength and provides real-time suggestions for improving security. Explored machine learning approaches such as Naive Bayes and SVM for text-based password classification.`,
    highlights: [
      'Developed a password security tool that evaluates password strength and provides real-time suggestions for improving security.',
      'Explored machine learning approaches such as Naive Bayes and SVM for text-based password classification.'
    ],
    techStack: ['Python', 'Machine Learning', 'HTML', 'CSS', 'JavaScript'],
    demoHtml: `
      <div class="interactive-demo-box">
        <div class="demo-title"><i class="ri-shield-keyhole-line"></i> Interactive Live Password Analyzer</div>
        <p style="font-size: 0.85rem; color: var(--text-secondary);">
          Type any sample password below to test entropy, score calculation, and real-time security suggestions:
        </p>
        
        <div class="demo-input-row">
          <input type="text" id="demo-password-input" class="demo-input" placeholder="Type test password here..." autocomplete="off">
        </div>

        <div class="meter-track">
          <div class="meter-bar" id="demo-meter-bar"></div>
        </div>

        <div class="meter-feedback">
          <span id="demo-strength-label" style="color: var(--text-muted);">Enter password above</span>
          <span id="demo-entropy-label" style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--primary);">0 Bits Entropy</span>
        </div>

        <div class="demo-checklist">
          <div class="check-item" id="chk-length"><i class="ri-close-circle-line"></i> At least 8+ characters</div>
          <div class="check-item" id="chk-upper"><i class="ri-close-circle-line"></i> Uppercase letter (A-Z)</div>
          <div class="check-item" id="chk-number"><i class="ri-close-circle-line"></i> Number digit (0-9)</div>
          <div class="check-item" id="chk-special"><i class="ri-close-circle-line"></i> Special symbol (@, #, $, !)</div>
        </div>
      </div>
    `
  },
  emotion: {
    title: 'Emotion-Aware AI Chatbot',
    subtitle: 'Affective Computing & Adaptive Dialogue System',
    icon: 'ri-emotion-happy-line',
    badge: 'Artificial Intelligence & Computer Vision',
    description: `Designed an AI chatbot concept that analyzes user emotions and generates context-aware responses. Explored facial-expression analysis using computer vision to identify emotions through camera input.`,
    highlights: [
      'Designed an AI chatbot concept that analyzes user emotions and generates context-aware responses.',
      'Explored facial-expression analysis using computer vision to identify emotions through camera input.'
    ],
    techStack: ['Python', 'AI/ML', 'Computer Vision'],
    demoHtml: `
      <div class="interactive-demo-box">
        <div class="demo-title"><i class="ri-cpu-line"></i> Emotion Pipeline Architecture</div>
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.75rem;">
          Camera Input ➔ Facial-Expression Analysis (Computer Vision) ➔ Emotion Identification ➔ Context-Aware Empathetic Response.
        </p>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
          <span class="tech-pill">Computer Vision</span>
          <span class="tech-pill">Emotion Identification</span>
          <span class="tech-pill">Context-Aware AI</span>
        </div>
      </div>
    `
  },
  cafe: {
    title: 'Cafe Management System',
    subtitle: 'Automated Billing & Inventory Application',
    icon: 'ri-restaurant-line',
    badge: 'Python Application & Data Structures',
    description: `Developed a Python-based application for managing cafe items, orders, billing, and customer transactions. Applied programming fundamentals, functions, and data structures to automate common cafe operations.`,
    highlights: [
      'Developed a Python-based application for managing cafe items, orders, billing, and customer transactions.',
      'Applied programming fundamentals, functions, and data structures to automate common cafe operations.'
    ],
    techStack: ['Python'],
    demoHtml: `
      <div class="interactive-demo-box">
        <div class="demo-title"><i class="ri-file-list-3-line"></i> Core Operational Capabilities</div>
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.75rem;">
          Item management, order processing, automated billing computation, and customer transactions handling.
        </p>
      </div>
    `
  }
};

function initProjectModals() {
  const modalBackdrop = document.getElementById('project-modal');
  const modalContainer = document.getElementById('modal-content-container');
  const closeBtn = document.getElementById('modal-close-btn');
  const triggers = document.querySelectorAll('.project-modal-trigger');

  if (!modalBackdrop || !modalContainer) return;

  function openProjectModal(key) {
    const data = projectData[key];
    if (!data) return;

    modalContainer.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.85rem; margin-bottom: 1rem;">
        <div class="icon-box" style="width: 48px; height: 48px; font-size: 1.5rem;"><i class="${data.icon}"></i></div>
        <div>
          <span class="section-badge" style="margin-bottom: 0.2rem; font-size: 0.75rem;">${data.badge}</span>
          <h2 id="modal-title" style="font-size: 1.45rem; font-weight: 800;">${data.title}</h2>
          <p style="font-size: 0.9rem; color: var(--text-muted);">${data.subtitle}</p>
        </div>
      </div>

      <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.7; margin-bottom: 1.25rem;">
        ${data.description}
      </p>

      ${data.demoHtml || ''}

      <div style="margin-bottom: 1.5rem;">
        <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.65rem;">Key Highlights:</h4>
        <ul style="padding-left: 1.25rem; list-style: disc; color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
          ${data.highlights.map(h => `<li style="margin-bottom: 0.4rem;">${h}</li>`).join('')}
        </ul>
      </div>

      <div style="margin-bottom: 1.75rem;">
        <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.65rem;">Technologies Utilized:</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${data.techStack.map(t => `<span class="tech-pill">${t}</span>`).join('')}
        </div>
      </div>

      <div style="display: flex; gap: 1rem; justify-content: flex-end; padding-top: 1rem; border-top: 1px solid var(--border-subtle);">
        <a href="https://github.com/ajayjitd2025-commits" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          <i class="ri-github-fill"></i> View GitHub Repo
        </a>
      </div>
    `;

    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';

    // If opening the password demo, attach live event listener
    if (key === 'password') {
      setupLivePasswordAnalyzer();
    }
  }

  function closeModal() {
    modalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  triggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const projKey = btn.getAttribute('data-project');
      openProjectModal(projKey);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('active')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   8b. Interactive Live Password Analyzer Engine
   -------------------------------------------------------------------------- */
function setupLivePasswordAnalyzer() {
  const input = document.getElementById('demo-password-input');
  const meterBar = document.getElementById('demo-meter-bar');
  const strengthLabel = document.getElementById('demo-strength-label');
  const entropyLabel = document.getElementById('demo-entropy-label');

  const chkLength = document.getElementById('chk-length');
  const chkUpper = document.getElementById('chk-upper');
  const chkNumber = document.getElementById('chk-number');
  const chkSpecial = document.getElementById('chk-special');

  if (!input) return;

  input.addEventListener('input', () => {
    const val = input.value;

    if (!val) {
      meterBar.style.width = '0%';
      meterBar.style.backgroundColor = 'transparent';
      strengthLabel.textContent = 'Enter password above';
      strengthLabel.style.color = 'var(--text-muted)';
      entropyLabel.textContent = '0 Bits Entropy';
      updateChecklist(false, false, false, false);
      return;
    }

    const hasLength = val.length >= 8;
    const hasUpper = /[A-Z]/.test(val);
    const hasLower = /[a-z]/.test(val);
    const hasNumber = /[0-9]/.test(val);
    const hasSpecial = /[^A-Za-z0-9]/.test(val);

    updateChecklist(hasLength, hasUpper, hasNumber, hasSpecial);

    // Calculate pool size & Shannon entropy
    let poolSize = 0;
    if (hasLower) poolSize += 26;
    if (hasUpper) poolSize += 26;
    if (hasNumber) poolSize += 10;
    if (hasSpecial) poolSize += 32;

    const entropy = Math.round(val.length * Math.log2(poolSize || 1));
    entropyLabel.textContent = `${entropy} Bits Entropy`;

    let score = 0;
    if (val.length >= 8) score += 25;
    if (val.length >= 12) score += 15;
    if (hasUpper) score += 15;
    if (hasNumber) score += 20;
    if (hasSpecial) score += 25;

    score = Math.min(100, score);
    meterBar.style.width = `${score}%`;

    if (score < 40) {
      meterBar.style.backgroundColor = '#ef4444';
      strengthLabel.textContent = 'Weak (Vulnerable to Brute-force)';
      strengthLabel.style.color = '#ef4444';
    } else if (score < 70) {
      meterBar.style.backgroundColor = '#f59e0b';
      strengthLabel.textContent = 'Moderate (Decent, but add symbols/length)';
      strengthLabel.style.color = '#f59e0b';
    } else if (score < 90) {
      meterBar.style.backgroundColor = '#3b82f6';
      strengthLabel.textContent = 'Strong (High Security)';
      strengthLabel.style.color = '#3b82f6';
    } else {
      meterBar.style.backgroundColor = '#10b981';
      strengthLabel.textContent = 'Very Strong & Robust!';
      strengthLabel.style.color = '#10b981';
    }
  });

  function updateChecklist(len, up, num, spec) {
    setCheck(chkLength, len, 'At least 8+ characters');
    setCheck(chkUpper, up, 'Uppercase letter (A-Z)');
    setCheck(chkNumber, num, 'Number digit (0-9)');
    setCheck(chkSpecial, spec, 'Special symbol (@, #, $, !)');
  }

  function setCheck(element, isValid, text) {
    if (!element) return;
    if (isValid) {
      element.className = 'check-item valid';
      element.innerHTML = `<i class="ri-checkbox-circle-fill"></i> ${text}`;
    } else {
      element.className = 'check-item';
      element.innerHTML = `<i class="ri-close-circle-line"></i> ${text}`;
    }
  }
}

/* --------------------------------------------------------------------------
   9. Resume Modal & Download System
   -------------------------------------------------------------------------- */
function initResumeModal() {
  const resumeModal = document.getElementById('resume-modal');
  const openBtns = [
    document.getElementById('open-resume-modal'),
    document.getElementById('hero-resume-trigger')
  ];
  const closeBtn = document.getElementById('resume-modal-close');

  if (!resumeModal) return;

  function openResume() {
    resumeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeResume() {
    resumeModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  openBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openResume();
      });
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeResume);
  }

  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) {
      closeResume();
    }
  });
}

/* --------------------------------------------------------------------------
   10. Contact Form Handling & Validation
   -------------------------------------------------------------------------- */
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const msgInput = document.getElementById('contact-message');
  const submitBtn = document.getElementById('submit-btn');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const msgError = document.getElementById('message-error');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Reset error text
    nameError.textContent = '';
    emailError.textContent = '';
    msgError.textContent = '';

    // Validate Name
    if (!nameInput.value.trim()) {
      nameError.textContent = 'Please enter your full name.';
      isValid = false;
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      emailError.textContent = 'Please enter your email address.';
      isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = 'Please provide a valid email format.';
      isValid = false;
    }

    // Validate Message
    if (!msgInput.value.trim()) {
      msgError.textContent = 'Please write a brief message.';
      isValid = false;
    } else if (msgInput.value.trim().length < 10) {
      msgError.textContent = 'Message should be at least 10 characters long.';
      isValid = false;
    }

    if (!isValid) return;

    // Simulate sending state
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <i class="ri-loader-4-line" style="animation: spin 1s linear infinite; display: inline-block;"></i>
      <span>Sending Message...</span>
    `;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
      contactForm.reset();

      showToast(`Thank you, ${nameInput.value.trim() || 'friend'}! Your message has been sent successfully.`, 'success');
    }, 1200);
  });
}

/* --------------------------------------------------------------------------
   11. Toast Notifications Utility
   -------------------------------------------------------------------------- */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'toast-success' : type === 'error' ? 'toast-error' : ''}`;
  
  const icon = type === 'success' 
    ? 'ri-checkbox-circle-fill' 
    : type === 'error' 
    ? 'ri-error-warning-fill' 
    : 'ri-information-fill';

  toast.innerHTML = `
    <i class="${icon}" style="font-size: 1.25rem; color: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : 'var(--primary)'};"></i>
    <span style="font-size: 0.9rem; font-weight: 500;">${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slide-out 0.3s ease forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

/* --------------------------------------------------------------------------
   12. Back to Top Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Add keyframe animation for spinner dynamically if not present
const dynamicStyle = document.createElement('style');
dynamicStyle.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes fade-in-card {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(dynamicStyle);
