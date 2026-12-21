/**
 * Paul Rajeevan — Modern Single-Page Static Portfolio JavaScript
 * Handles Theme Toggling, Modals, Tab Filtering, Scrollspy, Clipboard & Forms
 */

(function () {
  'use strict';

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  if ('IntersectionObserver' in window && !prefersReducedMotion()) {
    document.documentElement.classList.add('js-motion-ready');
  }

  let stageController = null;

  // ----------------------------------------------------------------------------
  // Data Store: Project Details
  // ----------------------------------------------------------------------------
  const PROJECTS_DATA = {
    'dayflow-pwa': {
      title: 'DayFlow Hub — Passkey Productivity PWA',
      category: 'Cloudflare Workers & D1 Full-Stack PWA',
      description: 'A private, installable Progressive Web App running on Cloudflare Workers, Hono, and D1 SQLite that unifies Daily Journal Google Docs, Gemini AI end-of-day reviews, and a live two-way Budget Tracker Google Sheet behind hardware/biometric Passkey login.',
      highlights: [
        'Passwordless WebAuthn/FIDO2 Passkey authentication (Windows Hello, Touch ID, Face ID, Android fingerprint, security keys) with multi-device management and AES-256-GCM encrypted token storage.',
        'Google Drive & Docs integration for reading, editing, creating, and running grounded 4-part Gemini AI Daily Journal reviews (Snapshot, Positives, Negatives, Improvements) with carry-over checklists.',
        'Live two-way Google Sheets Budget Tracker (LKR) featuring descending logs (latest entry first), AI natural-language entry parsing, Recharts analytics, and formula-safe Planned Budget updates protecting SUMIFS/SUM/SPARKLINE cells.',
        'Full CI/CD pipeline with GitHub Actions (PWA build, D1 SQL migration checks, Worker typecheck, Wrangler dry-run, live smoke tests), Dependabot, and automatic Cloudflare Workers Builds.'
      ],
      tags: ['Cloudflare Workers', 'Cloudflare D1', 'Hono', 'React 19', 'TypeScript', 'WebAuthn Passkeys', 'Gemini AI'],
      link: 'https://github.com/paulrajeevan/dayflow-pwa',
      liveUrl: 'https://dayflow-pwa.paulrajeevannimal.workers.dev'
    },
    'uom-timetable': {
      title: 'UoM ITFac — Personal Academic Timetable PWA',
      category: 'Cloudflare Workers & D1 Full-Stack PWA',
      description: 'A mobile-first, installable Progressive Web App built on Cloudflare Workers and D1 SQLite for University of Moratuwa Faculty of IT students to manage official timetables, LMS group/lab allocations, strike/online classes, special workshops, and lock-screen class reminders.',
      highlights: [
        'Automated PDF/Excel timetable and LMS group/lab allocation parsing (pdfjs-dist + xlsx) with automatic student index detection and group-filtered views.',
        'Smart Paste announcement parser, Special Workshops manager, and 1-click University Strike / Online Video Conference Hub (Zoom/Teams/LMS fallback).',
        'Native RFC 8291 Web Push notifications (aes128gcm + VAPID) dispatched every 5 minutes via Cloudflare Cron Triggers to subscribed phones and desktops.',
        'Private PBKDF2-SHA256 + D1 HttpOnly session login, offline-capable PWA Service Worker, and mobile-responsive Agenda + Grid navigation.'
      ],
      tags: ['Cloudflare Workers', 'Cloudflare D1', 'React 19', 'TypeScript', 'Tailwind CSS', 'PWA / Web Push'],
      link: 'https://github.com/paulrajeevan/uom-timetable',
      liveUrl: 'https://uom-timetable.paulrajeevannimal.workers.dev'
    },
    'fit26-groups': {
      title: 'UoM FIT B26 — Microcontroller Project Group Finder',
      category: 'Cloudflare Workers & D1 Full-Stack Web App',
      description: 'A zero-cost, mobile-responsive group and member matchmaking platform built for University of Moratuwa Faculty of IT (Batch 26) Microcontroller-based projects (IS1901/IN1901). Enforces official 5-member, 3-district, and stream/gender composition rules live on the edge.',
      highlights: [
        'Mandatory Student Profiles with strict index number validation (26XXXX[A-Z]), 4-digit PIN authentication, and a My Profile request dashboard with active-request button locking.',
        'Real-time rule engine checking Combo A/B/C stream-gender quotas, minimum distinct Sri Lankan districts, and automated 2-group Smart Merge suggestions.',
        'Direct WhatsApp DM matching links, mobile-first layout, and persistent Light / Dark theme switching.',
        'Role-based Batch Rep and Super Admin management panels on Cloudflare D1 SQLite with audit logs, CSV exports, and rep verification.'
      ],
      tags: ['Cloudflare Workers', 'Cloudflare D1', 'JavaScript', 'HTML5 / CSS3', 'REST API', 'HMAC Auth'],
      link: 'https://github.com/paulrajeevan/uom-fit-b26-groups',
      liveUrl: 'https://fit26-groups.paulrajeevannimal.workers.dev'
    },
    'learnymo': {
      title: 'LearnyMo — Topic-First Learning & Tutoring Platform',
      category: 'Full-Stack MERN Marketplace',
      description: 'A full-stack educational marketplace built with the MERN stack (MongoDB, Express.js, React 19, Node.js) for Sri Lankan O/L and A/L students and verified teachers. Unlike traditional full-year tuition models, LearnyMo enables students to book classes for the exact Topic, Unit, Past Paper, or Full Subject they need on demand.',
      highlights: [
        '7 flexible class booking formats (1-to-1 Sessions, Group, Topic, Unit, Paper, Full Subject, and Multi-Day Series) with protected chat and an 80% / 20% teacher wallet split.',
        'Interactive O/L & A/L syllabus tracker with live "Not Clear" topic demand matching that alerts verified teachers to student demand.',
        'Built-in 1–4–7 scientific spaced-repetition study planner (Day 1 Learn • Day 4 Review • Day 7 Recall & Test).',
        'Role-based JWT authentication & authorization across Student, Verified Teacher, and Admin portals with a credential verification queue.'
      ],
      tags: ['MongoDB', 'Express.js', 'React 19', 'Node.js', 'Tailwind CSS', 'JWT Auth'],
      link: 'https://github.com/paulrajeevan/Uki-Final-Project'
    },
    'al-ict': {
      title: 'AL-ICT Notes Hub',
      category: 'Educational Web Platform',
      description: 'A comprehensive digital repository and educational web portal designed specifically for Sri Lankan Advanced Level (A/L) students pursuing the ICT stream in Tamil Medium. Built to democratize access to high-standard study materials and eliminate educational resource disparities.',
      highlights: [
        'Curated Tamil medium theory notes spanning core syllabus modules.',
        'Extensive searchable archive of government past papers and marking schemes from 2011 through 2024.',
        'Tuition & educator directory connecting students with verified subject tutors across Sri Lanka.',
        'Zero-latency static architecture optimized for low-bandwidth mobile connections.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Sri Lanka Exams', 'A/L ICT', 'Tamil Medium'],
      link: 'https://github.com/paulrajeevan/AL-ICT'
    },
    'gesture-snake': {
      title: 'AI Gesture Snake',
      category: 'Computer Vision & Browser Gaming',
      description: 'A browser-based reimagining of the iconic Snake game controlled entirely through real-time hand gestures. By utilizing Google MediaPipe hand landmark tracking directly in JavaScript, all computer vision calculations occur 100% locally on the user device without needing cloud video streams or external servers.',
      highlights: [
        'Real-time 21-point 3D hand landmark recognition in the browser at 60 FPS.',
        'Zero-install web experience built with plain HTML, CSS, and vanilla JavaScript.',
        'Dynamic gesture mapping (thumb-to-finger orientation vector calculations for directional movement).',
        'Built-in webcam permission handler and privacy-first local processing guarantee.'
      ],
      tags: ['MediaPipe', 'Computer Vision', 'Canvas API', 'Vanilla JavaScript', 'AI Gaming'],
      link: 'https://github.com/paulrajeevan/ai-gesture-snake'
    },
    'netblocker': {
      title: 'NetBlocker Android',
      category: 'Android System Utility (Root)',
      description: 'An open-source Android firewall utility built in Kotlin for rooted devices. It gives users complete sovereignty over their data by enabling or blocking internet connectivity (Wi-Fi and cellular) on an individual application level through low-level Linux IPTables rules.',
      highlights: [
        'Direct integration with root shell commands to inject granular iptables packet-filtering chains.',
        'Prevents unwanted background telemetry, ads, and data usage on a per-UID basis.',
        'Lightweight, clean toggle user interface with instant permission feedback.',
        'Zero persistent battery drain compared to local VPN-based blocking implementations.'
      ],
      tags: ['Kotlin', 'Android SDK', 'IPTables', 'Linux Shell', 'Root Security'],
      link: 'https://github.com/paulrajeevan/NetBlocker'
    },
    'hotspot-controller': {
      title: 'HotspotController Android',
      category: 'Mobile Networking & Security',
      description: 'An advanced Android network management utility crafted for rooted hardware. It intercepts tethering traffic on the mobile hotspot interface and provides a dashboard to monitor, dynamically whitelist, or instantly ban specific client devices by IP or MAC address.',
      highlights: [
        'Real-time connected peer discovery by parsing ARP table (/proc/net/arp).',
        'Dynamic rule generation for FORWARD iptables chain to drop malicious or bandwidth-heavy clients.',
        'Root-executed shell commands packaged inside an ergonomic Kotlin UI.',
        'Designed to give users desktop-router grade control directly from their smartphone.'
      ],
      tags: ['Kotlin', 'Android Root', 'IPTables', 'ARP Inspection', 'Mobile Network'],
      link: 'https://github.com/paulrajeevan/HotspotController'
    },
    'hybridos': {
      title: 'HybridOS Kernel',
      category: 'Systems & Operating System Development',
      description: 'A practical, bare-metal operating system engineering project started to master low-level computing, x86 assembly, CPU protected modes, interrupt handling, and kernel architecture. The long-term architectural goal is exploring hybrid runtime compatibility for Linux ELF and Windows PE binaries side-by-side.',
      highlights: [
        'Custom 2-stage x86 bootloader initializing Real Mode and transitioning to 32-bit Protected Mode.',
        'Interrupt Descriptor Table (IDT) and Global Descriptor Table (GDT) configuration from scratch.',
        'Custom VGA driver and basic memory paging management.',
        'Exploration of binary execution compatibility layers at the kernel level.'
      ],
      tags: ['Assembly (NASM)', 'C', 'Kernel Dev', 'x86 Architecture', 'Systems Programming'],
      link: 'https://github.com/paulrajeevan/HybridOS'
    },
    'local-ai-telegram': {
      title: 'Local AI Telegram Bridge',
      category: 'AI Assistant & Automation',
      description: 'A private, self-hosted integration bridging locally running Ollama LLMs (such as Llama 3, Mistral, and DeepSeek) with Telegram bots. It allows you to converse with your local workstation models from your mobile phone anywhere in the world without exposing your personal queries to cloud providers.',
      highlights: [
        'Zero cloud token costs: operates entirely on your personal GPU/CPU via Ollama.',
        'End-to-end privacy: your messages and data never touch third-party AI logging servers.',
        'Asynchronous Python architecture with webhook or long-polling support.',
        'Custom system prompts and support for multi-turn conversational context.'
      ],
      tags: ['Python', 'Ollama API', 'Telegram Bot API', 'Local AI', 'Automation'],
      link: 'https://github.com/paulrajeevan'
    },
    'rps-game': {
      title: 'Rock Paper Scissors AI Game',
      category: 'Web AI & Machine Learning',
      description: 'An interactive webcam-powered browser game that utilizes deep learning image classification to play Rock Paper Scissors in real time. Trained using Google Teachable Machine and deployed client-side using TensorFlow.js.',
      highlights: [
        'Real-time video frame inference running directly in the browser via WebGL.',
        'Clean score tracking, countdown round triggers, and game state audio/visual cues.',
        'Accessible to anyone with a standard webcam without needing specialized AI accelerators.'
      ],
      tags: ['JavaScript', 'Teachable Machine', 'TensorFlow.js', 'Webcam AI', 'Browser Gaming'],
      link: 'https://github.com/paulrajeevan/rps-game'
    }
  };

  // ----------------------------------------------------------------------------
  // 1. Theme Management (Light / Dark Mode with Persistence)
  // ----------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');

  function initTheme() {
    const savedTheme = localStorage.getItem('pr_theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }

  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('pr_theme', newTheme);
    showToast(`Switched to ${newTheme} mode`, 'info', 2000);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  // ----------------------------------------------------------------------------
  // 2. Mobile Drawer Navigation
  // ----------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-cta');

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // ----------------------------------------------------------------------------
  // 3. Sticky Header, Scroll Progress, Scrollspy & Scroll-to-Top Button
  // ----------------------------------------------------------------------------
  const siteHeader = document.getElementById('site-header');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const sections = document.querySelectorAll('section[id]');
  let scrollTicking = false;

  function handleScroll() {
    const scrollY = window.scrollY;

    // Scroll progress bar (GPU scaleX)
    if (scrollProgressBar) {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      scrollProgressBar.style.transform = `scaleX(${progress})`;
    }

    // Header shadow transition
    if (siteHeader) {
      if (scrollY > 30) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }

    // Scroll-to-top visibility
    if (scrollTopBtn) {
      if (scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }

    // Scrollspy active anchor update
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  }

  function onScrollThrottled() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      handleScroll();
      scrollTicking = false;
    });
  }

  window.addEventListener('scroll', onScrollThrottled, { passive: true });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      if (stageController && stageController.isActive()) {
        stageController.goToStage(0, { scrollToTop: true });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    });
  }

  // ----------------------------------------------------------------------------
  // 4. Power Stack Cluster Config & Orbit / Spotlight Controller
  // ----------------------------------------------------------------------------
  // Tweak cluster names, descriptions, icons, or project-matching keywords here
  const STACK_CLUSTERS = {
    'frontend-mobile': {
      title: 'Frontend & Mobile',
      subtitle: 'Web interfaces, SSR frameworks, and native/cross-platform mobile apps.',
      icon: 'fa-solid fa-layer-group',
      countLabel: '6 Tools',
      keywords: ['javascript', 'typescript', 'html5', 'tailwind', 'react', 'pwa', 'flutter', 'kotlin', 'android'],
      categories: ['web', 'mobile']
    },
    'backend-db': {
      title: 'Backend & Databases',
      subtitle: 'API runtimes, NoSQL/SQL data stores, authentication, and realtime sync.',
      icon: 'fa-solid fa-database',
      countLabel: '6 Tools',
      keywords: ['node.js', 'express.js', 'hono', 'mongodb', 'firebase', 'supabase', 'rest api'],
      categories: ['web']
    },
    'ai-automation': {
      title: 'AI & Automation',
      subtitle: 'Agentic LLMs, local privacy inference, automation scripts, and vibe coding.',
      icon: 'fa-solid fa-brain',
      countLabel: '4 Tools',
      keywords: ['python', 'gemini', 'ollama', 'antigravity', 'mediapipe', 'local ai', 'tensorflow.js'],
      categories: ['ai']
    },
    'cloud-edge': {
      title: 'Cloud & Edge',
      subtitle: 'Edge compute, serverless deployments, DNS, and zero-latency hosting.',
      icon: 'fa-solid fa-cloud',
      countLabel: '3 Tools',
      keywords: ['cloudflare', 'vercel', 'github-actions'],
      categories: []
    },
    'design-media': {
      title: 'Design & Media',
      subtitle: 'Interface prototyping, visual storytelling, and production editing.',
      icon: 'fa-solid fa-wand-magic-sparkles',
      countLabel: '2 Tools',
      keywords: ['figma', 'resolve'],
      categories: []
    }
  };

  const orbitStage = document.getElementById('stack-orbit-stage');
  const spotlightPanel = document.getElementById('stack-spotlight-panel');
  const orbitCoreIcon = document.getElementById('orbit-core-icon');
  const orbitCoreTitle = document.getElementById('orbit-core-title');
  const orbitCoreCount = document.getElementById('orbit-core-count');
  const spotlightTitle = document.getElementById('spotlight-cluster-title');
  const spotlightSubtitle = document.getElementById('spotlight-cluster-subtitle');
  const clusterNodes = Array.from(document.querySelectorAll('.cluster-node[data-cluster]'));
  const clusterPanelGroups = Array.from(document.querySelectorAll('.cluster-panel-group[data-cluster-panel]'));
  const techPills = Array.from(document.querySelectorAll('.tech-pill[data-tech-key]'));
  const filterClusterBtn = document.getElementById('stack-filter-cluster-btn');
  const showAllClustersBtn = document.getElementById('stack-show-all-btn');
  const stackFilterStatus = document.getElementById('stack-filter-status');

  let activeClusterId = 'frontend-mobile';
  let hoveredClusterId = null;
  let showAllClusters = false;

  // ----------------------------------------------------------------------------
  // 5. Featured Projects Stacked Card Deck + View All Index Controller
  // ----------------------------------------------------------------------------
  const projectsStage = document.getElementById('projects-stage');
  const projectsGrid = document.getElementById('projects-grid');
  const projectTabBtns = Array.from(document.querySelectorAll('#project-filters [data-filter]'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const viewToggleBtn = document.getElementById('projects-view-toggle');
  const stackFilterBar = document.getElementById('projects-stack-filter-bar');
  const activeFilterText = document.getElementById('active-filter-text');
  const clearStackFilterBtn = document.getElementById('clear-stack-filter-btn');
  const emptyStateEl = document.getElementById('projects-empty-state');
  const emptyMsgEl = document.getElementById('projects-empty-msg');
  const emptyClearBtn = document.getElementById('empty-clear-filter-btn');
  const deckControls = document.getElementById('deck-controls');
  const deckHint = document.getElementById('deck-hint');
  const deckPrevBtn = document.getElementById('deck-prev-btn');
  const deckNextBtn = document.getElementById('deck-next-btn');
  const deckCounter = document.getElementById('deck-counter');
  const deckDots = document.getElementById('deck-dots');

  let currentProjectFilter = 'all';
  let activeStackFilter = null; // { type: 'tech' | 'cluster', key: string, label: string }
  let viewMode = 'deck'; // 'deck' | 'index'
  let activeDeckIndex = 0;
  let isAnimatingPeel = false;

  function getCardTechList(card) {
    return (card.getAttribute('data-tech') || '')
      .split(',')
      .map(t => t.trim().toLowerCase())
      .filter(Boolean);
  }

  function cardMatchesStackFilter(card, filterObj) {
    if (!filterObj) return true;
    const cardTechs = getCardTechList(card);
    if (filterObj.type === 'tech') {
      return cardTechs.includes(filterObj.key.toLowerCase());
    }
    if (filterObj.type === 'cluster') {
      const cluster = STACK_CLUSTERS[filterObj.key];
      if (!cluster) return true;
      return cluster.keywords.some(kw => cardTechs.includes(kw.toLowerCase()));
    }
    return true;
  }

  function getMatchingCards() {
    return projectCards.filter(card => {
      const category = card.getAttribute('data-category');
      const matchesCat = currentProjectFilter === 'all' || category === currentProjectFilter;
      const matchesStack = cardMatchesStackFilter(card, activeStackFilter);
      return matchesCat && matchesStack;
    });
  }

  function updateOrbitCore(clusterId) {
    const meta = STACK_CLUSTERS[clusterId];
    if (!meta) return;
    if (orbitCoreIcon) {
      orbitCoreIcon.innerHTML = `<i class="${meta.icon}" aria-hidden="true"></i>`;
    }
    if (orbitCoreTitle) orbitCoreTitle.textContent = meta.title;
    if (orbitCoreCount) orbitCoreCount.textContent = meta.countLabel;
  }

  function updateSpotlightUI() {
    const focusedId = hoveredClusterId || activeClusterId;
    if (orbitStage) {
      orbitStage.classList.toggle('has-spotlight', Boolean(hoveredClusterId));
    }

    clusterNodes.forEach(node => {
      const cid = node.getAttribute('data-cluster');
      const isSelected = cid === activeClusterId;
      const isSpot = cid === hoveredClusterId;
      node.classList.toggle('is-active', isSelected);
      node.classList.toggle('is-spotlight', isSpot);
      node.setAttribute('aria-pressed', String(isSelected));
    });

    updateOrbitCore(focusedId);

    const activeMeta = STACK_CLUSTERS[activeClusterId];
    if (activeMeta) {
      if (spotlightTitle) {
        spotlightTitle.textContent = showAllClusters ? 'All Technologies (21)' : activeMeta.title;
      }
      if (spotlightSubtitle) {
        spotlightSubtitle.textContent = showAllClusters
          ? 'Showing all 5 grouped clusters. Click any tech pill to filter matching projects.'
          : activeMeta.subtitle;
      }
    }

    if (spotlightPanel) {
      spotlightPanel.classList.toggle('show-all-clusters', showAllClusters);
    }

    if (showAllClustersBtn) {
      showAllClustersBtn.setAttribute('aria-pressed', String(showAllClusters));
      const span = showAllClustersBtn.querySelector('span');
      if (span) span.textContent = showAllClusters ? 'Focus cluster' : 'Show all 21';
    }

    if (filterClusterBtn && activeMeta) {
      const isClusterFiltered =
        activeStackFilter && activeStackFilter.type === 'cluster' && activeStackFilter.key === activeClusterId;
      filterClusterBtn.setAttribute('aria-pressed', String(Boolean(isClusterFiltered)));
      filterClusterBtn.style.display = showAllClusters ? 'none' : '';
    }
  }

  function selectCluster(clusterId, replayAnimation = true) {
    if (!STACK_CLUSTERS[clusterId]) return;
    activeClusterId = clusterId;
    showAllClusters = false;

    clusterPanelGroups.forEach(group => {
      const isTarget = group.getAttribute('data-cluster-panel') === clusterId;
      if (isTarget && replayAnimation) {
        group.classList.remove('is-active');
        // Force reflow so staggered CSS animation replays cleanly
        void group.offsetWidth;
        group.classList.add('is-active');
      } else {
        group.classList.toggle('is-active', isTarget);
      }
    });

    updateSpotlightUI();
  }

  function updateStackFilterUI(matchCount) {
    techPills.forEach(pill => {
      const key = pill.getAttribute('data-tech-key');
      const isFiltered =
        activeStackFilter && activeStackFilter.type === 'tech' && activeStackFilter.key === key;
      pill.classList.toggle('is-filtered', Boolean(isFiltered));
      pill.setAttribute('aria-pressed', String(Boolean(isFiltered)));
    });

    if (stackFilterStatus) {
      stackFilterStatus.innerHTML = '';
      if (activeStackFilter) {
        const icon = document.createElement('i');
        icon.className = 'fa-solid fa-filter';
        icon.setAttribute('aria-hidden', 'true');

        const text = document.createElement('span');
        const labelWord = matchCount === 1 ? 'match' : 'matches';
        text.textContent = `Filtering projects by ${activeStackFilter.label} (${matchCount} ${labelWord})`;

        const actions = document.createElement('span');
        actions.className = 'stack-status-actions';

        const jumpLink = document.createElement('a');
        jumpLink.href = '#projects';
        jumpLink.className = 'stack-status-link';
        jumpLink.textContent = 'Jump to Projects ↓';

        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'btn-pill-sm';
        clearBtn.textContent = 'Clear';
        clearBtn.addEventListener('click', () => clearStackFilter());

        actions.appendChild(jumpLink);
        actions.appendChild(clearBtn);
        stackFilterStatus.appendChild(icon);
        stackFilterStatus.appendChild(text);
        stackFilterStatus.appendChild(actions);
      } else {
        const icon = document.createElement('i');
        icon.className = 'fa-solid fa-circle-info';
        icon.setAttribute('aria-hidden', 'true');
        const text = document.createElement('span');
        text.textContent = 'Click any tech pill to filter matching projects below';
        stackFilterStatus.appendChild(icon);
        stackFilterStatus.appendChild(text);
      }
    }

    if (stackFilterBar && activeFilterText) {
      if (activeStackFilter) {
        stackFilterBar.classList.remove('hidden');
        const labelWord = matchCount === 1 ? 'project' : 'projects';
        activeFilterText.textContent = `Stack: ${activeStackFilter.label} (${matchCount} ${labelWord})`;
      } else {
        stackFilterBar.classList.add('hidden');
      }
    }
  }

  function setStackFilter(filterObj) {
    if (
      activeStackFilter &&
      filterObj &&
      activeStackFilter.type === filterObj.type &&
      activeStackFilter.key === filterObj.key
    ) {
      clearStackFilter();
      return;
    }

    activeStackFilter = filterObj;
    // Reset category tabs to "All" so cross-filter matches aren't accidentally hidden
    if (filterObj) {
      currentProjectFilter = 'all';
      projectTabBtns.forEach(b => {
        const isAll = b.getAttribute('data-filter') === 'all';
        b.classList.toggle('active', isAll);
        b.setAttribute('aria-selected', String(isAll));
      });
    }

    activeDeckIndex = 0;
    renderProjects();
    updateSpotlightUI();

    const projectsSection = document.getElementById('projects');
    if (projectsSection && filterObj) {
      const matchCount = getMatchingCards().length;
      showToast(
        `Filtered projects by ${filterObj.label} (${matchCount} ${matchCount === 1 ? 'match' : 'matches'})`,
        'info',
        2200
      );
    }
  }

  function clearStackFilter() {
    activeStackFilter = null;
    activeDeckIndex = 0;
    renderProjects();
    updateSpotlightUI();
  }

  function hydrateTechMatchCounts() {
    techPills.forEach(pill => {
      const key = (pill.getAttribute('data-tech-key') || '').toLowerCase();
      const count = projectCards.filter(card => getCardTechList(card).includes(key)).length;
      if (count > 0 && !pill.querySelector('.tech-match-count')) {
        const badge = document.createElement('span');
        badge.className = 'tech-match-count';
        badge.textContent = String(count);
        badge.title = `${count} featured ${count === 1 ? 'project' : 'projects'}`;
        pill.appendChild(badge);
      }
    });
  }

  // Bind Cluster Node Interactions (hover, focus, click)
  clusterNodes.forEach(node => {
    const cid = node.getAttribute('data-cluster');

    node.addEventListener('mouseenter', () => {
      hoveredClusterId = cid;
      updateSpotlightUI();
    });

    node.addEventListener('mouseleave', () => {
      hoveredClusterId = null;
      updateSpotlightUI();
    });

    node.addEventListener('focus', () => {
      hoveredClusterId = cid;
      updateSpotlightUI();
    });

    node.addEventListener('blur', () => {
      hoveredClusterId = null;
      updateSpotlightUI();
    });

    node.addEventListener('click', () => {
      selectCluster(cid, true);
    });
  });

  // Bind Tech Pill Cross-Filter Clicks
  techPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const key = pill.getAttribute('data-tech-key');
      const label = pill.getAttribute('data-tech-label') || key;
      setStackFilter({ type: 'tech', key, label });
    });
  });

  if (filterClusterBtn) {
    filterClusterBtn.addEventListener('click', () => {
      const meta = STACK_CLUSTERS[activeClusterId];
      if (!meta) return;
      setStackFilter({ type: 'cluster', key: activeClusterId, label: meta.title });
    });
  }

  if (showAllClustersBtn) {
    showAllClustersBtn.addEventListener('click', () => {
      showAllClusters = !showAllClusters;
      updateSpotlightUI();
      if (stageController && stageController.refitActiveStage) {
        window.requestAnimationFrame(() => stageController.refitActiveStage());
      }
    });
  }

  if (clearStackFilterBtn) {
    clearStackFilterBtn.addEventListener('click', clearStackFilter);
  }

  if (emptyClearBtn) {
    emptyClearBtn.addEventListener('click', () => {
      currentProjectFilter = 'all';
      projectTabBtns.forEach(b => {
        const isAll = b.getAttribute('data-filter') === 'all';
        b.classList.toggle('active', isAll);
        b.setAttribute('aria-selected', String(isAll));
      });
      clearStackFilter();
    });
  }

  // Deck Height Calibration (prevents any clipping on desktop/mobile)
  function syncDeckHeight(matchingCards) {
    if (!projectsStage || !projectsGrid || viewMode !== 'deck' || matchingCards.length === 0) return;

    let maxHeight =
      document.documentElement.classList.contains('stage-mode') && window.innerWidth >= 960
        ? window.innerHeight <= 840
          ? 315
          : 360
        : 495;
    projectsStage.style.setProperty('--deck-card-height', `${maxHeight}px`);
    matchingCards.forEach(card => {
      const banner = card.querySelector('.project-card-banner');
      const body = card.querySelector('.project-card-body');
      if (banner && body) {
        const needed = banner.offsetHeight + body.scrollHeight + 4;
        if (needed > maxHeight) maxHeight = needed;
      }
    });

    projectsStage.style.setProperty('--deck-card-height', `${Math.ceil(maxHeight)}px`);
  }

  function renderDeckDots(count) {
    if (!deckDots) return;
    deckDots.innerHTML = '';

    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `deck-dot${i === activeDeckIndex ? ' is-active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', String(i === activeDeckIndex));
      dot.setAttribute('aria-label', `Go to project ${i + 1} of ${count}`);
      dot.addEventListener('click', () => {
        if (i === activeDeckIndex || isAnimatingPeel) return;
        const dir = i > activeDeckIndex ? 1 : -1;
        jumpToDeckIndex(i, dir);
      });
      deckDots.appendChild(dot);
    }
  }

  function setCardInert(card, isInert) {
    if ('inert' in card) {
      card.inert = isInert;
    }
    card.setAttribute('aria-hidden', String(isInert));
  }

  function renderProjects() {
    const matching = getMatchingCards();
    const total = matching.length;

    if (activeDeckIndex >= total) activeDeckIndex = 0;
    if (activeDeckIndex < 0) activeDeckIndex = Math.max(0, total - 1);

    if (projectsStage) {
      projectsStage.setAttribute('data-view', viewMode);
    }

    if (viewToggleBtn) {
      const isIndex = viewMode === 'index';
      viewToggleBtn.setAttribute('aria-pressed', String(isIndex));
      const icon = viewToggleBtn.querySelector('i');
      const label = viewToggleBtn.querySelector('span');
      if (icon) {
        icon.className = isIndex ? 'fa-solid fa-layer-group' : 'fa-solid fa-table-cells-large';
      }
      if (label) {
        label.textContent = isIndex ? 'Back to stacked deck' : 'View all index';
      }
    }

    // Update non-matching cards
    projectCards.forEach(card => {
      if (!matching.includes(card)) {
        card.classList.add('hidden');
        card.setAttribute('data-deck-pos', 'hidden');
        card.classList.remove('is-peeling-left', 'is-peeling-right', 'is-dragging');
        setCardInert(card, true);
      } else {
        card.classList.remove('hidden');
      }
    });

    // Empty state handling
    if (emptyStateEl) {
      if (total === 0) {
        emptyStateEl.classList.remove('hidden');
        if (emptyMsgEl) {
          const name = activeStackFilter ? activeStackFilter.label : 'this category';
          emptyMsgEl.textContent = `No featured projects tagged with ${name} yet. Clear the filter to browse all ${projectCards.length} projects.`;
        }
      } else {
        emptyStateEl.classList.add('hidden');
      }
    }

    // Deck controls visibility
    const showDeckControls = viewMode === 'deck' && total > 0;
    if (deckControls) deckControls.classList.toggle('hidden', !showDeckControls);
    if (deckHint) deckHint.classList.toggle('hidden', !showDeckControls || total <= 1);

    if (viewMode === 'deck') {
      matching.forEach((card, idx) => {
        const offset = (idx - activeDeckIndex + total) % total;
        let pos = 'hidden';
        if (offset < Math.min(4, total)) {
          pos = String(offset);
        }
        card.setAttribute('data-deck-pos', pos);
        setCardInert(card, pos !== '0');
        if (pos !== '0') {
          card.style.removeProperty('--drag-x');
          card.style.removeProperty('--drag-y');
          card.style.removeProperty('--drag-rot');
        }
      });

      if (deckCounter) {
        deckCounter.textContent = total > 0 ? `${activeDeckIndex + 1} / ${total}` : '0 / 0';
      }
      if (deckPrevBtn) deckPrevBtn.disabled = total <= 1;
      if (deckNextBtn) deckNextBtn.disabled = total <= 1;
      renderDeckDots(total);
      requestAnimationFrame(() => syncDeckHeight(matching));
    } else {
      // Index mode: all matching cards interactive
      matching.forEach(card => {
        card.removeAttribute('data-deck-pos');
        card.classList.remove('is-peeling-left', 'is-peeling-right', 'is-dragging');
        card.style.removeProperty('--drag-x');
        card.style.removeProperty('--drag-y');
        card.style.removeProperty('--drag-rot');
        setCardInert(card, false);
      });
    }

    updateStackFilterUI(total);
  }

  function jumpToDeckIndex(targetIndex, direction = 1) {
    const matching = getMatchingCards();
    const total = matching.length;
    if (total <= 1 || isAnimatingPeel || viewMode !== 'deck') return;

    const nextIdx = (targetIndex + total) % total;
    if (nextIdx === activeDeckIndex) return;

    if (prefersReducedMotion()) {
      activeDeckIndex = nextIdx;
      renderProjects();
      return;
    }

    isAnimatingPeel = true;
    const outgoingCard = matching[activeDeckIndex];
    const peelClass = direction >= 0 ? 'is-peeling-left' : 'is-peeling-right';

    outgoingCard.classList.remove('is-dragging');
    outgoingCard.classList.add(peelClass);

    activeDeckIndex = nextIdx;
    // Promote underneath cards immediately while outgoing card peels away
    matching.forEach((card, idx) => {
      if (card === outgoingCard) return;
      const offset = (idx - activeDeckIndex + total) % total;
      const pos = offset < Math.min(4, total) ? String(offset) : 'hidden';
      card.setAttribute('data-deck-pos', pos);
      setCardInert(card, pos !== '0');
    });

    if (deckCounter) deckCounter.textContent = `${activeDeckIndex + 1} / ${total}`;
    renderDeckDots(total);

    window.setTimeout(() => {
      outgoingCard.classList.remove(peelClass);
      outgoingCard.style.removeProperty('--drag-x');
      outgoingCard.style.removeProperty('--drag-y');
      outgoingCard.style.removeProperty('--drag-rot');
      const offset = (matching.indexOf(outgoingCard) - activeDeckIndex + total) % total;
      const pos = offset < Math.min(4, total) ? String(offset) : 'hidden';
      outgoingCard.setAttribute('data-deck-pos', pos);
      setCardInert(outgoingCard, pos !== '0');
      isAnimatingPeel = false;
    }, 320);
  }

  function stepDeck(direction) {
    jumpToDeckIndex(activeDeckIndex + direction, direction);
  }

  function filterProjects(filter) {
    currentProjectFilter = filter;
    activeStackFilter = null;
    activeDeckIndex = 0;

    projectTabBtns.forEach(b => {
      const isMatch = b.getAttribute('data-filter') === filter;
      b.classList.toggle('active', isMatch);
      b.setAttribute('aria-selected', String(isMatch));
    });

    renderProjects();
    updateSpotlightUI();
  }

  // Bind Project Category Filters
  projectTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      if (filter) filterProjects(filter);
    });
  });

  // Bind View Mode Toggle (Stacked Deck <-> All Index)
  if (viewToggleBtn) {
    viewToggleBtn.addEventListener('click', () => {
      viewMode = viewMode === 'deck' ? 'index' : 'deck';
      renderProjects();
      if (stageController && stageController.refitActiveStage) {
        window.requestAnimationFrame(() => stageController.refitActiveStage());
      }
    });
  }

  // Bind Deck Prev / Next Buttons
  if (deckPrevBtn) deckPrevBtn.addEventListener('click', () => stepDeck(-1));
  if (deckNextBtn) deckNextBtn.addEventListener('click', () => stepDeck(1));

  // Keyboard Navigation (ArrowLeft / ArrowRight when deck focused)
  if (projectsGrid) {
    projectsGrid.addEventListener('keydown', e => {
      if (viewMode !== 'deck') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepDeck(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepDeck(-1);
      }
    });

    // Pointer Drag / Swipe Handling on Top Card
    let pointerActive = false;
    let pointerId = null;
    let isHorizontalDrag = false;
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let currentDx = 0;
    let draggedCard = null;

    const resetDrag = () => {
      if (draggedCard) {
        draggedCard.classList.remove('is-dragging');
        draggedCard.style.removeProperty('--drag-x');
        draggedCard.style.removeProperty('--drag-y');
        draggedCard.style.removeProperty('--drag-rot');
      }
      pointerActive = false;
      pointerId = null;
      isHorizontalDrag = false;
      currentDx = 0;
      draggedCard = null;
    };

    projectsGrid.addEventListener('pointerdown', e => {
      if (viewMode !== 'deck' || isAnimatingPeel) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target.closest('a, button')) return;

      const matching = getMatchingCards();
      if (matching.length <= 1) return;

      const topCard = e.target.closest('.project-card[data-deck-pos="0"]');
      if (!topCard) return;

      pointerActive = true;
      pointerId = e.pointerId;
      isHorizontalDrag = false;
      startX = e.clientX;
      startY = e.clientY;
      startTime = Date.now();
      currentDx = 0;
      draggedCard = topCard;
    });

    projectsGrid.addEventListener('pointermove', e => {
      if (!pointerActive || e.pointerId !== pointerId || !draggedCard) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!isHorizontalDrag) {
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
          isHorizontalDrag = true;
          draggedCard.classList.add('is-dragging');
          if (draggedCard.setPointerCapture) {
            try {
              draggedCard.setPointerCapture(pointerId);
            } catch (_) {
              // Ignore synthetic pointer events
            }
          }
        } else if (Math.abs(dy) > 14) {
          resetDrag();
          return;
        }
      }

      if (isHorizontalDrag) {
        currentDx = dx;
        const clampedRot = Math.max(-12, Math.min(12, dx * 0.045));
        draggedCard.style.setProperty('--drag-x', `${dx}px`);
        draggedCard.style.setProperty('--drag-y', `${Math.abs(dx) * -0.04}px`);
        draggedCard.style.setProperty('--drag-rot', `${clampedRot}deg`);
      }
    });

    const handlePointerEnd = e => {
      if (!pointerActive || e.pointerId !== pointerId) return;
      if (!isHorizontalDrag || !draggedCard) {
        const isCleanTap =
          e.type === 'pointerup' &&
          draggedCard &&
          (!e.target.closest || !e.target.closest('a, button')) &&
          Math.abs(e.clientX - startX) < 10 &&
          Math.abs(e.clientY - startY) < 10;
        resetDrag();
        if (isCleanTap) {
          stepDeck(1);
        }
        return;
      }

      const elapsed = Math.max(1, Date.now() - startTime);
      const velocity = Math.abs(currentDx) / elapsed;
      const shouldPeel = Math.abs(currentDx) > 85 || velocity > 0.5;
      const direction = currentDx < 0 ? 1 : -1;

      if (shouldPeel) {
        draggedCard.classList.remove('is-dragging');
        pointerActive = false;
        pointerId = null;
        isHorizontalDrag = false;
        currentDx = 0;
        draggedCard = null;
        stepDeck(direction);
      } else {
        resetDrag();
      }
    };

    projectsGrid.addEventListener('pointerup', handlePointerEnd);
    projectsGrid.addEventListener('pointercancel', handlePointerEnd);
  }

  // Pillar links in About section triggering project filter
  const pillarLinks = document.querySelectorAll('.pillar-link[data-filter]');
  pillarLinks.forEach(link => {
    link.addEventListener('click', () => {
      const filter = link.getAttribute('data-filter');
      if (filter) {
        filterProjects(filter);
      }
    });
  });

  // Recalibrate deck height on resize (debounced)
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (viewMode === 'deck') {
        syncDeckHeight(getMatchingCards());
      }
    }, 150);
  });

  // Initial hydration for Power Stack & Project Deck
  hydrateTechMatchCounts();
  updateSpotlightUI();
  renderProjects();

  // ----------------------------------------------------------------------------
  // 6. Generic Modal Handler Utilities
  // ----------------------------------------------------------------------------
  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('active');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('active');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Bind all close buttons and backdrop clicks
  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', e => {
      if (e.target === modal || e.target.closest('[data-close-modal]')) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal-backdrop.active');
      if (activeModal) closeModal(activeModal);
      closeDrawer();
    }
  });

  // ----------------------------------------------------------------------------
  // 7. Project Details Modal
  // ----------------------------------------------------------------------------
  const projectModal = document.getElementById('project-modal');
  const projectModalTitle = document.getElementById('project-modal-title');
  const projectModalCategory = document.getElementById('project-modal-category');
  const projectModalDesc = document.getElementById('project-modal-desc');
  const projectModalHighlights = document.getElementById('project-modal-highlights');
  const projectModalTags = document.getElementById('project-modal-tags');
  const projectModalLink = document.getElementById('project-modal-link');
  const projectModalLive = document.getElementById('project-modal-live');

  document.querySelectorAll('.view-project-details').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-project-id');
      const data = PROJECTS_DATA[pid];
      if (!data || !projectModal) return;

      projectModalTitle.textContent = data.title;
      projectModalCategory.textContent = data.category;
      projectModalDesc.textContent = data.description;

      // Render Highlights
      projectModalHighlights.innerHTML = '';
      data.highlights.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        projectModalHighlights.appendChild(li);
      });

      // Render Tags
      projectModalTags.innerHTML = '';
      data.tags.forEach(tag => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = tag;
        projectModalTags.appendChild(span);
      });

      // Render Link
      projectModalLink.href = data.link;
      if (projectModalLive) {
        if (data.liveUrl) {
          projectModalLive.href = data.liveUrl;
          projectModalLive.style.display = 'inline-flex';
        } else {
          projectModalLive.style.display = 'none';
        }
      }

      openModal(projectModal);
    });
  });

  // ----------------------------------------------------------------------------
  // 8. Legal (Privacy / Terms) Modals
  // ----------------------------------------------------------------------------
  const legalModal = document.getElementById('legal-modal');
  const openPrivacyBtn = document.getElementById('open-privacy-modal');
  const openTermsBtn = document.getElementById('open-terms-modal');

  if (openPrivacyBtn) {
    openPrivacyBtn.addEventListener('click', () => openModal(legalModal));
  }
  if (openTermsBtn) {
    openTermsBtn.addEventListener('click', () => openModal(legalModal));
  }

  // ----------------------------------------------------------------------------
  // 9. Copy Email to Clipboard
  // ----------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const targetEmail = 'contact@paulrajeevan.com';

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(targetEmail);
        showToast('Email copied to clipboard!', 'success');
      } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = targetEmail;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Email copied to clipboard!', 'success');
      }
    });
  }



  // ----------------------------------------------------------------------------
  // 11. Toast Notification Helper
  // ----------------------------------------------------------------------------
  function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;

    const iconClass = type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check';
    toast.innerHTML = `<i class="fa-solid ${iconClass}"></i><span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toast-out 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards';
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, duration);
  }

  // ----------------------------------------------------------------------------
  // 12. Scroll Reveals, Off-Screen Pauser, Marquee Controls & Metric Counters
  // ----------------------------------------------------------------------------
  function revealAllElements() {
    document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-revealed'));
  }

  function initScrollReveals() {
    if (document.documentElement.classList.contains('stage-mode')) return;
    const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
    if (revealEls.length === 0) return;

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      revealAllElements();
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(el => revealObserver.observe(el));
  }

  function initOffscreenPauser() {
    if (document.documentElement.classList.contains('stage-mode')) return;
    if (!('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll(
      '.hero-section, .methodology-card, #stack, #contact'
    );
    if (targets.length === 0) return;

    const pauseObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
        });
      },
      { rootMargin: '80px 0px' }
    );

    targets.forEach(el => pauseObserver.observe(el));
  }

  function initMarqueeControls() {
    const marqueeBand = document.getElementById('capabilities-marquee');
    const toggleBtn = document.getElementById('marquee-toggle-btn');
    if (!marqueeBand || !toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      const paused = marqueeBand.classList.toggle('is-paused');
      toggleBtn.setAttribute('aria-pressed', String(paused));
      toggleBtn.setAttribute(
        'aria-label',
        paused ? 'Resume scrolling capabilities ticker' : 'Pause scrolling capabilities ticker'
      );
      const icon = toggleBtn.querySelector('i');
      const label = toggleBtn.querySelector('span');
      if (icon) icon.className = paused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
      if (label) label.textContent = paused ? 'Play' : 'Pause';
    });
  }

  function initMetricCounters() {
    const counters = Array.from(document.querySelectorAll('.metric-num[data-count-to]'));
    const container = document.querySelector('.hero-metrics-container');
    if (counters.length === 0 || !container) return;

    const setFinalValues = () => {
      counters.forEach(el => {
        const target = el.getAttribute('data-count-to') || '';
        const suffix = el.getAttribute('data-count-suffix') || '';
        el.textContent = `${target}${suffix}`;
      });
    };

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      setFinalValues();
      return;
    }

    let started = false;
    const startCounters = () => {
      if (started) return;
      started = true;
      const duration = 900;
      const startTime = performance.now();

      const step = now => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        counters.forEach(el => {
          const target = Number(el.getAttribute('data-count-to') || 0);
          const suffix = el.getAttribute('data-count-suffix') || '';
          el.textContent = `${Math.round(target * eased)}${suffix}`;
        });
        if (t < 1) {
          window.requestAnimationFrame(step);
        } else {
          setFinalValues();
        }
      };

      window.requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            startCounters();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counterObserver.observe(container);
  }

  // ----------------------------------------------------------------------------
  // 13. Virtualized Full-Viewport Stage Controller (500dvh .stage-bg + .block)
  // ----------------------------------------------------------------------------
  function initVirtualizedStage() {
    const stageBlocks = Array.from(document.querySelectorAll('.block[data-stage-index]'));
    const stageBg = document.getElementById('stage-bg');
    const stageViewport = document.getElementById('main-content');
    const stageRailDots = Array.from(document.querySelectorAll('.stage-rail-dot[data-stage-goto]'));
    const stageGotoBtns = Array.from(document.querySelectorAll('[data-stage-goto]'));
    const stagePrevBtn = document.getElementById('stage-prev-btn');
    const stageNextBtn = document.getElementById('stage-next-btn');
    const stageCounter = document.getElementById('stage-rail-counter');

    if (stageBlocks.length === 0 || !stageBg || !stageViewport || prefersReducedMotion()) {
      return null;
    }

    const totalStages = stageBlocks.length;
    const stageIdMap = new Map();
    stageBlocks.forEach((block, idx) => {
      if (block.id) stageIdMap.set(`#${block.id}`, idx);
    });

    let active = true;
    let activeStageIndex = 0;
    let isStageTransitioning = false;
    let transitionTimer = null;
    let wheelAccum = 0;
    let wheelResetTimer = null;
    let activeRevealObserver = null;
    const stageTransitionLockMs = 620;

    function syncViewportHeight() {
      const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      document.documentElement.style.setProperty('--stage-vh', `${vh * 0.01}px`);
    }

    function setStageInert(block, isInert) {
      if ('inert' in block) {
        block.inert = isInert;
      }
      block.setAttribute('aria-hidden', String(isInert));
    }

    function getActiveScrollEl() {
      const block = stageBlocks[activeStageIndex];
      return block ? block.querySelector('.block-scroll') : null;
    }

    function syncStageChrome() {
      const activeBlock = stageBlocks[activeStageIndex];
      const scrollEl = activeBlock ? activeBlock.querySelector('.block-scroll') : null;
      const innerScrollTop = scrollEl ? scrollEl.scrollTop : 0;
      const innerMax = scrollEl ? Math.max(0, scrollEl.scrollHeight - scrollEl.clientHeight) : 0;
      const innerRatio = innerMax > 0 ? Math.min(1, Math.max(0, innerScrollTop / innerMax)) : 0;

      // Update top scroll progress bar smoothly across stages + inner scroll
      if (scrollProgressBar) {
        const stageProgress = (activeStageIndex + innerRatio * 0.85) / (totalStages - 1 + 0.85);
        scrollProgressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, stageProgress))})`;
      }

      // Header shadow & scroll-to-top visibility
      if (siteHeader) {
        siteHeader.classList.toggle('scrolled', activeStageIndex > 0 || innerScrollTop > 30);
      }
      if (scrollTopBtn) {
        scrollTopBtn.classList.toggle('visible', activeStageIndex > 0 || innerScrollTop > 300);
      }

      // Desktop nav active state (supports grouped sub-stages via data-nav-href)
      const activeHref = activeBlock
        ? activeBlock.getAttribute('data-nav-href') || (activeBlock.id ? `#${activeBlock.id}` : '')
        : '';
      if (activeHref) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === activeHref);
        });
      }

      // Right-edge stage rail dots, counter & steppers
      stageRailDots.forEach(dot => {
        const isCurrent = Number(dot.getAttribute('data-stage-goto')) === activeStageIndex;
        dot.classList.toggle('is-active', isCurrent);
        dot.setAttribute('aria-selected', String(isCurrent));
      });
      if (stageCounter) {
        const cur = String(activeStageIndex + 1).padStart(2, '0');
        const tot = String(totalStages).padStart(2, '0');
        stageCounter.textContent = `${cur} / ${tot}`;
      }
      if (stagePrevBtn) stagePrevBtn.disabled = activeStageIndex <= 0;
      if (stageNextBtn) stageNextBtn.disabled = activeStageIndex >= totalStages - 1;
    }

    function activateStageReveals(block) {
      if (activeRevealObserver) {
        activeRevealObserver.disconnect();
        activeRevealObserver = null;
      }

      const scrollEl = block.querySelector('.block-scroll');
      const revealEls = Array.from(block.querySelectorAll('[data-reveal]:not(.is-revealed)'));
      if (revealEls.length === 0) return;

      if (!('IntersectionObserver' in window) || !scrollEl) {
        revealEls.forEach(el => el.classList.add('is-revealed'));
        return;
      }

      const scrollRect = scrollEl.getBoundingClientRect();
      revealEls.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < scrollRect.bottom + 80) {
          el.classList.add('is-revealed');
        }
      });

      const remaining = revealEls.filter(el => !el.classList.contains('is-revealed'));
      if (remaining.length === 0) return;

      activeRevealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { root: scrollEl, threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      remaining.forEach(el => activeRevealObserver.observe(el));
    }

    function goToStage(targetIndex, options = {}) {
      if (!active) return;
      const clamped = Math.max(0, Math.min(totalStages - 1, targetIndex));
      if (clamped === activeStageIndex && !options.force) {
        if (options.scrollToTop) {
          const s = getActiveScrollEl();
          if (s) s.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }
      if (isStageTransitioning && !options.immediate) return;

      const outgoingIndex = activeStageIndex;
      const outgoingBlock = stageBlocks[outgoingIndex];
      const incomingBlock = stageBlocks[clamped];
      const incomingScroll = incomingBlock.querySelector('.block-scroll');
      const direction = clamped >= outgoingIndex ? 1 : -1;

      activeStageIndex = clamped;
      document.documentElement.style.setProperty('--stage-index', String(clamped));

      if (options.immediate) {
        stageBlocks.forEach((b, idx) => {
          b.classList.remove('is-entering-from-below', 'is-entering-from-above', 'is-exiting-up', 'is-exiting-down');
          const isTarget = idx === clamped;
          b.classList.toggle('is-active', isTarget);
          b.classList.toggle('is-offscreen', !isTarget);
          setStageInert(b, !isTarget);
        });
        if (incomingScroll) {
          incomingScroll.scrollTop = options.scrollToBottom ? incomingScroll.scrollHeight : 0;
        }
        activateStageReveals(incomingBlock);
        syncStageChrome();
        if (incomingBlock.id === 'projects' && viewMode === 'deck') {
          requestAnimationFrame(() => {
            syncDeckHeight(getMatchingCards());
            fitStageToViewport(incomingBlock);
          });
        } else {
          requestAnimationFrame(() => fitStageToViewport(incomingBlock));
        }
        return;
      }

      isStageTransitioning = true;
      if (transitionTimer) window.clearTimeout(transitionTimer);

      // Exit outgoing stage
      outgoingBlock.classList.remove('is-active', 'is-entering-from-below', 'is-entering-from-above');
      outgoingBlock.classList.add(direction > 0 ? 'is-exiting-up' : 'is-exiting-down', 'is-offscreen');
      setStageInert(outgoingBlock, true);

      // Prepare & enter incoming stage
      incomingBlock.classList.remove('is-exiting-up', 'is-exiting-down', 'is-offscreen');
      if (incomingScroll) {
        incomingScroll.scrollTop = options.scrollToBottom ? incomingScroll.scrollHeight : 0;
      }
      setStageInert(incomingBlock, false);
      incomingBlock.classList.add(direction > 0 ? 'is-entering-from-below' : 'is-entering-from-above');
      void incomingBlock.offsetWidth;
      incomingBlock.classList.remove('is-entering-from-below', 'is-entering-from-above');
      incomingBlock.classList.add('is-active');

      // Reveal stage contents, recalibrate deck & fit cleanly to viewport
      window.requestAnimationFrame(() => {
        activateStageReveals(incomingBlock);
        if (incomingBlock.id === 'projects' && viewMode === 'deck') {
          syncDeckHeight(getMatchingCards());
        }
        fitStageToViewport(incomingBlock);
      });

      syncStageChrome();

      transitionTimer = window.setTimeout(() => {
        outgoingBlock.classList.remove('is-exiting-up', 'is-exiting-down');
        isStageTransitioning = false;
      }, stageTransitionLockMs);
    }

    function fitStageToViewport(block) {
      if (!block) return;
      const scrollEl = block.querySelector('.block-scroll');
      const innerEl = block.querySelector('.block-scroll-inner');
      if (!scrollEl || !innerEl) return;

      scrollEl.classList.remove('is-fitted');
      innerEl.style.removeProperty('--stage-fit-scale');

      // Keep native inner scroll on mobile/tablet and expanded browse views
      if (window.innerWidth < 960) return;
      if (block.id === 'projects' && viewMode === 'index') return;
      if (block.id === 'stack' && showAllClusters) return;

      const availH = scrollEl.clientHeight;
      const contentH = innerEl.scrollHeight;
      if (availH > 0 && contentH > availH + 1) {
        const scale = Math.max(0.72, (availH - 6) / contentH);
        innerEl.style.setProperty('--stage-fit-scale', scale.toFixed(4));
        scrollEl.classList.add('is-fitted');
        scrollEl.scrollTop = 0;
      }
    }

    function fitAllStages() {
      stageBlocks.forEach(fitStageToViewport);
    }

    function refitActiveStage() {
      if (!active) return;
      fitStageToViewport(stageBlocks[activeStageIndex]);
      syncStageChrome();
    }

    function isOverlayOpen() {
      return Boolean(
        document.querySelector('.modal-backdrop.active') ||
          document.querySelector('.mobile-drawer.open')
      );
    }

    // Activate stage mode
    syncViewportHeight();
    document.documentElement.classList.add('stage-mode');
    document.documentElement.style.setProperty('--stage-count', String(totalStages));
    document.documentElement.style.setProperty('--stage-index', '0');

    // Sync initial hash if present & fit all bands cleanly
    const initialHashIdx = stageIdMap.get(window.location.hash);
    goToStage(typeof initialHashIdx === 'number' ? initialHashIdx : 0, {
      force: true,
      immediate: true
    });
    window.requestAnimationFrame(() => {
      if (viewMode === 'deck') syncDeckHeight(getMatchingCards());
      fitAllStages();
    });

    // Resize listeners (prevents stale viewport height seams)
    const onResize = () => {
      if (!active) return;
      syncViewportHeight();
      if (viewMode === 'deck') syncDeckHeight(getMatchingCards());
      fitAllStages();
      syncStageChrome();
    };
    window.addEventListener('resize', onResize, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', onResize, { passive: true });
    }

    // Inner scroll listeners for dynamic header/progress sync
    stageBlocks.forEach(block => {
      const scrollEl = block.querySelector('.block-scroll');
      if (!scrollEl) return;
      let innerTick = false;
      scrollEl.addEventListener(
        'scroll',
        () => {
          if (innerTick || block !== stageBlocks[activeStageIndex]) return;
          innerTick = true;
          window.requestAnimationFrame(() => {
            syncStageChrome();
            innerTick = false;
          });
        },
        { passive: true }
      );
    });

    // Smart wheel handler: scrolls inner content first, transitions at boundaries
    const onWheel = e => {
      if (!active || isOverlayOpen() || e.ctrlKey) return;
      if (Math.abs(e.deltaY) < 4 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const scrollEl = getActiveScrollEl();
      if (!scrollEl) return;

      const isFitted = scrollEl.classList.contains('is-fitted');
      const atTop = isFitted || scrollEl.scrollTop <= 2;
      const atBottom =
        isFitted || scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 2;
      const scrollingDown = e.deltaY > 0;

      if ((scrollingDown && !atBottom) || (!scrollingDown && !atTop)) {
        wheelAccum = 0;
        return; // Let native inner scroll handle it
      }

      e.preventDefault();
      if (isStageTransitioning) return;

      wheelAccum += e.deltaY;
      if (wheelResetTimer) window.clearTimeout(wheelResetTimer);
      wheelResetTimer = window.setTimeout(() => {
        wheelAccum = 0;
      }, 160);

      if (Math.abs(wheelAccum) >= 65) {
        const dir = wheelAccum > 0 ? 1 : -1;
        wheelAccum = 0;
        goToStage(activeStageIndex + dir);
      }
    };
    window.addEventListener('wheel', onWheel, { passive: false });

    // Smart touch swipe handler (vertical only, respects inner scroll & deck drag)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchAtTop = false;
    let touchAtBottom = false;
    let touchActive = false;

    const onTouchStart = e => {
      if (!active || isOverlayOpen() || e.touches.length !== 1) return;
      const scrollEl = getActiveScrollEl();
      if (!scrollEl) return;
      touchActive = true;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      const isFitted = scrollEl.classList.contains('is-fitted');
      touchAtTop = isFitted || scrollEl.scrollTop <= 2;
      touchAtBottom =
        isFitted || scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 2;
    };

    const onTouchEnd = e => {
      if (!active || !touchActive || isOverlayOpen() || e.changedTouches.length !== 1) return;
      touchActive = false;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;

      if (Math.abs(dy) < 55 || Math.abs(dy) <= Math.abs(dx) * 1.3) return;
      if (dy < 0 && touchAtBottom) {
        goToStage(activeStageIndex + 1);
      } else if (dy > 0 && touchAtTop) {
        goToStage(activeStageIndex - 1);
      }
    };
    stageViewport.addEventListener('touchstart', onTouchStart, { passive: true });
    stageViewport.addEventListener('touchend', onTouchEnd, { passive: true });

    // Keyboard stage navigation
    const onKeyDown = e => {
      if (!active || isOverlayOpen()) return;
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const scrollEl = getActiveScrollEl();
      const isFitted = Boolean(scrollEl && scrollEl.classList.contains('is-fitted'));
      const atTop = !scrollEl || isFitted || scrollEl.scrollTop <= 2;
      const atBottom =
        !scrollEl ||
        isFitted ||
        scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 2;

      if (e.key === 'PageDown' || (e.key === 'ArrowDown' && atBottom)) {
        e.preventDefault();
        goToStage(activeStageIndex + 1);
      } else if (e.key === 'PageUp' || (e.key === 'ArrowUp' && atTop)) {
        e.preventDefault();
        goToStage(activeStageIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToStage(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToStage(totalStages - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    // Intercept internal anchor links (#home..#contact), including dynamically rendered links
    const onDocumentAnchorClick = e => {
      if (!active) return;
      const anchor = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!stageIdMap.has(href)) return;
      e.preventDefault();
      const target = stageIdMap.get(href);
      if (typeof target === 'number') {
        goToStage(target, { scrollToTop: true });
      }
    };
    document.addEventListener('click', onDocumentAnchorClick);

    // Rail & scroll cue controls
    stageGotoBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-stage-goto'));
        if (!Number.isNaN(idx)) goToStage(idx);
      });
    });
    if (stagePrevBtn) stagePrevBtn.addEventListener('click', () => goToStage(activeStageIndex - 1));
    if (stageNextBtn) stageNextBtn.addEventListener('click', () => goToStage(activeStageIndex + 1));

    function teardown() {
      if (!active) return;
      active = false;
      document.documentElement.classList.remove('stage-mode');
      document.documentElement.style.removeProperty('--stage-index');
      document.documentElement.style.removeProperty('--stage-count');
      if (transitionTimer) window.clearTimeout(transitionTimer);
      if (wheelResetTimer) window.clearTimeout(wheelResetTimer);
      if (activeRevealObserver) activeRevealObserver.disconnect();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('click', onDocumentAnchorClick);
      if (window.visualViewport) window.visualViewport.removeEventListener('resize', onResize);
      stageViewport.removeEventListener('touchstart', onTouchStart);
      stageViewport.removeEventListener('touchend', onTouchEnd);
      stageBlocks.forEach(b => {
        const scrollEl = b.querySelector('.block-scroll');
        const innerEl = b.querySelector('.block-scroll-inner');
        if (scrollEl) scrollEl.classList.remove('is-fitted');
        if (innerEl) innerEl.style.removeProperty('--stage-fit-scale');
        b.classList.remove(
          'is-active',
          'is-offscreen',
          'is-entering-from-below',
          'is-entering-from-above',
          'is-exiting-up',
          'is-exiting-down'
        );
        setStageInert(b, false);
      });
      revealAllElements();
    }

    return {
      isActive: () => active,
      goToStage,
      refitActiveStage,
      teardown
    };
  }

  if (window.matchMedia) {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = e => {
      if (e.matches) {
        if (stageController) stageController.teardown();
        document.documentElement.classList.remove('js-motion-ready');
        revealAllElements();
      }
    };
    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', handleMotionChange);
    }
  }

  // ----------------------------------------------------------------------------
  // Initialize Application on DOM Ready
  // ----------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    stageController = initVirtualizedStage();
    if (!stageController) {
      handleScroll();
    }
    initScrollReveals();
    initOffscreenPauser();
  });
})();
