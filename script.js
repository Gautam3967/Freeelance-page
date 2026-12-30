/* ==========================================================================
   Claire Mercer — Independent Video Editor (Sample Design)
   Vanilla JavaScript interactions — no external dependencies
   ========================================================================== */

document.documentElement.classList.add("js");

const SAMPLE_SLOTS = {
  reel: {
    code: "REEL_PLACEHOLDER_00",
    title: "2026 Showreel Slot",
    runtime: "01:30:00",
    ratio: "16:9 · 4K Master",
    frameNote:
      "Reserved for a 90-second montage reel (MP4, Vimeo, or Frame.io embed).",
    description:
      "Demonstrates the hero screening frame for a freelance editor's primary reel. In a live site, this opens an embedded showreel player with chapters and sound toggle.",
    specs: [
      { label: "Format", value: "Commercial & Doc Highlights" },
      { label: "Delivery", value: "ProRes 422 HQ / H.264" },
      { label: "Frame Rate", value: "24 fps" },
      { label: "Audio", value: "-14 LUFS Stereo Mix" },
    ],
    subject: "Showreel Format Inquiry",
  },
  "slot-01": {
    code: "SLOT 01 · COMMERCIAL",
    title: "Broadcast Spot Placeholder",
    runtime: "00:30:00",
    ratio: "2.39:1 / 16:9",
    frameNote:
      "Empty placeholder slot for a 30-second commercial cut or spec spot.",
    description:
      "Structured to showcase pacing, licensed music edits, sound transitions, and color-balanced broadcast masters. No real brand or client is attached to this template.",
    specs: [
      { label: "Cutdowns", value: "30s / 15s / 6s" },
      { label: "Suite", value: "Premiere Pro + Resolve" },
      { label: "Audio Target", value: "-23 LUFS / Broadcast" },
      { label: "Status", value: "Placeholder Template" },
    ],
    subject: "Inquiry — 30s Commercial Edit",
  },
  "slot-02": {
    code: "SLOT 02 · DOCUMENTARY",
    title: "Short Documentary Placeholder",
    runtime: "08:45:00",
    ratio: "16:9 · 24 FPS",
    frameNote:
      "Empty placeholder slot for a narrative short or portrait documentary.",
    description:
      "Highlights multi-cam interview stringouts, story structure assembly, archival pacing, and dialogue cleanup. Replace with an approved film still or streaming link.",
    specs: [
      { label: "Workflow", value: "Proxy Sync & Transcripts" },
      { label: "Rounds", value: "Assembly, Rough & Fine" },
      { label: "Captions", value: "SRT & VTT Sidecars" },
      { label: "Status", value: "Placeholder Template" },
    ],
    subject: "Inquiry — Short Documentary Edit",
  },
  "slot-03": {
    code: "SLOT 03 · VERTICAL / SOCIAL",
    title: "Paid Social Lift Placeholder",
    runtime: "00:15:00",
    ratio: "9:16 · 30 FPS",
    frameNote:
      "Empty placeholder slot for vertical short-form cuts and hook variations.",
    description:
      "Demonstrates how editors present fast-turnaround vertical campaigns with manual reframing, readable captions inside platform safe zones, and multiple opening hooks.",
    specs: [
      { label: "Variants", value: "3 Opening Hooks" },
      { label: "Aspect Ratio", value: "9:16 Vertical (1080×1920)" },
      { label: "Captions", value: "Burned-In + Sidecar" },
      { label: "Status", value: "Placeholder Template" },
    ],
    subject: "Inquiry — Social Cutdown Package",
  },
  "slot-04": {
    code: "SLOT 04 · COMMERCIAL",
    title: "Product Film Placeholder",
    runtime: "01:00:00",
    ratio: "16:9 · 4K",
    frameNote:
      "Empty placeholder slot for a studio launch film or hardware showcase.",
    description:
      "Built for crisp detail sequencing, minimal title overlays, and clean export specs suited for landing pages, keynotes, and trade shows.",
    specs: [
      { label: "Resolution", value: "3840×2160 UHD" },
      { label: "Color Space", value: "Rec.709 Balanced" },
      { label: "Extras", value: "Looping Web Hero Cut" },
      { label: "Status", value: "Placeholder Template" },
    ],
    subject: "Inquiry — Product Film Edit",
  },
  "slot-05": {
    code: "SLOT 05 · LONG-FORM",
    title: "Video Essay / Episode Slot",
    runtime: "18:20:00",
    ratio: "16:9 · 25 FPS",
    frameNote:
      "Empty placeholder slot for long-form episodes, talks, or video essays.",
    description:
      "Shows structured storytelling across chapters with subtle lower thirds, pacing adjustments, music stems, and consistent audio loudness for streaming platforms.",
    specs: [
      { label: "Structure", value: "Chaptered Narrative" },
      { label: "Graphics", value: "Clean Lower Thirds" },
      { label: "Delivery", value: "4K H.264 / Audio Stems" },
      { label: "Status", value: "Placeholder Template" },
    ],
    subject: "Inquiry — Long-Form Episode Edit",
  },
  "slot-06": {
    code: "SLOT 06 · VERTICAL / SOCIAL",
    title: "Event Recap Placeholder",
    runtime: "00:45:00",
    ratio: "4:5 & 9:16",
    frameNote:
      "Empty placeholder slot for conference, exhibition, or live recap edits.",
    description:
      "Designed for tight turnaround recap reels combining crowd energy, short soundbites, and clean branded title slates delivered across multiple social aspect ratios.",
    specs: [
      { label: "Turnaround", value: "Same-Week Delivery" },
      { label: "Ratios", value: "16:9, 4:5 & 9:16" },
      { label: "Audio", value: "Voice + Music Ducking" },
      { label: "Status", value: "Placeholder Template" },
    ],
    subject: "Inquiry — Event Recap Edit",
  },
};

const pad2 = (n) => String(Math.floor(n)).padStart(2, "0");

/* --------------------------------------------------------------------------
   1. Scroll Header State & Timecode Readout (24 fps, mapped to 01:30 reel)
   -------------------------------------------------------------------------- */
function initScrollTimecode() {
  const header = document.getElementById("siteHeader");
  const readout = document.getElementById("scrollTimecode");
  if (!header && !readout) return;

  const REEL_FRAMES = 90 * 24; // 00:01:30:00 total reel
  let ticking = false;

  const update = () => {
    const scrollY = window.scrollY || 0;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 12);
    }

    if (readout) {
      const totalFrames = Math.round(progress * REEL_FRAMES);
      const frames = totalFrames % 24;
      const totalSeconds = Math.floor(totalFrames / 24);
      const seconds = totalSeconds % 60;
      const minutes = Math.floor(totalSeconds / 60) % 60;
      readout.textContent = `00:${pad2(minutes)}:${pad2(seconds)}:${pad2(frames)}`;
    }

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  update();
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  if (!toggle || !menu) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute("aria-expanded", String(isOpen));
    menu.hidden = !isOpen;
  };

  toggle.addEventListener("click", () => {
    const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!currentlyOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 900 && !menu.hidden) {
      setOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. Services Ledger Accordion
   -------------------------------------------------------------------------- */
function initServicesAccordion() {
  const container = document.getElementById("servicesAccordion");
  if (!container) return;

  const triggers = container.querySelectorAll(".ledger__trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });
}

/* --------------------------------------------------------------------------
   4. Sample Work Category Filter
   -------------------------------------------------------------------------- */
function initWorkFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("#reelGrid .reel-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Placeholder Screening Modal
   -------------------------------------------------------------------------- */
function initSampleModal() {
  const modal = document.getElementById("sampleModal");
  if (!modal) return;

  const codeEl = document.getElementById("modalCode");
  const titleEl = document.getElementById("modalTitle");
  const frameNoteEl = document.getElementById("modalFrameNote");
  const runtimeEl = document.getElementById("modalRuntime");
  const ratioEl = document.getElementById("modalRatio");
  const descEl = document.getElementById("modalDesc");
  const specsEl = document.getElementById("modalSpecs");
  const inquireLink = document.getElementById("modalInquireLink");
  const closeBtn = modal.querySelector(".modal__close");

  let lastTrigger = null;

  const openModal = (slotKey, triggerEl) => {
    const data = SAMPLE_SLOTS[slotKey];
    if (!data) return;

    lastTrigger = triggerEl || null;
    codeEl.textContent = data.code;
    titleEl.textContent = data.title;
    frameNoteEl.textContent = data.frameNote;
    runtimeEl.textContent = data.runtime;
    ratioEl.textContent = data.ratio;
    descEl.textContent = data.description;

    specsEl.innerHTML = "";
    data.specs.forEach((spec) => {
      const wrap = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = spec.label;
      dd.textContent = spec.value;
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      specsEl.appendChild(wrap);
    });

    inquireLink.href = `mailto:bookings@merceredit.example?subject=${encodeURIComponent(
      data.subject
    )}`;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll("[data-open-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.openSample, btn);
    });
  });

  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   6. Pricing Billing Toggle (Per Project vs Day / Retainer)
   -------------------------------------------------------------------------- */
function initBillingToggle() {
  const buttons = document.querySelectorAll(".billing-toggle__btn");
  const prices = document.querySelectorAll("[data-price-project]");
  const units = document.querySelectorAll("[data-unit-project]");
  if (!buttons.length || !prices.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.billing === "day" ? "day" : "project";

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      prices.forEach((el) => {
        el.textContent =
          mode === "day" ? el.dataset.priceDay : el.dataset.priceProject;
      });

      units.forEach((el) => {
        el.textContent =
          mode === "day" ? el.dataset.unitDay : el.dataset.unitProject;
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Copy Email Button
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  const label = document.getElementById("copyEmailLabel");
  if (!btn || !label) return;

  let resetTimer = null;

  const fallbackCopy = (text) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "absolute";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  };

  btn.addEventListener("click", async () => {
    const email = btn.dataset.email || "bookings@merceredit.example";
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = fallbackCopy(email);
      }
    } else {
      copied = fallbackCopy(email);
    }

    if (copied) {
      btn.classList.add("is-copied");
      label.textContent = `Copied: ${email}`;
    } else {
      label.textContent = email;
    }

    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      btn.classList.remove("is-copied");
      label.textContent = "Copy email address";
    }, 2600);
  });
}

/* --------------------------------------------------------------------------
   8. Subtle Scroll Reveal
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -36px 0px",
    }
  );

  items.forEach((el) => observer.observe(el));
}

/* Initialize all modules */
initScrollTimecode();
initMobileMenu();
initServicesAccordion();
initWorkFilter();
initSampleModal();
initBillingToggle();
initCopyEmail();
initScrollReveal();