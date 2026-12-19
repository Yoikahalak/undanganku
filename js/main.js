/**
 * Main Script - Undangan Pernikahan Digital
 */
(function () {
  "use strict";

  const cfg = typeof WEDDING_CONFIG !== "undefined" ? WEDDING_CONFIG : null;

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && text !== undefined) el.textContent = text;
  }

  function setAttr(id, attr, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.setAttribute(attr, val);
  }

  /* 1. Render Dynamic Lists (tanpa menimpa teks/foto yang sudah diedit di index.html) */
  function hydrateConfig() {
    if (!cfg) return;

    // Love Story (render dari config jika belum diisi manual di index.html)
    const storyContainer = document.getElementById("lovestory-list");
    if (storyContainer && storyContainer.children.length === 0 && Array.isArray(cfg.loveStory)) {
      cfg.loveStory.forEach((item) => {
        const card = document.createElement("article");
        card.className = "story-card";

        const yearEl = document.createElement("h3");
        yearEl.className = "story-year";
        yearEl.textContent = item.year;

        const textEl = document.createElement("p");
        textEl.className = "story-text";
        textEl.textContent = item.text;

        card.appendChild(yearEl);
        card.appendChild(textEl);
        storyContainer.appendChild(card);
      });
    }

    // Wedding Gift / Amplop Digital (render dari config jika belum diisi manual di index.html)
    const giftContainer = document.getElementById("gift-list");
    if (giftContainer && giftContainer.children.length === 0 && Array.isArray(cfg.gifts)) {
      cfg.gifts.forEach((gift) => {
        const card = document.createElement("div");
        card.className = "gift-card";

        const bankEl = document.createElement("div");
        bankEl.className = "gift-bank";
        bankEl.textContent = gift.bank;

        const numEl = document.createElement("p");
        numEl.className = "gift-number";
        numEl.textContent = gift.accountNumber;

        const ownerEl = document.createElement("p");
        ownerEl.className = "gift-owner";
        ownerEl.textContent = `a.n. ${gift.accountName}`;

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn-copy-gift";
        copyBtn.textContent = "Salin Nomor";

        copyBtn.addEventListener("click", () => {
          const copyText = gift.accountNumber;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(copyText).catch(() => {});
          } else {
            const ta = document.createElement("textarea");
            ta.value = copyText;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
          }
          copyBtn.textContent = "Nomor Tersalin!";
          setTimeout(() => {
            copyBtn.textContent = "Salin Nomor";
          }, 2000);
        });

        card.appendChild(bankEl);
        card.appendChild(numEl);
        card.appendChild(ownerEl);
        card.appendChild(copyBtn);
        giftContainer.appendChild(card);
      });
    }

    // Music Source
    const audioEl = document.getElementById("bg-music");
    if (audioEl && !audioEl.getAttribute("src") && cfg.musicUrl) {
      audioEl.src = cfg.musicUrl;
    }
  }

  /* 2. Personalized Guest Name from URL (?to=...) */
  function loadGuestName() {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get("to") || params.get("kepada");
    if (guest && guest.trim()) {
      const cleanName = guest.trim();
      setText("guest-name", cleanName);
      const rsvpNameInput = document.getElementById("rsvp-name");
      if (rsvpNameInput) rsvpNameInput.value = cleanName;
    }
  }

  /* 3. Open Invitation, Music, Auto Scroll, QR & Bottom Nav */
  function initCoverAndMusic() {
    const cover = document.getElementById("cover");
    const openBtn = document.getElementById("open-invitation-btn");
    const floatingActions = document.getElementById("floating-actions");
    const bottomNav = document.getElementById("bottom-nav");
    const musicBtn = document.getElementById("music-toggle");
    const audio = document.getElementById("bg-music");
    let isPlaying = false;

    function playMusic() {
      if (!audio || !audio.getAttribute("src")) return;
      audio
        .play()
        .then(() => {
          isPlaying = true;
          musicBtn?.classList.add("playing");
        })
        .catch(() => {
          isPlaying = false;
        });
    }

    openBtn?.addEventListener("click", () => {
      cover?.classList.add("opened");
      document.body.classList.remove("locked");
      floatingActions?.classList.remove("hidden");
      bottomNav?.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
      playMusic();
    });

    musicBtn?.addEventListener("click", () => {
      if (!audio) return;
      if (isPlaying) {
        audio.pause();
        isPlaying = false;
        musicBtn.classList.remove("playing");
      } else {
        playMusic();
      }
    });

    // Auto Scroll
    const autoScrollBtn = document.getElementById("autoscroll-toggle");
    let scrollTimer = null;

    function stopAutoScroll() {
      if (scrollTimer) {
        clearInterval(scrollTimer);
        scrollTimer = null;
      }
      autoScrollBtn?.classList.remove("active-scroll");
      if (autoScrollBtn) {
        autoScrollBtn.innerHTML = '<i class="bx bx-play"></i>';
      }
    }

    autoScrollBtn?.addEventListener("click", () => {
      if (scrollTimer) {
        stopAutoScroll();
      } else {
        autoScrollBtn.classList.add("active-scroll");
        autoScrollBtn.innerHTML = '<i class="bx bx-pause"></i>';
        scrollTimer = setInterval(() => {
          if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
            stopAutoScroll();
          } else {
            window.scrollBy(0, 1);
          }
        }, 25);
      }
    });

    // QR Code Modal
    const qrBtn = document.getElementById("qr-toggle");
    const qrModal = document.getElementById("qr-modal");
    const qrClose = document.getElementById("qr-close");
    const qrImage = document.getElementById("qr-image");

    qrBtn?.addEventListener("click", () => {
      if (qrImage) {
        const currentUrl = encodeURIComponent(window.location.href);
        qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${currentUrl}`;
      }
      qrModal?.classList.remove("hidden");
    });

    qrClose?.addEventListener("click", () => qrModal?.classList.add("hidden"));
    qrModal?.addEventListener("click", (e) => {
      if (e.target === qrModal) qrModal.classList.add("hidden");
    });

    // Bottom Nav Active Sync on Scroll
    const navLinks = document.querySelectorAll("#bottom-nav .nav-item");
    window.addEventListener(
      "scroll",
      () => {
        const scrollPos = window.scrollY + 180;
        navLinks.forEach((link) => {
          const targetId = link.getAttribute("data-target");
          const sec = targetId ? document.getElementById(targetId) : null;
          if (!sec) return;
          const top = sec.offsetTop;
          const height = sec.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach((l) => l.classList.remove("active"));
            link.classList.add("active");
          }
        });
      },
      { passive: true }
    );
  }

  /* 4. Live Countdown Timer */
  function initCountdown() {
    const targetTime = new Date(cfg?.weddingDateISO || "2026-12-28T08:00:00+07:00").getTime();

    function update() {
      const now = Date.now();
      const diff = Math.max(0, targetTime - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setText("cd-days", String(days).padStart(2, "0"));
      setText("cd-hours", String(hours).padStart(2, "0"));
      setText("cd-minutes", String(minutes).padStart(2, "0"));
      setText("cd-seconds", String(seconds).padStart(2, "0"));
    }

    update();
    setInterval(update, 1000);
  }

  /* 5. Scroll Reveal Observer */
  function initReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("visible"));
      return;
    }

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

    targets.forEach((el) => observer.observe(el));
  }

  /* 6. RSVP & Ucapan Doa (localStorage) */
  function initRsvp() {
    const STORAGE_KEY = "wedding_wishes_rifda_haikal";
    const form = document.getElementById("rsvp-form");
    const listEl = document.getElementById("wishes-list");

    const defaultWishes = [
      {
        name: "Keluarga Besar",
        status: "Hadir",
        message: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Semoga menjadi keluarga sakinah, mawaddah, warahmah.",
      },
      {
        name: "Sahabat Kampus",
        status: "Hadir",
        message: "Selamat menempuh hidup baru Rifda & Haikal! Lancar sampai hari H ya.",
      },
    ];

    function getWishes() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : defaultWishes;
      } catch {
        return defaultWishes;
      }
    }

    function renderWishes() {
      if (!listEl) return;
      const wishes = getWishes();
      listEl.innerHTML = "";
      wishes.forEach((w) => {
        const item = document.createElement("div");
        item.className = "wish-item";

        const header = document.createElement("div");
        header.className = "wish-header";

        const nameEl = document.createElement("span");
        nameEl.className = "wish-name";
        nameEl.textContent = w.name;

        const badgeEl = document.createElement("span");
        badgeEl.className = "wish-badge";
        badgeEl.textContent = w.guests ? `${w.status} (${w.guests})` : w.status;

        const msgEl = document.createElement("p");
        msgEl.className = "wish-msg";
        msgEl.textContent = w.message;

        header.appendChild(nameEl);
        header.appendChild(badgeEl);
        item.appendChild(header);
        item.appendChild(msgEl);
        listEl.appendChild(item);
      });
    }

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("rsvp-name");
      const statusInput = document.getElementById("rsvp-status");
      const guestsInput = document.getElementById("rsvp-guests");
      const msgInput = document.getElementById("rsvp-message");

      const name = nameInput?.value.trim();
      const status = statusInput?.value || "Hadir";
      const guests = guestsInput?.value || "1 Orang";
      const message = msgInput?.value.trim();

      if (!name || !message) return;

      const wishes = getWishes();
      wishes.unshift({ name, status, guests, message });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
      } catch {
        // Ignore storage quota errors
      }

      if (msgInput) msgInput.value = "";
      renderWishes();
    });

    renderWishes();
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    loadGuestName();
    initCoverAndMusic();
    initCountdown();
    initReveal();
    initRsvp();
  });
})();
