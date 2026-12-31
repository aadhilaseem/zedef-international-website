/**
 * ZedEf International — V3 Interactive Engine
 * Blurred Modals · Interactive Compare · FAQ Dropdowns · 2-Desk WhatsApp
 */
(function () {
  "use strict";

  const CFG = window.ZEDEF_CONFIG || {};
  const CONTACT = CFG.contact || {};
  const FEATURES = CFG.features || {};
  const INDIA_WA = CONTACT.indiaWhatsAppNumber || "917907734235";
  const UAE_WA = CONTACT.uaeWhatsAppNumber || "971585401558";

  function waUrl(number, message) {
    const clean = String(number || UAE_WA).replace(/\D/g, "");
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
  }

  // ---- Config hydration ----
  function hydrateConfig() {
    document.querySelectorAll("[data-brand-name]").forEach((el) => (el.textContent = CFG.brandName || "ZedEf International"));
    document.querySelectorAll("[data-copyright-year]").forEach((el) => (el.textContent = CFG.copyrightYear || "2026–2027"));
    document.querySelectorAll("[data-gcc-address]").forEach((el) => (el.textContent = CONTACT.gccOfficeAddress || "New Muweilah, Sharjah, UAE"));
    document.querySelectorAll("[data-india-address]").forEach((el) => (el.textContent = CONTACT.indiaOfficeAddress || "Kochi, Kerala, India"));
    document.querySelectorAll("[data-india-phone]").forEach((el) => {
      el.textContent = CONTACT.indiaPhoneDisplay || "+91 79077 34235";
      if (el.tagName === "A") el.href = `tel:${CONTACT.indiaPhoneTel || "+917907734235"}`;
    });
    document.querySelectorAll("[data-uae-phone]").forEach((el) => {
      el.textContent = CONTACT.uaePhoneDisplay || "+971 58 540 1558";
      if (el.tagName === "A") el.href = `tel:${CONTACT.uaePhoneTel || "+971585401558"}`;
    });
    document.querySelectorAll("[data-email-slot]").forEach((el) => {
      if (CONTACT.email) {
        el.hidden = false;
        const a = el.querySelector("a");
        if (a) { a.textContent = CONTACT.email; a.href = `mailto:${CONTACT.email}`; }
      } else {
        el.hidden = true;
      }
    });
    document.querySelectorAll("[data-legal-entity]").forEach((el) => (el.textContent = (CFG.legal && CFG.legal.entityName) || "ZedEf International"));
    document.querySelectorAll("[data-legal-updated]").forEach((el) => (el.textContent = (CFG.legal && CFG.legal.lastUpdated) || "24 December 2026"));

    // Build 2-desk Admissions selector
    const list = document.getElementById("waDeskList");
    if (list) {
      const msg = "Hello, I would like to enquire about admission for my child at ZedEf International. Kindly share the details and guide me on the next steps.";
      const gccMsg = "Hello, I would like to enquire about GCC admission for my child at ZedEf International. Kindly share the details and guide me on the next steps.";
      const deskIcon = `<span class="wa-desk-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></span>`;

      const uaeDesk = UAE_WA
        ? `<a class="wa-desk" href="${waUrl(UAE_WA, gccMsg)}" target="_blank" rel="noopener noreferrer">
             <div class="wa-desk-info">${deskIcon}<div><strong>${CONTACT.uaeLabel || "GCC Admissions Desk"}</strong><span>${CONTACT.uaePhoneDisplay || UAE_WA}</span></div></div>
             <span class="wa-desk-badge">Start Chat &rarr;</span>
           </a>`
        : `<a class="wa-desk" href="${waUrl(INDIA_WA, gccMsg)}" target="_blank" rel="noopener noreferrer">
             <div class="wa-desk-info">${deskIcon}<div><strong>${CONTACT.uaeLabel || "GCC Admissions Desk"}</strong><span>Direct line updating soon — connects to Admissions</span></div></div>
             <span class="wa-desk-badge soon">Connect &rarr;</span>
           </a>`;

      // India desk: call link to the Indian number; WhatsApp chat stays on the UAE number
      const indiaDesk = `<a class="wa-desk" href="tel:${CONTACT.indiaPhoneTel || "+917907734235"}">
           <div class="wa-desk-info">${deskIcon}<div><strong>${CONTACT.indiaLabel || "Indian Admissions Desk"}</strong><span>${CONTACT.indiaPhoneDisplay || "+91 79077 34235"}</span></div></div>
           <span class="wa-desk-badge">Call &rarr;</span>
         </a>`;

      list.innerHTML = uaeDesk + indiaDesk;
    }
  }

  // ---- Generic Modal System (blurred backdrop) ----
  function openModalById(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModalById(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.open")) {
      document.body.style.overflow = "";
    }
  }

  function initModals() {
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModalById(btn.getAttribute("data-close-modal")));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModalById(backdrop.id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => closeModalById(m.id));
      }
    });

    document.querySelectorAll("[data-open-apply]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openModalById("applyModal");
        try { sessionStorage.setItem("zedef_apply_seen", "1"); } catch (_) {}
      });
    });

    document.querySelectorAll("[data-open-wa]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openModalById("waModal");
      });
    });

    const docsBtn = document.getElementById("openDocsBtn");
    if (docsBtn) docsBtn.addEventListener("click", () => openModalById("docsModal"));

    // Gentle auto-open once per visit
    let seen = false;
    try { seen = sessionStorage.getItem("zedef_apply_seen") === "1"; } catch (_) {}
    if (FEATURES.autoOpenApplyModal && !seen && document.getElementById("applyModal")) {
      const timer = setTimeout(() => {
        if (!document.querySelector(".modal-backdrop.open")) {
          openModalById("applyModal");
          try { sessionStorage.setItem("zedef_apply_seen", "1"); } catch (_) {}
        }
      }, FEATURES.autoOpenDelayMs || 8500);
      window.addEventListener("scroll", function onScroll() {
        const dh = document.documentElement.scrollHeight - window.innerHeight;
        if (dh > 0 && window.scrollY / dh >= (FEATURES.autoOpenScrollRatio || 0.38)) {
          clearTimeout(timer);
          if (!seen && !document.querySelector(".modal-backdrop.open")) {
            openModalById("applyModal");
            try { sessionStorage.setItem("zedef_apply_seen", "1"); } catch (_) {}
          }
          seen = true;
          window.removeEventListener("scroll", onScroll);
        }
      }, { passive: true });
    }

    // Apply Form -> portal enquiry (fire and forget) + WhatsApp
    const COUNTRIES = { "+971": "UAE", "+966": "KSA", "+974": "Qatar", "+965": "Kuwait", "+973": "Bahrain", "+968": "Oman", "+91": "India" };
    let modalOpenedAt = performance.now();
    const applyModalEl = document.getElementById("applyModal");
    if (applyModalEl) new MutationObserver(() => { if (applyModalEl.classList.contains("open")) { modalOpenedAt = performance.now(); const f = document.getElementById("applyForm"), th = document.getElementById("applyThanks"); if (f && th && !th.hidden) { th.hidden = true; f.hidden = false; } } }).observe(applyModalEl, { attributes: true, attributeFilter: ["class"] });
    // Fixed grade list KG 1 to Grade 7; no category.
    const FALLBACK = [{ name: "", grades: ["KG 1", "KG 2", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7"] }];
    const catSel = document.getElementById("childCategory"), gradeSel = document.getElementById("childGrade"), catField = document.getElementById("categoryField");
    function fillSel(sel, items, ph) { sel.innerHTML = ""; if (ph) sel.add(new Option(ph, "")); items.forEach((v) => sel.add(new Option(v, v))); }
    function applyOptions(cats) {
      const hasCat = cats.length && cats[0].name;
      if (catField) catField.hidden = !hasCat;
      catSel.required = !!hasCat; gradeSel.required = true;
      const setGrades = () => { const c = cats.find((x) => x.name === catSel.value) || cats[0]; fillSel(gradeSel, c.grades); };
      if (hasCat) {
        catSel.innerHTML = "";
        if (cats.length > 1) catSel.add(new Option("Select category", ""));
        cats.forEach((c) => catSel.add(new Option(c.name, c.name)));
        catSel.value = cats.length === 1 ? cats[0].name : "";
        catSel.onchange = () => { const c = cats.find((x) => x.name === catSel.value); fillSel(gradeSel, c ? c.grades : [], "Select grade"); };
        if (cats.length === 1) setGrades(); else { gradeSel.innerHTML = ""; gradeSel.add(new Option("Select grade", "")); }
      } else setGrades();
    }
    applyOptions(FALLBACK);
    function sendEnquiry(f, wait) {
      const url = CFG.enquiryUrl;
      if (!url) return wait ? Promise.reject(new Error("no url")) : undefined;
      const q = new URLSearchParams(location.search);
      const body = { form: "contact", name: f.name, phone: f.code.replace(/\D/g, "") + f.phone.replace(/\D/g, ""), course: f.grade, category: f.category, grade: f.grade, country: COUNTRIES[f.code] || "", message: f.call ? `Call back requested for ${f.label}` : `Admission enquiry for ${f.label}`, ...(f.call ? { preferred_time: "Call back" } : {}), landing_page: location.href, referrer: document.referrer, hp: f.hp, t: Math.round(performance.now() - modalOpenedAt) };
      ["utm_source", "utm_medium", "utm_campaign"].forEach((k) => { if (q.get(k)) body[k] = q.get(k); });
      const json = JSON.stringify(body);
      if (wait) return fetch(url, { method: "POST", body: json, keepalive: true, mode: "cors", credentials: "omit", headers: { "Content-Type": "text/plain;charset=UTF-8" } }).then((r) => { if (!r.ok) throw new Error("bad status"); });
      try {
        fetch(url, { method: "POST", body: json, keepalive: true, mode: "cors", credentials: "omit", headers: { "Content-Type": "text/plain;charset=UTF-8" } }).catch(() => {});
      } catch (_) {
        try { navigator.sendBeacon && navigator.sendBeacon(url, new Blob([json], { type: "text/plain;charset=UTF-8" })); } catch (__) {}
      }
    }
    const form = document.getElementById("applyForm");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = (document.getElementById("parentName").value || "").trim();
        const code = document.getElementById("countryCode").value || "+971";
        const phone = (document.getElementById("parentPhone").value || "").trim();
        const grade = gradeSel.value, category = catField && !catField.hidden ? catSel.value : "";
        const label = category ? `${grade} (${category})` : grade;
        const msg = [
          "Hello, I would like to enquire about admission for my child at ZedEf International.",
          "",
          `Parent Name: ${name}`,
          `Contact Number: ${code} ${phone}`,
          `Grade: ${label}`,
          "",
          "Kindly share the details and guide me on the next steps.",
        ].join("\n");
        const hp = (document.getElementById("applyHp") || {}).value || "";
        const errEl = document.getElementById("applyErr");
        errEl.hidden = true;
        if (e.submitter && e.submitter.value === "call") {
          const btn = e.submitter, btnText = btn.textContent;
          btn.disabled = true; btn.textContent = "Sending...";
          sendEnquiry({ name, code, phone, grade, category, label, hp, call: true }, true).then(() => {
            form.hidden = true;
            const th = document.getElementById("applyThanks");
            document.getElementById("applyThanksText").textContent = `Thank you. Our admissions team will call you on ${code} ${phone} soon.`;
            th.hidden = false; th.focus();
          }).catch(() => {
            errEl.textContent = "We couldn't send your request. Please try again or continue on WhatsApp.";
            errEl.hidden = false; errEl.focus();
          }).finally(() => { btn.disabled = false; btn.textContent = btnText; });
          return;
        }
        sendEnquiry({ name, code, phone, grade, category, label, hp });
        const target = UAE_WA;
        window.open(waUrl(target, msg), "_blank", "noopener,noreferrer");
        closeModalById("applyModal");
      });
    }
  }

  // ---- Header & Mobile Nav ----
  function initHeader() {
    const header = document.querySelector(".site-header");
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

    function onScroll() {
      if (header) header.classList.toggle("scrolled", window.scrollY > 12);
      const probe = window.scrollY + 130;
      let activeId = "";
      for (const sec of sections) if (sec.offsetTop <= probe) activeId = sec.id;
      navLinks.forEach((a) => a.classList.toggle("active", activeId && a.getAttribute("href") === `#${activeId}`));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileNav");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      drawer.querySelectorAll("a, button").forEach((el) => el.addEventListener("click", () => {
        drawer.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }));
      window.addEventListener("resize", () => {
        if (window.innerWidth > 900 && drawer.classList.contains("open")) {
          drawer.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      }, { passive: true });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("open")) {
          drawer.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  // ---- Subtle Mouse Parallax & Hero 3D Tilt ----
  function initMotion() {
    const stage = document.getElementById("heroStage");
    const photo = document.getElementById("heroPhoto");
    const orbs = document.querySelectorAll("[data-parallax]");
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("mousemove", (e) => {
        const cx = (e.clientX / window.innerWidth - 0.5);
        const cy = (e.clientY / window.innerHeight - 0.5);
        orbs.forEach((orb) => {
          const factor = parseFloat(orb.getAttribute("data-parallax")) || 0.02;
          orb.style.transform = `translate(${cx * factor * 900}px, ${cy * factor * 900}px)`;
        });
        if (stage && photo) {
          photo.style.transform = `rotateY(${cx * 10}deg) rotateX(${-cy * 10}deg)`;
        }
      }, { passive: true });
    }
  }

  // ---- Auto-Playing Interactive Physical vs. ZedEf Comparison ----
  function initCompare() {
    const factors = [
      {
        label: "Morning Routine",
        oldTitle: "Early Rush & Commute Fatigue",
        oldText: "Tired wake-ups, traffic jams, and long rides drain young energy before the very first lesson begins.",
        newTitle: "Calm, Rested Readiness",
        newText: "Learners begin relaxed and emotionally safe, ready to greet their mentor and classmates with genuine joy.",
      },
      {
        label: "Individual Focus",
        oldTitle: "One Pace for Everyone",
        oldText: "Large classrooms leave shy learners hesitating to speak up or ask when something feels unclear.",
        newTitle: "Every Child Truly Seen",
        newText: "Small interactive groups and friendly mentors give every learner space to participate at a comfortable pace.",
      },
      {
        label: "Engaged Classroom",
        oldTitle: "Memorisation & Heavy Bags",
        oldText: "Passive listening and rote repetition often dampen curiosity and make school feel stressful.",
        newTitle: "Student-Centric Engaged Classroom",
        newText: "A student-centric, actively engaged classroom where curious minds question, collaborate, and turn every idea into joyful discovery.",
      },
      {
        label: "Parent Clarity",
        oldTitle: "Delayed Term-End Updates",
        oldText: "Parents often learn about gaps or strengths only weeks later during formal meetings.",
        newTitle: "Real-Time Partnership",
        newText: "Clear attendance reports, PTM announcements, mentor conversations, and progress updates live inside one calm dashboard.",
      },
      {
        label: "Well-Being",
        oldTitle: "Long Exhausting Days",
        oldText: "Extended routines leave little energy left for family bonding, rest, or creative hobbies.",
        newTitle: "15–20 Min Daily Physical & Wellness",
        newText: "Dedicated 15–20 minutes of Physical & Wellness activities alongside mindful breaks protect emotional balance, posture, and eye health.",
      },
    ];

    const stage = document.getElementById("cmpStage");
    const tabs = document.querySelectorAll(".cmp-tab");
    const modes = document.querySelectorAll("[data-cmp-mode]");
    const progress = document.getElementById("cmpProgress");
    const dotsWrap = document.getElementById("cmpDots");
    if (!stage || !tabs.length) return;

    let currentIdx = 0;
    let currentMode = "zedef";
    let autoTimer = null;
    let paused = false;

    if (dotsWrap) {
      dotsWrap.innerHTML = factors
        .map((_, i) => `<button class="cmp-dot ${i === 0 ? "active" : ""}" type="button" aria-label="View factor ${i + 1}" data-cmp-dot="${i}"></button>`)
        .join("");
    }

    function restartProgress() {
      if (!progress) return;
      progress.classList.remove("running");
      void progress.offsetWidth;
      if (!paused) progress.classList.add("running");
    }

    function render() {
      const f = factors[currentIdx];
      tabs.forEach((t, i) => {
        const active = i === currentIdx;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (dotsWrap) {
        dotsWrap.querySelectorAll(".cmp-dot").forEach((d, i) => d.classList.toggle("active", i === currentIdx));
      }
      modes.forEach((m) => m.classList.toggle("active", m.getAttribute("data-cmp-mode") === currentMode));

      stage.innerHTML = `
        <div class="cmp-side traditional ${currentMode === "traditional" ? "focused" : "dimmed"}">
          <span class="cmp-side-label">Traditional Physical School</span>
          <h3>${f.oldTitle}</h3>
          <p>${f.oldText}</p>
        </div>
        <div class="cmp-side zedef ${currentMode === "zedef" ? "focused" : "dimmed"}">
          <span class="cmp-side-label">At ZedEf International</span>
          <h3>${f.newTitle}</h3>
          <p>${f.newText}</p>
        </div>
      `;
      restartProgress();
    }

    function startAuto() {
      clearInterval(autoTimer); if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      autoTimer = setInterval(() => {
        if (!paused) {
          currentIdx = (currentIdx + 1) % factors.length;
          render();
        }
      }, 4500);
    }

    tabs.forEach((t, i) => t.addEventListener("click", () => { currentIdx = i; render(); startAuto(); }));
    if (dotsWrap) {
      dotsWrap.querySelectorAll(".cmp-dot").forEach((d, i) => d.addEventListener("click", () => { currentIdx = i; render(); startAuto(); }));
    }
    modes.forEach((m) => m.addEventListener("click", () => { currentMode = m.getAttribute("data-cmp-mode"); render(); }));

    stage.addEventListener("mouseenter", () => { paused = true; if (progress) progress.classList.remove("running"); });
    stage.addEventListener("mouseleave", () => { paused = false; restartProgress(); });

    render();
    startAuto();
  }

  // ---- School Day Cards -> Blurred Focus Modal (NO clock times!) ----
  function initDayCards() {
    const items = [
      {
        badge: "Opening Experience",
        title: "Morning Assembly & Wellness Activities",
        desc: "A joyful, heart-warming start that grounds every child emotionally before learning begins—combining greetings, mindful breathing, gentle movement, and inspiring value reflections.",
        points: [
          "Builds warmth, belonging, and positive mindset",
          "Simple wellness stretches and calm focus habits",
          "Encourages confident speaking in front of peers",
        ],
      },
      {
        badge: "Class Block · 40 min",
        title: "Interactive Live Class",
        desc: "Engaging, concept-rich sessions led by friendly mentors using stories, questioning, collaborative games, and visual aids designed for growing learners' attention spans.",
        points: [
          "Active participation—every learner gets a voice",
          "Strengths-based encouragement with zero pressure",
          "Blends core CBSE clarity with signature curiosity",
        ],
      },
      {
        badge: "Refresh Break · 10 min",
        title: "Mindful Screen Break",
        desc: "A deliberate pause away from screens so young eyes rest, bodies stretch, and minds reset cleanly before the next engaging block.",
        points: [
          "Supports healthy eye-care and hydration habits",
          "Prevents screen fatigue and keeps energy balanced",
          "Simple movement reset between focused sessions",
        ],
      },
      {
        badge: "Class Block · 40 min",
        title: "Mentor-Guided Practice",
        desc: "Hands-on practice, language expression, and collaborative challenges where mentors observe learners closely and guide each student patiently.",
        points: [
          "Gentle real-time feedback that builds self-belief",
          "Includes Voice Studio, global languages & aptitude fun",
          "Every child celebrates small wins daily",
        ],
      },
      {
        badge: "Hands-On Exploration",
        title: "STEM & WonderBox Time",
        desc: "Offline tactile discovery where learners design, build, test, and proudly share their creations—turning curiosity into lasting real-world mastery.",
        points: [
          "Predict–Build–Show discovery right at the study desk",
          "Sparks creativity, patience, and independent thinking",
          "Celebrates process and curiosity over rote copying",
        ],
      },
    ];

    const body = document.getElementById("dayModalBody");
    document.querySelectorAll("[data-day-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        const d = items[parseInt(card.getAttribute("data-day-idx"), 10)];
        if (!d || !body) return;
        body.innerHTML = `
          <span class="pill-badge"><span class="dot"></span>${d.badge}</span>
          <h3 id="dayModalTitle">${d.title}</h3>
          <p class="modal-sub">${d.desc}</p>
          <ul class="modal-list">
            ${d.points.map((p) => `<li><span class="check-dot" aria-hidden="true">&#10003;</span><span>${p}</span></li>`).join("")}
          </ul>
          <div class="modal-actions">
            <button class="btn btn-amber" type="button" data-jump-apply>Enroll Now &rarr;</button>
          </div>
        `;
        const jump = body.querySelector("[data-jump-apply]");
        if (jump) jump.addEventListener("click", () => {
          closeModalById("dayModal");
          openModalById("applyModal");
        });
        openModalById("dayModal");
      });
    });
  }

  // ---- Parent Dashboard (LMS) — ONLY 3 Requested Tabs! ----
  function initLms() {
    const data = {
      attendance: [
        { title: "Monthly Presence Summary", sub: "Consistent live class participation", pill: "96% Present", cls: "present" },
        { title: "Morning Assembly & Wellness", sub: "Active warm check-in attendance", pill: "Consistent", cls: "present" },
        { title: "Innovation Lab Participation", sub: "Active creative & hands-on session engagement", pill: "Completed", cls: "present" },
        { title: "Leave Request Note", sub: "Submit and track excused days easily", pill: "Up to date", cls: "info" },
      ],
      messages: [
        { title: "Parent-Teacher Meeting (PTM)", sub: "Scheduled PTM announcement, timing & mentor discussion notes", pill: "Upcoming PTM", cls: "warn" },
        { title: "Management Announcement", sub: "Term Innovation & Creative Showcase highlights", pill: "New", cls: "warn" },
        { title: "Mentor Conversation", sub: "Note on speaking confidence growth this week", pill: "Replied", cls: "info" },
        { title: "Wellness Reminder", sub: "Dedicated 15–20 min Physical & Wellness & eye-break tips", pill: "Read", cls: "present" },
      ],
      progress: [
        { title: "English Communication", sub: "Reading fluency & expressive confidence", pill: "Exceeding", cls: "present" },
        { title: "Mathematics Mastery", sub: "Number sense & logical reasoning", pill: "Strong", cls: "present" },
        { title: "STEM & Discovery Portfolio", sub: "Curiosity, building & explanation skills", pill: "Excellent", cls: "present" },
        { title: "Social & Emotional Growth", sub: "Teamwork, kindness & active listening", pill: "Thriving", cls: "info" },
      ],
    };

    const tabs = document.querySelectorAll(".lms-tab");
    const body = document.getElementById("lmsBody");
    if (!tabs.length || !body) return;

    function render(key) {
      tabs.forEach((t) => {
        const active = t.getAttribute("data-lms-tab") === key;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      body.innerHTML = data[key].map((r) => `
        <div class="lms-row">
          <div><strong>${r.title}</strong><span>${r.sub}</span></div>
          <span class="status-pill ${r.cls}">${r.pill}</span>
        </div>`).join("");
    }
    tabs.forEach((t) => t.addEventListener("click", () => render(t.getAttribute("data-lms-tab"))));
    render("attendance");
  }

  // ---- FAQ Dropdown Category Panels ----
  function initFaq() {
    document.querySelectorAll(".faq-cat-block").forEach((block) => {
      const btn = block.querySelector(".faq-cat-trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const isOpen = block.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  // ---- Why Choose ZedEf Interactive Spotlight & Live Indicator ----
  function initPillars() {
    const cards = document.querySelectorAll(".pillar-card");
    const numEl = document.getElementById("whyActiveNum");
    const titleEl = document.getElementById("whyActiveTitle");
    const tagEl = document.getElementById("whyActiveTag");
    if (!cards.length) return;

    function activate(card, toggleIfSame) {
      const alreadyActive = card.classList.contains("active");
      const isMobile = window.innerWidth <= 640;
      if (toggleIfSame && isMobile && alreadyActive) {
        card.classList.remove("active");
        card.setAttribute("aria-expanded", "false");
        return;
      }
      cards.forEach((c) => {
        const on = c === card;
        c.classList.toggle("active", on);
        c.setAttribute("aria-expanded", String(on));
      });
      if (numEl) numEl.textContent = card.getAttribute("data-pillar-num") || "01";
      if (titleEl) titleEl.textContent = card.getAttribute("data-pillar-title") || "";
      if (tagEl) tagEl.textContent = card.getAttribute("data-pillar-tag") || "";
    }

    cards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        if (window.innerWidth > 640) activate(card, false);
      });
      card.addEventListener("click", () => activate(card, true));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate(card, true);
        }
      });
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
        card.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
      });
    });
  }

  // ---- Scroll Reveals ----
  function initReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    function revealInOrAboveViewport() {
      items.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        if (el.getBoundingClientRect().top < window.innerHeight + 80) {
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      });
    }
    items.forEach((el) => io.observe(el));
    setTimeout(revealInOrAboveViewport, 300);
    window.addEventListener("scroll", revealInOrAboveViewport, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(revealInOrAboveViewport, 80), { passive: true });
  }

  // Boot
  hydrateConfig();
  initHeader();
  initModals();
  initMotion();
  initCompare();
  initDayCards();
  initLms();
  initFaq();
  initPillars();
  initReveals();
})();
