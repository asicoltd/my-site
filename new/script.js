'use strict';

/* ─────────────────────────────────────────────
   SPLASH SCREEN
   Centered logo, then smooth FLIP to navbar
───────────────────────────────────────────── */
function initSplash() {
  const splash     = document.getElementById('splash');
  const splashLogo = splash && splash.querySelector('.splash-logo-wrap');
  const navLogo    = document.querySelector('.nav-logo');
  if (!splash || !splashLogo || !navLogo) return;

  document.body.classList.add('splashing');
  document.body.style.overflow = 'hidden';

  let assetsReady = false;
  let timerDone   = false;

  function tryAnimate() {
    if (assetsReady && timerDone) doFlip();
  }

  if (document.readyState === 'complete') {
    assetsReady = true;
  } else {
    window.addEventListener('load', () => { assetsReady = true; tryAnimate(); });
  }

  setTimeout(() => { timerDone = true; tryAnimate(); }, 800);

  if (assetsReady) tryAnimate();

  function doFlip() {
    const sr  = splashLogo.getBoundingClientRect();
    const nr  = navLogo.getBoundingClientRect();

    const dx    = (nr.left + nr.width  / 2) - (sr.left + sr.width  / 2);
    const dy    = (nr.top  + nr.height / 2) - (sr.top  + sr.height / 2);
    const scale = nr.width / sr.width;

    splashLogo.style.transform       = `translate(${dx}px, ${dy}px) scale(${scale})`;
    splashLogo.style.transformOrigin = 'center center';

    setTimeout(() => {
      document.body.classList.remove('splashing');
      navLogo.style.transition = 'opacity 0s';
      navLogo.style.opacity    = '1';

      splashLogo.style.opacity = '0';
      splash.classList.add('splash-out');

      setTimeout(() => {
        document.body.style.overflow = '';
        navLogo.style.transition = '';
        splash.remove();
      }, 460);
    }, 680);
  }
}

/* ─────────────────────────────────────────────
   PROJECT DATA & STORE (100% from user's site)
───────────────────────────────────────────── */
const PROJECTS = [
  {
    id: 'PROJ-001',
    title: 'The Opportunistic Network Environment (ONE) Simulator',
    period: '2023 – 2024',
    employer: 'East West University',
    my_role: 'Lead Researcher',
    status: 'Completed',
    image: 'assets/dtn_mesh.jpg',
    tags: ['Networks & Systems', 'Research'],
    tech_stack: ['Delay-Tolerant Networking', 'ONE Simulator', 'Java', 'Python'],
    description: 'This research delves into optimizing Delay-Tolerant Networking (DTN) protocols to enhance emergency communication systems in disrupted environments, particularly natural disasters. The ONE simulator was utilized to simulate realistic scenarios where connectivity is unreliable or unavailable.',
    bullets: [
      'Analysis of Current DTN Protocols',
      'Real-World Disaster Simulations',
      'Optimized Routing Protocols',
      'Mobile Application Development'
    ],
    links: { demo: 'https://github.com/asicoltd' }
  },
  {
    id: 'PROJ-002',
    title: 'AI-Driven News Recommendation System',
    period: '2023 – 2024',
    employer: 'East West University',
    my_role: 'ML Researcher',
    status: 'Completed',
    image: 'assets/graph_ids.jpg',
    tags: ['AI / ML', 'Research'],
    tech_stack: ['Neural Collaborative Filtering', 'PyTorch', 'Python', 'MIND Dataset'],
    description: 'Developed a personalized news recommendation system leveraging Neural Collaborative Filtering (NCF) to combine content-based and collaborative filtering techniques for large-scale datasets.',
    bullets: [
      'Implemented Neural Collaborative Filtering (NCF)',
      'Hybrid Recommendation Approach',
      'Model Optimization with Checkpointing',
      'Performance Evaluation Metrics'
    ],
    links: { demo: 'https://github.com/asicoltd/EWU_MIND' }
  },
  {
    id: 'PROJ-003',
    title: 'AI-Based Chess Bot',
    period: '2023 – 2024',
    employer: 'Independent Project',
    my_role: 'Developer',
    status: 'Completed',
    image: 'assets/ai_chess.jpg',
    tags: ['AI / ML'],
    tech_stack: ['Python', 'Q-learning', 'Deep Q-Networks (DQN)', 'Monte Carlo Tree Search (MCTS)'],
    description: 'Developed an AI-powered chess bot that utilizes reinforcement learning techniques such as Q-learning and Deep Q-Networks (DQN) to learn and improve its gameplay.',
    bullets: [
      'Reinforcement Learning Implementation',
      'Monte Carlo Tree Search (MCTS)',
      'Competitive Performance',
      'User Interface with Difficulty Levels'
    ],
    links: { demo: 'https://github.com/asicoltd' }
  },
  {
    id: 'PROJ-004',
    title: 'ASICoin – Blockchain-Based Cryptocurrency',
    period: '2022 – 2023',
    employer: 'Blockchain Research',
    my_role: 'Architect',
    status: 'Prototype',
    image: 'assets/crypto_quant.jpg',
    tags: ['Quant & Blockchain', 'Networks & Systems'],
    tech_stack: ['Blockchain', 'AI', 'Post-Quantum Cryptography', 'Layer 2 Solutions'],
    description: 'ASICoin is a blockchain-based cryptocurrency project aiming to integrate AI-driven fraud detection and post-quantum cryptographic security for future-proof network protection.',
    bullets: [
      'AI-Enhanced Fraud Detection',
      'Post-Quantum Cryptography Research',
      'Decentralized Applications (dApps)',
      'Layer 2 Solutions Integration'
    ],
    links: { demo: 'https://github.com/asicoltd' }
  },
  {
    id: 'PROJ-005',
    title: 'Inventory Management Software for Medicine Shop',
    period: '2021',
    employer: 'Client Project',
    my_role: 'Full-Stack Developer',
    status: 'Deployed',
    tags: ['Tools & Utilities', 'Web Dev'],
    tech_stack: ['PHP', 'MySQL Database'],
    description: 'Streamlines day-to-day operations of managing medicine stock, processing sales, and optimizing inventory levels with real-time data insights.',
    bullets: [
      'Real-Time Stock Updates',
      'Sales Tracking & Reporting',
      'Automated Reorder Alerts',
      'Expiry Date Tracking'
    ],
    links: { demo: 'https://github.com/asicoltd' }
  },
  {
    id: 'PROJ-006',
    title: 'Sudoku Solver',
    period: '2021',
    employer: 'Algorithmic Systems',
    my_role: 'Developer',
    status: 'Completed',
    tags: ['Networks & Systems', 'Tools & Utilities'],
    tech_stack: ['C', 'Backtracking', 'Constraint Propagation'],
    description: 'An efficient Sudoku solver leveraging backtracking, recursion, and constraint propagation to find solutions for 9x9 grids.',
    bullets: [
      'High Accuracy (100% valid puzzles)',
      'Optimized Speed with Constraint Propagation',
      'Advanced Validation System',
      'Handles Extreme Cases'
    ],
    links: { demo: 'https://github.com/asicoltd' }
  },
  {
    id: 'PROJ-007',
    title: 'Candlestick Detection Trading Bot',
    period: '2023 – 2024',
    employer: 'Quantitative Research',
    my_role: 'Quant Developer',
    status: 'Operational',
    image: 'assets/crypto_quant.jpg',
    tags: ['Quant & Blockchain', 'AI / ML'],
    tech_stack: ['Python', 'LSTM', 'Ichimoku Cloud', 'Bollinger Bands', 'Deep Q-Learning'],
    description: 'AI-driven trading bot for real-time market analysis using deep learning, technical indicators, and reinforcement learning for autonomous strategy refinement.',
    bullets: [
      'LSTM for Time-Series Forecasting',
      'Ichimoku Cloud Analysis',
      'Deep Q-Learning Integration',
      'Backtesting Strategies'
    ],
    links: { demo: 'https://github.com/asicoltd' }
  },
  {
    id: 'PROJ-008',
    title: 'Sentiment Analysis for Cryptocurrency Price Prediction',
    period: '2023',
    employer: 'Research Project',
    my_role: 'ML Engineer',
    status: 'Completed',
    tags: ['Quant & Blockchain', 'AI / ML'],
    tech_stack: ['Python', 'NLP', 'TensorFlow', 'Keras'],
    description: 'Sentiment analysis module enhancing cryptocurrency price prediction by analyzing real-time news and social media sentiment integrated with LSTM models.',
    bullets: [
      'Sentiment Analysis on Crypto News',
      'Data Pipeline Development',
      'LSTM Model with Sentiment Features',
      'Backtesting Strategies'
    ],
    links: { demo: 'https://github.com/asicoltd' }
  },
  {
    id: 'PROJ-009',
    title: 'Ethereum Price Prediction Using LSTM',
    period: '2023',
    employer: 'Quantitative Research',
    my_role: 'Lead Author',
    status: 'Published Tool',
    tags: ['Quant & Blockchain', 'Research'],
    tech_stack: ['Python', 'PyTorch', 'LSTM', 'Technical Indicators'],
    description: 'LSTM networks predict Ethereum price trends by analyzing historical Bitcoin data with technical indicators and sentiment analysis integration.',
    bullets: [
      'LSTM-Based Deep Learning Model',
      'Integration of Technical Indicators',
      'Model Optimization',
      'Backtesting System'
    ],
    links: { demo: 'https://github.com/asicoltd/Temporal-Analysis-of-Cryptocurrency-Prices-LSTM-Based-ETH-Price-Prediction-from-BTC-Data' }
  },
  {
    id: 'PROJ-010',
    title: 'Employee Management System',
    period: '2020',
    employer: 'Software Development',
    my_role: 'Desktop Developer',
    status: 'Completed',
    tags: ['Tools & Utilities'],
    tech_stack: ['Java', 'Swing'],
    description: 'Comprehensive solution for managing employee data, payroll, attendance, and performance with an easy-to-use interface.',
    bullets: [
      'Employee Data Management',
      'Attendance Tracking',
      'Payroll Generation',
      'Real-Time Reporting'
    ],
    links: { demo: 'https://github.com/asicoltd' }
  },
  {
    id: 'PROJ-011',
    title: 'Lending Library Management System',
    period: '2020',
    employer: 'Software Development',
    my_role: 'Developer',
    status: 'Completed',
    tags: ['Tools & Utilities'],
    tech_stack: ['Java', 'Swing'],
    description: 'Software solution for managing books, patrons, and lending transactions with features for checkouts, returns, and inventory tracking.',
    bullets: [
      'Book Inventory Management',
      'Patron Management',
      'Search & Filtering',
      'Due Date Tracking'
    ],
    links: { demo: 'https://github.com/asicoltd' }
  },
  {
    id: 'PROJ-012',
    title: 'Ride Sharing Simulation System',
    period: '2022',
    employer: 'Systems Simulation',
    my_role: 'Developer',
    status: 'Completed',
    tags: ['Networks & Systems', 'Research'],
    tech_stack: ['C', 'C++', 'Simulation', 'Optimization Algorithms'],
    description: 'Simulates and optimizes ride-sharing network operations modeling traffic conditions, vehicle availability, and user demand.',
    bullets: [
      'Demand & Supply Modeling',
      'Dynamic Pricing',
      'Vehicle Assignment Algorithm',
      'Simulation Engine'
    ],
    links: { demo: 'https://github.com/asicoltd' }
  },
  {
    id: 'PROJ-013',
    title: 'Caesar Cipher Decoding Tool For Scouts',
    period: '2022',
    employer: 'Samatat Open Scout Group',
    my_role: 'Lead Developer',
    status: 'Live Web Tool',
    tags: ['Tools & Utilities', 'Web Dev'],
    tech_stack: ['JavaScript', 'Caesar Cipher', 'Word Validation', 'Cryptography'],
    description: 'Web-based application that decodes sentences using Caesar cipher shifts and reverse string decoding with word validation highlighting.',
    bullets: [
      'Caesar Cipher Decoding',
      'Reverse String Decoding',
      'Word Validation',
      'Interactive Interface'
    ],
    links: { demo: 'https://asicoltd.github.io/ScoutingHacks/pages/code&cipher/cc.html' }
  },
  {
    id: 'PROJ-014',
    title: 'Map Generation Tool',
    period: '2022',
    employer: 'Scouting Hacks',
    my_role: 'Author',
    status: 'Live Web Tool',
    tags: ['Tools & Utilities', 'Web Dev'],
    tech_stack: ['JavaScript', 'D3.js', 'Interactive Map', 'Geometric Calculations'],
    description: 'Interactive tool for plotting points on a coordinate system based on degree and step inputs with zoom, pan, and point info toggling.',
    bullets: [
      'Interactive Map',
      'Zoom & Pan Support',
      'Dynamic Point Generation',
      'Point Info Toggle'
    ],
    links: { demo: 'https://asicoltd.github.io/ScoutingHacks/pages/mapMaker/mm.html' }
  }
];

const PROJECT_STORE = {};
PROJECTS.forEach(p => {
  PROJECT_STORE[p.id] = { proj: p, assets: [] };
});

/* ─────────────────────────────────────────────
   SKILLS DATA (Exact 9 categories from user's site)
───────────────────────────────────────────── */
const SKILLS = {
  'Programming Languages': [
    'C', 'C++', 'Java', 'Python', 'JavaScript', 'PHP'
  ],
  'Tools & Technologies': [
    'TensorFlow', 'PyTorch', 'CUDA', 'Linux', 'Flask', 'MERN Stack', 'OpenCV'
  ],
  'AI & Machine Learning': [
    'Deep Learning', 'CNN', 'LSTM', 'Transformers', 'Autoencoders', 'Reinforcement Learning'
  ],
  'Blockchain & Cryptography': [
    'Consensus Algorithms', 'Smart Contracts', 'Post-Quantum Cryptography', 'Decentralized Apps'
  ],
  'Data Science & Analytics': [
    'Feature Engineering', 'Bayesian Optimization', 'GMM', 'Time Series Analysis'
  ],
  'Web & Backend Development': [
    'Full-Stack (MERN)', 'Flask APIs', 'RESTful Services', 'Cloud Deployment'
  ],
  'Embedded Systems & IoT': [
    'Raspberry Pi', 'Arduino', 'Wireless Networking', 'IoT Security'
  ],
  'Algorithms & Optimization': [
    'Ensemble Learning', 'Meta-Learning', 'Heuristic Optimization', 'Genetic Algorithms'
  ],
  'Operating Systems & Cybersecurity': [
    'Kali', 'Parrot', 'Manjaro', 'Ubuntu', 'Airgeddon', 'Wireshark', 'Nmap', 'Aircrack-ng', 'Metasploit'
  ]
};

/* ─────────────────────────────────────────────
   MOMENTS / GALLERY DATA
───────────────────────────────────────────── */
const CERTS = [
  { path: 'assets/dtn_mesh.jpg', caption: 'Opportunistic Delay-Tolerant Networking Simulation — The ONE Simulator' },
  { path: 'assets/graph_ids.jpg', caption: 'Momentum-Contrastive Spatio-Temporal Graph Attention Networks (MC-STGAT-IDS)' },
  { path: 'assets/medical_vision.jpg', caption: 'Deep Learning Pediatric Disease & Endoscopic Ulcer Vision (Springer LNNS)' },
  { path: 'assets/crypto_quant.jpg', caption: 'Quantitative Algorithmic Trading & Deep Reinforcement Learning Forecasting' },
  { path: 'assets/ai_chess.jpg', caption: 'Heuristic Reinforcement Learning & Alpha-Beta Game Engine' },
  { path: '../profile.jpg', caption: 'Md. Asif Hasan — Profile Portrait' },
  { path: '../profile2.jpg', caption: 'Academic & Laboratory Activities — East West University' }
];

/* ─────────────────────────────────────────────
   LIGHTBOX
───────────────────────────────────────────── */
const lightbox    = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCap = document.getElementById('lightbox-caption');

function openLightbox(src, caption) {
  if (!lightbox) return;
  lightboxImg.src = src;
  lightboxCap.textContent = caption || '';
  lightbox.classList.add('active');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  setTimeout(() => { lightboxImg.src = ''; }, 300);
}

const lbClose = document.querySelector('.lightbox-close');
if (lbClose) lbClose.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeProjectModal();
  }
});

/* ─────────────────────────────────────────────
   PROJECT MODAL
───────────────────────────────────────────── */
function openProjectModal(projId) {
  const entry = PROJECT_STORE[projId];
  if (!entry) return;
  const { proj } = entry;

  const metaEl = document.querySelector('.pm-meta');
  if (metaEl) metaEl.textContent = [proj.employer, proj.period].filter(Boolean).join(' · ');

  const titleEl = document.querySelector('.pm-title');
  if (titleEl) titleEl.textContent = proj.title;

  const roleEl = document.querySelector('.pm-role');
  if (roleEl) roleEl.textContent = proj.my_role || '';

  const statusEl = document.querySelector('.pm-status');
  if (statusEl) statusEl.textContent = proj.status || '';

  const descEl = document.querySelector('.pm-desc');
  if (descEl) {
    let bulletsHTML = '';
    if (proj.bullets && proj.bullets.length) {
      bulletsHTML = `<ul style="margin-top:14px; padding-left:20px; line-height:1.8; color:var(--text-secondary);">
        ${proj.bullets.map(b => `<li><i class="fa-solid fa-check" style="color:var(--accent); margin-right:8px;"></i>${b}</li>`).join('')}
      </ul>`;
    }
    descEl.innerHTML = proj.description + bulletsHTML;
  }

  const tags = (proj.tags || []).map(t => `<span class="tag">${t}</span>`).join('');
  const tagsEl = document.querySelector('.pm-tags');
  if (tagsEl) tagsEl.innerHTML = tags;

  const tech = (proj.tech_stack || []).map(t => `<span class="tag">${t}</span>`).join('');
  const techEl = document.querySelector('.pm-tech');
  if (techEl) {
    techEl.innerHTML = tech ? `<div class="pm-section-label">Stack</div>${tech}` : '';
  }

  const l = proj.links || {};
  const extLinks = [];
  if (l.demo) {
    extLinks.push(`<a href="${l.demo}" target="_blank" rel="noopener" class="pm-extlink"><i class="fa-brands fa-github"></i> Project Link</a>`);
  }
  const linksEl = document.querySelector('.pm-links');
  if (linksEl) linksEl.innerHTML = extLinks.join('');

  const modal = document.getElementById('proj-modal');
  if (modal) {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

function closeProjectModal() {
  const modal = document.getElementById('proj-modal');
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ─────────────────────────────────────────────
   NAVBAR — scroll behaviour + mobile menu
───────────────────────────────────────────── */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const navLinks  = document.querySelector('.nav-links');
  const hamburger = document.querySelector('.nav-hamburger');

  const onScroll = () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ─────────────────────────────────────────────
   NAV LINK HIGHLIGHT — active on scroll
───────────────────────────────────────────── */
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ─────────────────────────────────────────────
   FADE-IN SECTIONS
───────────────────────────────────────────── */
function initFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ─────────────────────────────────────────────
   SKILLS RENDER
───────────────────────────────────────────── */
function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  grid.innerHTML = Object.entries(SKILLS).map(([category, items]) => `
    <div class="skill-group">
      <div class="skill-group-title">${category}</div>
      <div class="skill-tags">
        ${items.map(item => `<span class="skill-tag">${item}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

/* ─────────────────────────────────────────────
   CERTS GALLERY RENDER
───────────────────────────────────────────── */
function renderCerts() {
  const gallery = document.getElementById('certs-gallery');
  if (!gallery) return;

  gallery.innerHTML = CERTS.map(cert => `
    <div class="cert-thumb" role="button" tabindex="0"
         onclick="openLightbox('${cert.path}', '${cert.caption}')"
         onkeydown="if(event.key==='Enter')openLightbox('${cert.path}','${cert.caption}')">
      <img src="${cert.path}" alt="${cert.caption}" loading="lazy">
      <div class="cert-thumb-overlay">
        <i class="fa-solid fa-expand"></i>
      </div>
    </div>
  `).join('');
}

/* ─────────────────────────────────────────────
   PROJECTS RENDER & FILTER TABS
───────────────────────────────────────────── */
function getPeriodYear(period) {
  if (!period) return '';
  const match = period.match(/(\d{4})/g);
  if (!match) return '';
  return match[match.length - 1];
}

function buildProjectCard(proj) {
  const year      = getPeriodYear(proj.period);
  const tags      = (proj.tags || []).slice(0, 4);
  const tagsHTML  = tags.map(t => `<span class="tag">${t}</span>`).join('');
  const descShort = proj.description
    ? (proj.description.length > 170 ? proj.description.substring(0, 170) + '…' : proj.description)
    : '';

  const linkHTML = proj.links && proj.links.demo
    ? `<a href="${proj.links.demo}" target="_blank" rel="noopener" class="project-link" onclick="event.stopPropagation()">
         <i class="fa-brands fa-github"></i> Link
       </a>`
    : '';

  const thumbHTML = proj.image
    ? `<div class="project-thumb has-thumb">
        <img src="${proj.image}" alt="${proj.title}" loading="lazy">
       </div>`
    : `<div class="project-thumb no-thumb">
        <div class="no-thumb-inner">
          <div class="no-thumb-label">${proj.tags && proj.tags[0] ? proj.tags[0] : 'Project'}</div>
          <div class="no-thumb-title">${proj.title}</div>
        </div>
      </div>`;

  return `
    <div class="project-card" data-tags='${JSON.stringify(proj.tags || [])}' onclick="openProjectModal('${proj.id}')" style="cursor:pointer">
      ${thumbHTML}
      <div class="project-info">
        ${year ? `<div class="project-year">${year}</div>` : ''}
        <div class="project-title">${proj.title}</div>
        <p class="project-desc">${descShort}</p>
        <div class="project-tags">${tagsHTML}</div>
        <div class="project-links">${linkHTML}</div>
      </div>
    </div>
  `;
}

function renderProjects(filter = 'all') {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => (p.tags || []).includes(filter));

  if (!filtered.length) {
    grid.innerHTML = '<div class="projects-loading">No projects found in this category.</div>';
    return;
  }

  grid.innerHTML = filtered.map(buildProjectCard).join('');
}

function initProjectFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-filter');
      renderProjects(filter);
    });
  });
}

/* ─────────────────────────────────────────────
   3D GALAXY / SPACE BACKGROUND (Three.js)
───────────────────────────────────────────── */
function setupSpaceScene() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03030f);

  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 100;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: false
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  function createStarTexture() {
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 4;
    const ctx = c.getContext('2d');
    ctx.beginPath();
    ctx.arc(2, 2, 1.2, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  const starTexture = createStarTexture();

  // 1. MAIN STARFIELD: 25,000 stars
  const starCount = 25000;
  const starGeometry = new THREE.BufferGeometry();
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const starSizes = new Float32Array(starCount);

  for (let i = 0; i < starCount; i++) {
    const r = 40 + Math.pow(Math.random(), 0.5) * 160;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    starPositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    starPositions[i * 3 + 2] = r * Math.cos(phi);

    const rand = Math.random();
    if (rand < 0.7) {
      starColors[i * 3]     = 0.9 + Math.random() * 0.1;
      starColors[i * 3 + 1] = 0.9 + Math.random() * 0.1;
      starColors[i * 3 + 2] = 1.0;
    } else if (rand < 0.9) {
      starColors[i * 3]     = 1.0;
      starColors[i * 3 + 1] = 0.85 + Math.random() * 0.15;
      starColors[i * 3 + 2] = 0.6 + Math.random() * 0.3;
    } else {
      starColors[i * 3]     = 1.0;
      starColors[i * 3 + 1] = 0.5 + Math.random() * 0.3;
      starColors[i * 3 + 2] = 0.3 + Math.random() * 0.3;
    }

    const distanceFactor = 1 - (r - 40) / 160;
    const brightnessFactor = 0.5 + Math.random() * 0.5;
    starSizes[i] = (0.1 + brightnessFactor * 0.3) * (0.7 + distanceFactor * 0.6);
  }

  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  starGeometry.setAttribute('size', new THREE.BufferAttribute(starSizes, 1));

  const starMaterial = new THREE.PointsMaterial({
    size: 0.2,
    vertexColors: true,
    map: starTexture,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
    transparent: true,
    opacity: 1,
    depthWrite: false
  });

  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  // 2. DISTANT TINY STARS: 15,000
  const distantCount = 15000;
  const distantGeo = new THREE.BufferGeometry();
  const distantPos = new Float32Array(distantCount * 3);

  for (let i = 0; i < distantCount; i++) {
    const r = 150 + Math.random() * 150;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    distantPos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    distantPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    distantPos[i * 3 + 2] = r * Math.cos(phi);
  }

  distantGeo.setAttribute('position', new THREE.BufferAttribute(distantPos, 3));
  const distantMat = new THREE.PointsMaterial({
    size: 0.08,
    color: 0x888888,
    map: starTexture,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.6,
    depthWrite: false
  });
  const distantStars = new THREE.Points(distantGeo, distantMat);
  scene.add(distantStars);

  // 3. MILKY WAY DISC: 8,000 stars
  const mwCount = 8000;
  const mwGeo = new THREE.BufferGeometry();
  const mwPos = new Float32Array(mwCount * 3);
  const mwCol = new Float32Array(mwCount * 3);

  for (let i = 0; i < mwCount; i++) {
    const r = 60 + Math.random() * 120;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.PI / 2 + (Math.random() - 0.5) * 0.6;

    mwPos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    mwPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.3;
    mwPos[i * 3 + 2] = r * Math.cos(phi);

    mwCol[i * 3]     = 1.0;
    mwCol[i * 3 + 1] = 0.9;
    mwCol[i * 3 + 2] = 0.8;
  }

  mwGeo.setAttribute('position', new THREE.BufferAttribute(mwPos, 3));
  mwGeo.setAttribute('color', new THREE.BufferAttribute(mwCol, 3));

  const mwMat = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    map: starTexture,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.4,
    depthWrite: false
  });
  const milkyWay = new THREE.Points(mwGeo, mwMat);
  scene.add(milkyWay);

  // Interaction
  let mouseX = 0, mouseY = 0;
  let targetRotY = 0, targetRotX = 0;
  let currentRotY = 0, currentRotX = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? scrollY / maxScroll : 0;
    targetRotY = percent * Math.PI * 1.5;
    targetRotX = Math.sin(percent * Math.PI) * 0.1;
  }, { passive: true });

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);

    currentRotY += (targetRotY - currentRotY) * 0.015;
    currentRotX += (targetRotX - currentRotX) * 0.015;

    const rotY = currentRotY + mouseX * 0.02;
    const rotX = currentRotX + mouseY * 0.01;

    distantStars.rotation.y = rotY * 0.3;
    distantStars.rotation.x = rotX * 0.2;

    stars.rotation.y = rotY * 0.6;
    stars.rotation.x = rotX * 0.4;

    milkyWay.rotation.y = rotY * 0.5;
    milkyWay.rotation.x = rotX * 0.3;

    camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.005;
    camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.005;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  animate();
}

/* ─────────────────────────────────────────────
   INITIALIZE
───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  setupSpaceScene();
  initSplash();
  initNavbar();
  initNavHighlight();
  initFadeIn();
  renderSkills();
  renderCerts();
  renderProjects('all');
  initProjectFilters();
});
