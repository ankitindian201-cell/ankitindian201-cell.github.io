/* =========================================================
   Ankit Sharma — Portfolio Data & Interactive Engine
   100% factual data sourced from ankit-sharma-portfolio-zeta.vercel.app
   ========================================================= */

const EXPERIENCES = [
  {
    role: "iOS Developer",
    company: "Alkye Services",
    location: "Mohali",
    period: "Feb 2025 – Dec 2026",
    bullets: [
      "Designed and implemented production features across 2+ complex native iOS applications using Swift, SwiftUI, and UIKit.",
      "Partnered with product stakeholders and Scrum teams to translate client requirements into clear, deliverable user stories.",
      "Strengthened product quality through peer code reviews, unit test coverage, and QA automation collaboration.",
      "Supported native iOS codebase improvements and App Store releases across multiple international markets."
    ]
  },
  {
    role: "iOS Developer",
    company: "Nextillo",
    location: "Mohali",
    period: "Jan 2024 – Feb 2025",
    bullets: [
      "Designed and developed modular features for complex native iOS applications using MVVM/MVC and REST API integration.",
      "Collaborated closely with Scrum teams, QA specialists, and fellow developers to improve application reliability.",
      "Participated in peer code reviews, unit testing workflows, and end-to-end App Store delivery."
    ]
  },
  {
    role: "iOS Developer",
    company: "Netscape Limited",
    location: "Mohali",
    period: "Jun 2023 – Jan 2024",
    bullets: [
      "Built and enhanced native iOS application features aligned with product requirements and iOS SDK guidelines.",
      "Collaborated across implementation, testing, and debugging cycles to drive application quality improvements."
    ]
  },
  {
    role: "Junior iOS Developer",
    company: "KitLabs Inc",
    location: "Chandigarh",
    period: "Apr 2022 – May 2023",
    bullets: [
      "Contributed to the active development, updates, and maintenance of three native iOS applications.",
      "Worked closely with senior developers on debugging, performance optimization, and core Swift/UIKit engineering."
    ]
  }
];

const SKILL_CATEGORIES = [
  "All Skills",
  "iOS & UI Frameworks",
  "Architecture & APIs",
  "Testing, Tooling & Delivery",
  "Languages"
];

const SKILLS = [
  {
    name: "Swift",
    badge: "Language",
    desc: "Primary language for building modular, type-safe native iOS features and maintainable codebases.",
    accent: "#ef4444",
    categories: ["iOS & UI Frameworks", "Languages"]
  },
  {
    name: "SwiftUI",
    badge: "iOS & UI",
    desc: "Declarative UI development for responsive views, reusable components, and modern iOS experiences.",
    accent: "#f59e0b",
    categories: ["iOS & UI Frameworks"]
  },
  {
    name: "UIKit",
    badge: "iOS & UI",
    desc: "Building and maintaining complex native iOS screens, navigation flows, and legacy-to-modern integrations.",
    accent: "#3b82f6",
    categories: ["iOS & UI Frameworks"]
  },
  {
    name: "iOS SDK",
    badge: "iOS & UI",
    desc: "Core Apple platform APIs, lifecycle management, and adherence to iOS Human Interface Guidelines.",
    accent: "#0284c7",
    categories: ["iOS & UI Frameworks"]
  },
  {
    name: "MVVM",
    badge: "Architecture",
    desc: "Separation of UI and business logic for testable, scalable SwiftUI and UIKit modules.",
    accent: "#84cc16",
    categories: ["Architecture & APIs"]
  },
  {
    name: "MVC",
    badge: "Architecture",
    desc: "Structured UIKit application architecture across multi-feature client projects.",
    accent: "#10b981",
    categories: ["Architecture & APIs"]
  },
  {
    name: "REST APIs & JSON",
    badge: "Backend",
    desc: "End-to-end networking integration, JSON parsing, and reliable API data handling.",
    accent: "#6366f1",
    categories: ["Architecture & APIs"]
  },
  {
    name: "Firebase",
    badge: "Backend",
    desc: "Integrating Firebase services to support real-time app capabilities and production monitoring.",
    accent: "#ec4899",
    categories: ["Architecture & APIs"]
  },
  {
    name: "Xcode",
    badge: "Tooling",
    desc: "Daily IDE workflows, debugging, profiling, optimization, and App Store build preparation.",
    accent: "#06b6d4",
    categories: ["Testing, Tooling & Delivery"]
  },
  {
    name: "Unit Testing",
    badge: "Quality",
    desc: "Writing and maintaining unit tests to verify core business logic and improve release stability.",
    accent: "#a855f7",
    categories: ["Testing, Tooling & Delivery"]
  },
  {
    name: "QA Automation & Reviews",
    badge: "Quality",
    desc: "Peer code reviews and active collaboration with QA automation teams for reliable releases.",
    accent: "#d946ef",
    categories: ["Testing, Tooling & Delivery"]
  },
  {
    name: "SPM & CocoaPods",
    badge: "Dependencies",
    desc: "Managing third-party and internal dependencies with Swift Package Manager and CocoaPods.",
    accent: "#f97316",
    categories: ["Testing, Tooling & Delivery"]
  },
  {
    name: "App Store Delivery",
    badge: "Release",
    desc: "Supporting production submissions and multi-market App Store releases across AU and UK.",
    accent: "#14b8a6",
    categories: ["Testing, Tooling & Delivery"]
  },
  {
    name: "Agile / Scrum",
    badge: "Process",
    desc: "Translating client requirements into deliverable user stories alongside cross-functional teams.",
    accent: "#eab308",
    categories: ["Testing, Tooling & Delivery"]
  },
  {
    name: "C++",
    badge: "Language",
    desc: "Strong foundation in systems programming, data structures, and algorithmic problem solving.",
    accent: "#8b5cf6",
    categories: ["Languages"]
  }
];

const PROJECTS = [
  {
    title: "LRNRX",
    type: "ios",
    region: "Australia",
    badge: "App Store • Australia",
    desc: "Learning experience platform and professional community app tailored for the Australian pharmacy sector—serving pharmacists, pharmacy assistants, dispensary technicians, students, and interns.",
    highlights: [
      "CPD-accredited courses and QCPP refresher training workflows",
      "Professional community networking and live event/meet-up registration",
      "Integrated Ohlus AI assistant for industry-specific pharmacy queries"
    ],
    url: "https://apps.apple.com/au/app/lrnrx/id6742648302",
    cta: "App Store (AU)",
    accent: "#f59e0b",
    gradient: "linear-gradient(135deg, #f59e0b, #ea580c)"
  },
  {
    title: "Spirit Social",
    type: "ios",
    region: "United Kingdom",
    badge: "App Store • United Kingdom",
    desc: "Ad-free, algorithm-free community and live-events social platform built for wellness and personal growth audiences.",
    highlights: [
      "Daily guidance card readings paired with a personal reflection journal",
      "Interactive live events, Spirit Circles, and guided content resources",
      "Community networking and in-app membership access"
    ],
    url: "https://apps.apple.com/gb/app/spirit-social/id6747603690",
    cta: "App Store (UK)",
    accent: "#a855f7",
    gradient: "linear-gradient(135deg, #a855f7, #ec4899)"
  },
  {
    title: "Merchmix",
    type: "ios",
    region: "Australia",
    badge: "App Store • Australia",
    desc: "Intelligent retail planning and inventory optimization platform helping buying, planning, marketing, finance, and operations teams make data-driven stock decisions.",
    highlights: [
      "AI-driven demand forecasting and real-time trade recommendations",
      "Safety stock and assortment optimization across seasonal trends",
      "Cross-team collaboration to reduce markdowns and terminal stock"
    ],
    url: "https://apps.apple.com/au/app/merchmix/id6762764752",
    cta: "App Store (AU)",
    accent: "#3b82f6",
    gradient: "linear-gradient(135deg, #3b82f6, #06b6d4)"
  },
  {
    title: "Merchmix Forge",
    type: "ios",
    region: "Australia",
    badge: "App Store • Australia",
    desc: "Merchandising and Product Lifecycle Management (PLM) platform built for footwear and apparel teams from initial concept to production.",
    highlights: [
      "Style, colorway, variant, and SKU lifecycle tracking",
      "Material libraries, Bill of Materials (BOM), samples, and costing",
      "Supplier sourcing workflows and production schedule tracking"
    ],
    url: "https://apps.apple.com/au/app/merchmix-forge/id6810668691",
    cta: "App Store (AU)",
    accent: "#ec4899",
    gradient: "linear-gradient(135deg, #ec4899, #d946ef)"
  },
  {
    title: "Nextillo",
    type: "ios",
    region: "India",
    badge: "App Store • India",
    desc: "Medical learning and competitive exam preparation iOS application designed for medical students and aspirants preparing for FMGE, NEET PG, and USMLE.",
    highlights: [
      "Concept-based video lectures and structured study planners",
      "Comprehensive question banks (Q-banks) and mock test simulations",
      "Progress analytics and previous year question (PYQ) practice"
    ],
    url: "https://apps.apple.com/in/app/nextillo/id1597259662",
    cta: "App Store (IN)",
    accent: "#10b981",
    gradient: "linear-gradient(135deg, #10b981, #0d9488)"
  },
  {
    title: "Munim Bazar",
    type: "web",
    region: "India",
    badge: "Web App • India",
    desc: "Digital Khata-Bahi and searchable local business directory web application built for Indian shopkeepers and small businesses.",
    highlights: [
      "Quick shop registration and instant local directory publishing",
      "Digital Khata-Bahi bookkeeping to track daily income and expenses",
      "Direct customer discovery via phone calls and WhatsApp order inquiries"
    ],
    url: "https://munimbazar.com/pages/register.html",
    cta: "Open Web App",
    accent: "#f97316",
    gradient: "linear-gradient(135deg, #f97316, #eab308)"
  },
  {
    title: "QuickQuery",
    type: "web",
    region: "Australia",
    badge: "Web App • Australia",
    desc: "AI-assisted accounting workflow web application designed to automate bank feed queries and streamline bill approvals without spreadsheet chasing.",
    highlights: [
      "AI querying for unclear bank feed transactions",
      "Automated capture of missing receipts and supporting documents",
      "Approval routing for bills to the right reviewers"
    ],
    url: "https://app.quickquery.com.au/query",
    cta: "Open Web App",
    accent: "#6366f1",
    gradient: "linear-gradient(135deg, #6366f1, #3b82f6)"
  },
  {
    title: "R B Group",
    type: "web",
    region: "India",
    badge: "Web App • India",
    desc: "Official web platform for R B Group showcasing agricultural pulses and besan product lines supplied across India.",
    highlights: [
      "Product catalog for Pure Besan, Channa Dal, and Moong Dal varieties",
      "Structured business and product showcase for Indian B2B/B2C buyers",
      "Responsive web experience across desktop and mobile devices"
    ],
    url: "https://rbgroup.in/",
    cta: "Open Web App",
    accent: "#84cc16",
    gradient: "linear-gradient(135deg, #84cc16, #10b981)"
  }
];

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* ---------- Icons ---------- */
const ICONS = {
  calendar: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  code: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  briefcase: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  apple: `<svg viewBox="0 0 384 512" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>`,
  external: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
};

/* ---------- Render Experience ---------- */
function renderExperience() {
  const container = document.getElementById("experienceList");
  container.innerHTML = EXPERIENCES.map(
    (exp) => `
      <article class="exp-card glow-card reveal" style="--glow-bg: rgba(99, 102, 241, 0.14);">
        <div class="exp-header">
          <div>
            <h3 class="exp-role">${exp.role}</h3>
            <p class="exp-company">${exp.company} <span>• ${exp.location}</span></p>
          </div>
          <span class="date-pill">${ICONS.calendar}<span>${exp.period}</span></span>
        </div>
        <ul class="bullet-list">
          ${exp.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </article>
    `
  ).join("");
}

/* ---------- Render Skills with Filter Tabs ---------- */
let activeSkillCategory = "All Skills";

function renderSkillFilters() {
  const bar = document.getElementById("skillFilters");
  bar.innerHTML = SKILL_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="filter-pill ${cat === activeSkillCategory ? "active" : ""}"
        role="tab"
        aria-selected="${cat === activeSkillCategory}"
        data-skill-cat="${cat}"
      >${cat}</button>
    `
  ).join("");

  bar.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSkillCategory = btn.dataset.skillCat;
      renderSkillFilters();
      renderSkills();
    });
  });
}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  const filtered =
    activeSkillCategory === "All Skills"
      ? SKILLS
      : SKILLS.filter((s) => s.categories.includes(activeSkillCategory));

  grid.innerHTML = filtered
    .map(
      (skill) => `
        <article
          class="skill-card glow-card"
          style="
            --skill-accent: ${skill.accent};
            --skill-soft: ${hexToRgba(skill.accent, 0.11)};
            --skill-border: ${hexToRgba(skill.accent, 0.28)};
            --skill-shadow: ${hexToRgba(skill.accent, 0.22)};
            --glow-bg: ${hexToRgba(skill.accent, 0.18)};
          "
        >
          <div class="skill-icon">${ICONS.code}</div>
          <div class="skill-top">
            <h3 class="skill-title">${skill.name}</h3>
            <span class="skill-badge">${skill.badge}</span>
          </div>
          <p class="skill-desc">${skill.desc}</p>
        </article>
      `
    )
    .join("");
}

/* ---------- Render Projects with Filter Tabs ---------- */
let activeProjectFilter = "all";

function renderProjectFilters() {
  const iosCount = PROJECTS.filter((p) => p.type === "ios").length;
  const webCount = PROJECTS.filter((p) => p.type === "web").length;
  const options = [
    { key: "all", label: `All Projects (${PROJECTS.length})` },
    { key: "ios", label: `iOS Apps (${iosCount})` },
    { key: "web", label: `Web Apps (${webCount})` }
  ];

  const bar = document.getElementById("projectFilters");
  bar.innerHTML = options
    .map(
      (opt) => `
        <button
          type="button"
          class="filter-pill ${opt.key === activeProjectFilter ? "active" : ""}"
          role="tab"
          aria-selected="${opt.key === activeProjectFilter}"
          data-project-filter="${opt.key}"
        >${opt.label}</button>
      `
    )
    .join("");

  bar.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProjectFilter = btn.dataset.projectFilter;
      renderProjectFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const filtered =
    activeProjectFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.type === activeProjectFilter);

  grid.innerHTML = filtered
    .map(
      (proj) => `
        <article
          class="project-card glow-card"
          style="
            --project-accent: ${proj.accent};
            --project-soft: ${hexToRgba(proj.accent, 0.14)};
            --project-shadow: ${hexToRgba(proj.accent, 0.28)};
            --btn-gradient: ${proj.gradient};
            --glow-bg: ${hexToRgba(proj.accent, 0.18)};
          "
        >
          <div class="project-top">
            <div class="project-icon">${proj.type === "ios" ? ICONS.briefcase : ICONS.globe}</div>
            <span class="project-region">${proj.region}</span>
          </div>

          <h3 class="project-title">${proj.title}</h3>
          <p class="project-type">${proj.badge}</p>
          <p class="project-desc">${proj.desc}</p>

          <ul class="project-highlights">
            ${proj.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>

          <a
            href="${proj.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="app-store-btn"
          >
            ${proj.type === "ios" ? ICONS.apple : ""}
            <span>${proj.cta}</span>
            ${ICONS.external}
          </a>
        </article>
      `
    )
    .join("");
}

/* ---------- Mobile Menu Toggle ---------- */
function initMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");

  btn.addEventListener("click", () => {
    const isHidden = menu.hasAttribute("hidden");
    if (isHidden) {
      menu.removeAttribute("hidden");
      btn.setAttribute("aria-expanded", "true");
    } else {
      menu.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", "false");
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Copy Email + Toast ---------- */
function initCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  const email = "ankit.sharma2001@icloud.com";
  let timer;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 2400);
  });
}

/* ---------- Scroll Reveal & Active Nav ---------- */
function initScrollObserver() {
  const els = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));

  // Highlight active navbar link
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener(
    "scroll",
    () => {
      let current = "";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 150;
        if (window.scrollY >= top) current = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
      });
    },
    { passive: true }
  );
}

/* ---------- Interactive Cosmic Starfield Canvas ---------- */
function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let stars = [];
  let pointerX = 0;
  let pointerY = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(260, Math.floor((width * height) / 6200));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 1.4 + 0.3,
      r: Math.random() * 1.35 + 0.25,
      alpha: Math.random() * 0.65 + 0.25,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
      drift: Math.random() * 0.18 + 0.04
    }));
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);

    for (const s of stars) {
      if (!prefersReduced) {
        s.y -= s.drift * s.z;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
      }

      const twinkle = prefersReduced
        ? 1
        : 0.6 + 0.4 * Math.sin(time * s.twinkleSpeed * 0.06 + s.twinklePhase);

      const offsetX = pointerX * s.z * 14;
      const offsetY = pointerY * s.z * 14;

      ctx.beginPath();
      ctx.arc(s.x + offsetX, s.y + offsetY, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(241, 245, 249, ${s.alpha * twinkle})`;
      ctx.fill();
    }

    if (!prefersReduced) requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  window.addEventListener(
    "mousemove",
    (e) => {
      pointerX = e.clientX / width - 0.5;
      pointerY = e.clientY / height - 0.5;
    },
    { passive: true }
  );

  resize();
  if (prefersReduced) {
    draw(0);
  } else {
    requestAnimationFrame(draw);
  }
}

/* ---------- Ambient Cosmic Music Player (Web Audio API) ---------- */
function initMusicPlayer() {
  const player = document.getElementById("musicPlayer");
  const toggleBtn = document.getElementById("musicToggle");
  const nextBtn = document.getElementById("musicNext");
  const titleEl = document.getElementById("musicTitle");
  const statusEl = document.getElementById("musicStatus");
  if (!player || !toggleBtn || !nextBtn) return;

  // Replace with an MP3 URL anytime via new Audio('assets/track.mp3')
  const tracks = [
    {
      name: "Deep Space",
      chords: [
        [130.81, 196.0, 246.94, 293.66], // Cmaj9
        [110.0, 164.81, 196.0, 246.94],  // Am9
        [87.31, 130.81, 174.61, 220.0],  // Fmaj7
        [98.0, 146.83, 196.0, 246.94]    // G6
      ],
      filterHz: 680,
      intervalMs: 4800,
      wave: "sine"
    },
    {
      name: "Midnight Drift",
      chords: [
        [146.83, 220.0, 261.63, 329.63], // Dm9
        [116.54, 174.61, 220.0, 261.63], // Bbmaj9
        [130.81, 196.0, 246.94, 329.63], // Cmaj7
        [110.0, 164.81, 220.0, 261.63]   // Am7
      ],
      filterHz: 540,
      intervalMs: 5200,
      wave: "triangle"
    }
  ];

  let audioCtx = null;
  let masterGain = null;
  let chordTimer = null;
  let trackIndex = 0;
  let chordStep = 0;
  let isPlaying = false;

  function ensureAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return false;
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(audioCtx.destination);
    }
    return true;
  }

  function playChord() {
    if (!audioCtx || !masterGain || !isPlaying) return;
    const track = tracks[trackIndex];
    const freqs = track.chords[chordStep % track.chords.length];
    chordStep += 1;

    const now = audioCtx.currentTime;
    const dur = track.intervalMs / 1000 + 1.4;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(track.filterHz, now);
    filter.Q.setValueAtTime(0.7, now);
    filter.connect(masterGain);

    freqs.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();

      osc.type = idx === 0 ? "sine" : track.wave;
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx - 1.5) * 4, now);

      const peak = idx === 0 ? 0.16 : 0.065;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(peak, now + 1.3);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(noteGain);
      noteGain.connect(filter);
      osc.start(now);
      osc.stop(now + dur + 0.1);
    });
  }

  function startPlayback() {
    if (!ensureAudio()) {
      statusEl.textContent = "Audio unavailable";
      return;
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    isPlaying = true;
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(0.45, now + 0.8);

    playChord();
    clearInterval(chordTimer);
    chordTimer = setInterval(playChord, tracks[trackIndex].intervalMs);

    player.classList.add("playing");
    toggleBtn.setAttribute("aria-pressed", "true");
    toggleBtn.setAttribute("aria-label", "Pause ambient music");
    titleEl.textContent = tracks[trackIndex].name;
    statusEl.textContent = "Playing • Ambient synth";
  }

  function stopPlayback() {
    isPlaying = false;
    clearInterval(chordTimer);
    if (audioCtx && masterGain) {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }

    player.classList.remove("playing");
    toggleBtn.setAttribute("aria-pressed", "false");
    toggleBtn.setAttribute("aria-label", "Play ambient music");
    statusEl.textContent = "Paused • Tap to resume";
  }

  toggleBtn.addEventListener("click", () => {
    if (isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
  });

  nextBtn.addEventListener("click", () => {
    trackIndex = (trackIndex + 1) % tracks.length;
    chordStep = 0;
    titleEl.textContent = tracks[trackIndex].name;
    if (isPlaying) {
      clearInterval(chordTimer);
      playChord();
      chordTimer = setInterval(playChord, tracks[trackIndex].intervalMs);
      statusEl.textContent = "Playing • Ambient synth";
    } else {
      statusEl.textContent = "Ambient • Tap to play";
    }
  });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderExperience();
  renderSkillFilters();
  renderSkills();
  renderProjectFilters();
  renderProjects();
  initMobileMenu();
  initCopyEmail();
  initScrollObserver();
  initStarfield();
  initMusicPlayer();
});
