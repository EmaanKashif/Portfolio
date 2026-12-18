/* Emaan Kashif — Data Science Portfolio */

// Change your email here only
const CONTACT_EMAIL = 'emaankashif75@gmail.com';
// Paste the access key that Web3Forms emails you
const WEB3FORMS_KEY = 'f9c978b6-31e4-40a3-a3a7-d0f41df5da18';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroCanvas();
  initHeroCodeTabs();
  initCursorGlow();
  initMLSimulator();
  initProjectFilters();
  initSkillBars();
  initTerminal();
  initContactForm();
  initTiltCards();
  initMagneticButtons();
  initScrollReveal();
  initStatCounters();
  initRippleEffect();
  initActiveNavTracking();
});

/* 1. Navbar and scroll progress */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  const progressBar = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      progressBar.style.width = `${pct}%`;
    }
  });

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('active'));
    });
  }
}

/* 2. Hero canvas */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  const particles = [];
  const particleCount = Math.min(Math.floor(window.innerWidth / 18), 65);
  const mouse = { x: -9999, y: -9999, radius: 180 };

  function resize() {
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.radius = Math.random() * 2.2 + 1;
      this.baseColor = Math.random() > 0.4 ? 'rgba(6, 182, 212,' : 'rgba(16, 185, 129,';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 0 && dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        this.x -= (dx / dist) * force * 3;
        this.y -= (dy / dist) * force * 3;
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.baseColor + '0.8)';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 130) * 0.25})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* 3. Cursor glow */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow || window.matchMedia('(max-width: 768px)').matches) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    glow.classList.add('active');
  });
  window.addEventListener('mouseleave', () => glow.classList.remove('active'));

  function loop() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    glow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();
}

/* 4. ML simulator */
function initMLSimulator() {
  const $ = (id) => document.getElementById(id);
  const inputs = ['input-age', 'input-bp', 'input-chol', 'input-hr'].map($);
  if (inputs.some(el => !el)) return;
  const [inputAge, inputBp, inputChol, inputHr] = inputs;

  const gaugePath = $('gauge-path');
  const gaugeScore = $('gauge-score');
  const gaugeStatus = $('gauge-status');
  const presets = document.querySelectorAll('.btn-preset');

  function setBar(name, value) {
    $(`bar-${name}`).style.width = `${value}%`;
    $(`pct-${name}`).textContent = `${value}%`;
  }

  function calculateRisk() {
    const [age, bp, chol, hr] = inputs.map(el => parseInt(el.value, 10));

    $('val-age').textContent = `${age} yrs`;
    $('val-bp').textContent = `${bp} mmHg`;
    $('val-chol').textContent = `${chol} mg/dL`;
    $('val-hr').textContent = `${hr} bpm`;

    let score = 0;
    if (age > 50) score += (age - 50) * 0.8;
    if (bp > 120) score += (bp - 120) * 0.35;
    if (chol > 200) score += (chol - 200) * 0.25;
    if (hr < 150) score += (150 - hr) * 0.3;
    score = Math.min(Math.max(Math.round(score), 5), 96);

    gaugePath.style.strokeDashoffset = 251.2 - (score / 100) * 251.2;
    gaugeScore.textContent = `${score}%`;
    gaugeScore.style.transform = 'scale(1.12)';
    requestAnimationFrame(() => {
      setTimeout(() => { gaugeScore.style.transform = 'scale(1)'; }, 40);
    });

    const [label, color] = score < 30 ? ['Low Risk', 'text-emerald']
      : score < 65 ? ['Moderate Risk', 'text-amber']
      : ['Elevated Risk', 'text-gradient-cyan'];
    gaugeStatus.textContent = label;
    gaugeStatus.className = `gauge-status ${color}`;

    setBar('cp', Math.min(Math.round((bp / 200) * 35), 40));
    setBar('hr', Math.min(Math.round((Math.abs(180 - hr) / 110) * 45), 50));
    setBar('chol', Math.min(Math.round((chol / 400) * 30), 35));
  }

  inputs.forEach(slider => slider.addEventListener('input', calculateRisk));

  const values = {
    healthy: [35, 115, 185, 172],
    borderline: [54, 138, 240, 142],
    highrisk: [68, 175, 310, 105]
  };

  presets.forEach(btn => {
    btn.addEventListener('click', () => {
      presets.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const preset = values[btn.dataset.preset];
      if (preset) {
        [inputAge.value, inputBp.value, inputChol.value, inputHr.value] = preset;
      }
      calculateRisk();
    });
  });

  calculateRisk();
}

/* 5. Project filters */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const categories = card.dataset.category || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => { card.style.display = 'none'; }, 200);
        }
      });
    });
  });
}

/* 6. Skill bars */
function initSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.level;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skill-fill').forEach(fill => observer.observe(fill));
}

/* 7. Terminal */
function initTerminal() {
  const modalOverlay = document.getElementById('terminal-modal-overlay');
  const openBtn = document.getElementById('open-terminal-btn');
  const closeBtn = document.getElementById('close-terminal-btn');
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');

  if (!modalOverlay || !terminalInput || !terminalOutput) return;

  function toggleTerminal() {
    modalOverlay.classList.toggle('active');
    if (modalOverlay.classList.contains('active')) terminalInput.focus();
  }

  if (openBtn) openBtn.addEventListener('click', toggleTerminal);
  if (closeBtn) closeBtn.addEventListener('click', toggleTerminal);

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      toggleTerminal();
    } else if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      toggleTerminal();
    }
  });

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const cmd = terminalInput.value.trim().toLowerCase();
    terminalInput.value = '';
    if (!cmd) return;

    appendLine(`emaan@datascience:~$ ${escapeHtml(cmd)}`, 'text-cyan');
    executeCommand(cmd);

    const body = document.getElementById('terminal-body');
    if (body) body.scrollTop = body.scrollHeight;
  });

  function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function appendLine(text, className = '') {
    const line = document.createElement('div');
    line.className = `terminal-line ${className}`;
    line.innerHTML = text;
    terminalOutput.appendChild(line);
  }

  function printBlock(title, lines) {
    appendLine(title, 'text-emerald');
    lines.forEach(line => appendLine(line));
  }

  function executeCommand(cmd) {
    switch (cmd) {
      case 'help':
        printBlock('Available Commands:', [
          ['bio', "Print Emaan's bio & background"],
          ['skills', 'List core technical stack'],
          ['projects', 'Display selected project repositories'],
          ['experience', 'View internship experience'],
          ['contact', 'Output email & social links'],
          ['clear', 'Clear terminal screen'],
          ['exit', 'Close CLI modal']
        ].map(([name, text]) => `&nbsp;&nbsp;<span class="text-cyan">${name}</span> - ${text}`));
        break;

      case 'bio':
        appendLine('Emaan Kashif — Data Science Student at NFC-IEFR Faisalabad (7th Semester).');
        appendLine('Specialized in building end-to-end data pipelines, ML classification models, and web applications.');
        break;

      case 'skills':
        printBlock('Technical Skills Stack:', [
          'Languages: Python, SQL (PostgreSQL/MySQL), JavaScript, HTML/CSS',
          'ML & Math: scikit-learn, PyTorch, Random Forest, Bayes & Calibration, Feature Engineering, EDA, Pandas, NumPy',
          'Web & Tools: FastAPI, Streamlit, Power BI, Git, Vercel'
        ]);
        break;

      case 'experience':
        printBlock('Experience:', [
          '1. Data Science Intern — Clixade',
          '   Worked on data preprocessing, analysis and machine learning workflows.',
          '2. IT Intern — Ibrahim Fibres Limited',
          '   Worked on the Intern Management Portal (Django + PostgreSQL), ERP, Oracle, software development and Data Centre operations.'
        ]);
        break;

      case 'projects':
        printBlock('Selected Projects:', [
          '1. VERITY: AI Image Authenticity Checker (React + FastAPI + Probability)',
          '2. Human vs AI Chess Predictor (FastAPI + Stockfish + ML)',
          '3. Intern Management Portal (Django + PostgreSQL + WebSockets)',
          '4. Blood Donor Data Pipeline (SQL Schema Repair)',
          '5. Punjab Agriculture Yield Analysis (Excel + Power BI)',
          '6. Heart Disease Prediction (scikit-learn Random Forest)',
          '7. Skin Disease Detector (Streamlit + CV)'
        ]);
        break;

      case 'contact':
        printBlock('Contact Info:', [
          `Email: ${CONTACT_EMAIL}`,
          'Phone: +92 301 4275057',
          'GitHub: https://github.com/EmaanKashif',
          'LinkedIn: https://linkedin.com/in/emaan-kashif-4397b225b'
        ]);
        break;

      case 'clear':
        terminalOutput.innerHTML = '';
        break;

      case 'exit':
        toggleTerminal();
        break;

      default:
        appendLine(`Command not recognized: '${escapeHtml(cmd)}'. Type <span class="text-emerald">'help'</span> for list of commands.`, 'text-amber');
    }
  }
}

/* 8. Contact form (sends through Web3Forms) */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const copyBtn = document.getElementById('copy-email-btn');

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(CONTACT_EMAIL).then(() => {
        showToast('Email address copied to clipboard!');
        copyBtn.textContent = 'Copied!';
        copyBtn.classList.add('copied');
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
          copyBtn.classList.remove('copied');
        }, 2000);
      });
    });
  }

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();
    const submitBtn = form.querySelector('[type="submit"]');

    if (!name || !email || !message) {
      showToast('Please fill in all fields.');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    showToast('Sending...');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name,
          email,
          message,
          subject: `Portfolio Inquiry from ${name}`
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || data.body?.message || 'Send failed');
      }
      showToast('Message sent!');
      form.reset();
    } catch (err) {
      console.error('Contact form error:', err);
      showToast('Could not send. Please email me directly.');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg class="toast-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
    <span>${msg}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 50);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* 9. Tilt cards */
function initTiltCards() {
  if (window.matchMedia('(hover: none)').matches) return;
  const maxTilt = 6;

  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = (-(y / rect.height - 0.5) * 2 * maxTilt).toFixed(2);
      const rotateY = ((x / rect.width - 0.5) * 2 * maxTilt).toFixed(2);

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.setProperty('--spot-x', `${x}px`);
      card.style.setProperty('--spot-y', `${y}px`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* 10. Magnetic buttons */
function initMagneticButtons() {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

/* 11. Scroll reveal */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
}

/* 12. Stat counters */
function initStatCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const to = parseFloat(el.dataset.countTo);
      const suffix = el.dataset.suffix || '';
      const decimals = parseInt(el.dataset.decimal || '0', 10);
      const start = performance.now();

      function tick(now) {
        const progress = Math.max(0, Math.min((now - start) / 1400, 1));
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${(to * eased).toFixed(decimals)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count-to]').forEach(el => observer.observe(el));
}

/* 13. Active nav tracking */
function initActiveNavTracking() {
  const sections = document.querySelectorAll('section[id]');
  const navLinkMap = {};
  document.querySelectorAll('.nav-links a').forEach(link => {
    navLinkMap[link.getAttribute('href').replace('#', '')] = link;
  });
  if (!sections.length || !Object.keys(navLinkMap).length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const link = navLinkMap[entry.target.id];
      if (link && entry.isIntersecting) {
        Object.values(navLinkMap).forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { threshold: 0.3, rootMargin: '-100px 0px -55% 0px' });

  sections.forEach(section => observer.observe(section));
}

/* 14. Ripple effect */
function initRippleEffect() {
  document.querySelectorAll('.btn, .btn-preset, .filter-btn').forEach(el => {
    el.addEventListener('click', (e) => {
      const rect = el.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);

      ripple.className = 'btn-ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      el.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });
}

/* 15. Hero code tabs */
function initHeroCodeTabs() {
  const container = document.getElementById('code-tabs');
  if (!container) return;

  const tabs = container.querySelectorAll('.code-tab');
  const panels = document.querySelectorAll('.code-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(`tab-${tab.dataset.tab}`);
      if (panel) panel.classList.add('active');
    });
  });
}
