/* ═══════════════════════════════════════
   SHUBHA YATRA ACADEMY — SHARED JS
   ═══════════════════════════════════════ */

const API = "https://script.google.com/macros/s/AKfycbwdVPeCAmmXBiL_1B54vs-I1vwgMp_qbwR0Enwn5s-mAWkm_D8HdyKKbX0Xb9uf47WQ/exec";
const PFX = "sya_co_";

// ── Local storage helpers ──
function ls(k, fb) { try { const r = localStorage.getItem(PFX + k); return r ? JSON.parse(r) : fb; } catch { return fb; } }
function ss(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch {} }

// ── Shared state ──
let watched = new Set(ls("watched", []));
let answered = ls("answers", {});
let streak = ls("streak", 0);
let best = ls("best_streak", 0);

// ── Sample video data ──
const sampleVideos = [
  {
    id: 1,
    title: "Introduction to Computer Fundamentals",
    topic: "Fundamentals",
    type: "Computer Fundamental",
    desc: "Learn the basics of computer systems — hardware, software, input/output devices, memory types, and how a computer works from the ground up.",
    instructor: "SYA Instructor",
    initials: "SI",
    duration: "12:45",
    date: "2025",
    views: "1.2K",
    thumb: "https://img.youtube.com/vi/No-qb_uk-_E/hqdefault.jpg",
    yt_obf: "RV8ta3VfYnEtb04="
  },
  {
    id: 2,
    title: "Data Structures and Algorithms",
    topic: "Algorithms",
    type: "LECTURE",
    desc: "Learn the basics of computer systems — hardware, software, input/output devices, memory types, and how a computer works from the ground up.",
    instructor: "SYA Instructor",
    initials: "SI",
    duration: "12:45",
    date: "2025",
    views: "1.2K",
    thumb: "https://img.youtube.com/vi/No-qb_uk-_E/hqdefault.jpg",
    yt_obf: "TV9vRkpoTl9OWEo="
  },
  {
    id: 3,
    title: "Data Structures and Algorithms",
    topic: "Algorithms",
    type: "LECTURE",
    desc: "Learn the basics of computer systems — hardware, software, input/output devices, memory types, and how a computer works from the ground up.",
    instructor: "SYA Instructor",
    initials: "SI",
    duration: "12:45",
    date: "2025",
    views: "1.2K",
    thumb: "https://img.youtube.com/vi/No-qb_uk-_E/hqdefault.jpg",
    yt_obf: "TV9vRkpoTl9OWEo="
  },
];

// ── Notes data ──
const notes = [
  {
    id: 1,
    title: "Computer Fundamentals",
    topic: "Fundamentals",
    content: "Introduction to computer systems, hardware vs software, input/output devices, types of memory (RAM, ROM, Cache), storage devices, number systems, and an overview of operating systems.",
      pdfs: [
      { label: "Computer Fundamentals", sub: "Full chapter notes", icon: "💻", color: "rgba(99,179,237,.08)", driveLink: "https://drive.google.com/file/d/1AbmWqL_DW7Qe4Bjizmoshh373H_n903x/view?usp=drive_link" },
    ]
  },
  // {
  //   id: 2,
  //   title: "MS Word",
  //   topic: "MS Word",
  //   content: "Formatting text and paragraphs, page setup, mail merge, inserting tables, headers & footers, styles, references, track changes, and all important shortcut keys for the exam.",
  //   pdfs: [
  //     { label: "MS Word — Full Notes", sub: "All topics covered", icon: "📝", color: "rgba(99,179,237,.08)", driveLink: "https://drive.google.com/file/d/PASTE_FILE_ID_HERE/view" },
  //     { label: "Shortcut Keys", sub: "Keyboard shortcuts", icon: "⌨️", color: "rgba(246,173,85,.08)", driveLink: "https://drive.google.com/file/d/PASTE_FILE_ID_HERE/view" },
  //   ]
  // },
  // {
  //   id: 3,
  //   title: "MS Excel",
  //   topic: "MS Excel",
  //   content: "Formulas and functions (SUM, AVERAGE, COUNT, IF, VLOOKUP), relative vs absolute cell referencing, creating charts, data sorting and filtering, pivot tables, and conditional formatting.",
  //   pdfs: [
  //     { label: "MS Excel — Full Notes", sub: "All topics covered", icon: "📊", color: "rgba(72,187,120,.08)", driveLink: "https://drive.google.com/file/d/PASTE_FILE_ID_HERE/view" },
  //     { label: "Formulas & Functions", sub: "Formula reference sheet", icon: "∑", color: "rgba(99,179,237,.08)", driveLink: "https://drive.google.com/file/d/PASTE_FILE_ID_HERE/view" },
  //   ]
  // },
  // {
  //   id: 4,
  //   title: "Internet & Email",
  //   topic: "Internet",
  //   content: "Web browsers and their features, HTTP vs HTTPS, composing and managing email (CC, BCC, attachments), search engine operators, internet security basics, and social media safety.",
  //   pdfs: [
  //     { label: "Internet & Email Notes", sub: "Full chapter notes", icon: "🌐", color: "rgba(99,179,237,.08)", driveLink: "https://drive.google.com/file/d/PASTE_FILE_ID_HERE/view" },
  //   ]
  // },
  // {
  //   id: 5,
  //   title: "OS & Windows",
  //   topic: "OS & Windows",
  //   content: "Windows desktop environment, file and folder management, Control Panel, Task Manager, Windows keyboard shortcuts, system tools (Disk Cleanup, Defragment), and basic troubleshooting.",
  //   pdfs: [
  //     { label: "OS & Windows Notes", sub: "Full chapter notes", icon: "🪟", color: "rgba(183,148,244,.08)", driveLink: "https://drive.google.com/file/d/PASTE_FILE_ID_HERE/view" },
  //     { label: "Windows Shortcuts", sub: "Quick reference sheet", icon: "⌨️", color: "rgba(246,173,85,.08)", driveLink: "https://drive.google.com/file/d/PASTE_FILE_ID_HERE/view" },
  //   ]
  // },
];

// ── JSONP ──
function jsonp(url, params = {}, ms = 12000) {
  return new Promise((res, rej) => {
    const cb = "cb_" + Date.now() + "_" + Math.random().toString(36).slice(2);
    const s = document.createElement("script");
    const t = setTimeout(() => clean(new Error("Timeout")), ms);
    function clean(e) { clearTimeout(t); try { delete window[cb]; } catch {} if (s.parentNode) s.remove(); if (e) rej(e); }
    window[cb] = (d) => { clean(); res(d); };
    const qs = new URLSearchParams({ callback: cb, ...params }).toString();
    s.src = url + (url.includes("?") ? "&" : "?") + qs;
    s.onerror = () => clean(new Error("Network"));
    document.head.appendChild(s);
  });
}

// ── TOAST ──
function toast(msg, type = "info", ms = 3200) {
  const w = document.getElementById("toastWrap");
  if (!w) return;
  const el = document.createElement("div");
  el.className = "toast " + type; el.textContent = msg;
  w.appendChild(el);
  setTimeout(() => { el.style.animationName = "toastOut"; setTimeout(() => el.remove(), 300); }, ms);
}

// ── HTML escape ──
function esc(s) { return String(s ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;"); }

// ── AUTH ──
function getUser() {
  const sv = sessionStorage.getItem("sya_u");
  return sv ? JSON.parse(sv) : null;
}

function requireAuth() {
  const u = getUser();
  if (!u) {
    window.location.href = "index.html";
    return null;
  }
  return u;
}

function setupUserUI(user) {
  const sa = document.getElementById("sidebarAvatar");
  const sn = document.getElementById("sidebarName");
  if (sa) sa.textContent = user.name.charAt(0).toUpperCase();
  if (sn) sn.textContent = user.name;
}

function logout() {
  sessionStorage.removeItem("sya_u");
  window.location.href = "index.html";
}

// ── SCROLL PROGRESS + BACK TO TOP ──
function initScrollUI() {
  window.addEventListener("scroll", () => {
    const st = document.documentElement.scrollTop || document.body.scrollTop;
    const sh = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const bar = document.getElementById("scrollBar");
    const btt = document.getElementById("btt");
    if (bar) bar.style.width = sh > 0 ? ((st / sh) * 100) + "%" : "0%";
    if (btt) btt.classList.toggle("show", st > 400);
  }, { passive: true });
}

// ── YT helpers ──
function decodeObf(o) {
  try { return atob(String(o || "").trim()).split("").reverse().join(""); }
  catch { return ""; }
}
function buildEmbed(o) {
  const id = decodeObf(o);
  if (!id) return "";
  return "https://www.youtube.com/embed/" + id + "?rel=0&modestbranding=1&playsinline=1&autoplay=1";
}

// ── Sidebar HTML generator ──
function buildSidebar(activePage) {
  const pages = [
    { key: "home", icon: "⌂", label: "Home", href: "index.html" },
    { key: "videos", icon: "▶", label: "Videos", href: "videos.html" },
    { key: "notes", icon: "◈", label: "Notes", href: "notes.html" },
    { key: "mcq", icon: "✦", label: "MCQs", href: "mcqs.html" },
  ];
  const user = getUser();
  const uname = user ? user.name : "Student";
  const uinit = uname.charAt(0).toUpperCase();

  return `
  <aside class="sidebar">
    <div class="sidebar-top">
      <div class="sidebar-emblem">
        <div class="sidebar-icon">🎓</div>
        <div>
          <div class="sidebar-title">Shubha Yatra<br>Academy</div>
          <div class="sidebar-sub">Computer Operator</div>
        </div>
      </div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-label">Navigation</div>
      ${pages.map(p => `
        <a class="nav-item${p.key === activePage ? ' active' : ''}" href="${p.href}">
          <span class="nav-icon">${p.icon}</span> ${p.label}
        </a>
      `).join("")}
    </nav>
    <div class="sidebar-bottom">
      <div class="user-card">
        <div class="user-avatar" id="sidebarAvatar">${uinit}</div>
        <div class="user-info">
          <div class="user-name" id="sidebarName">${esc(uname)}</div>
          <div class="user-role">Enrolled</div>
        </div>
      </div>
      <a class="sidebar-cta" href="submit.html">Submit Copy</a>
      <button class="logout-btn" onclick="logout()">Sign Out</button>
    </div>
  </aside>`;
}

// ── Topbar + Bottomnav HTML ──
function buildTopbar() {
  return `
  <header class="topbar">
    <div class="topbar-logo">
      <div class="topbar-icon">🎓</div>
      <div class="topbar-name">Shubha Yatra</div>
    </div>
    <a class="topbar-cta" href="submit.html">Submit Copy</a>
  </header>`;
}

function buildBottomnav(activePage) {
  const pages = [
    { key: "home", icon: "⌂", label: "HOME", href: "index.html" },
    { key: "videos", icon: "▶", label: "VIDEOS", href: "videos.html" },
    { key: "notes", icon: "◈", label: "NOTES", href: "notes.html" },
    { key: "mcq", icon: "✦", label: "MCQS", href: "mcqs.html" },
  ];
  return `
  <nav class="bottomnav">
    ${pages.map(p => `
      <a class="bnav-btn${p.key === activePage ? ' active' : ''}" href="${p.href}">
        <div class="bnav-pip"><span class="bnav-icon">${p.icon}</span></div>${p.label}
      </a>
    `).join("")}
  </nav>`;
}

// ── Shared page chrome ──
function buildPageChrome(activePage) {
  return buildSidebar(activePage) + buildTopbar() + buildBottomnav(activePage);
}
