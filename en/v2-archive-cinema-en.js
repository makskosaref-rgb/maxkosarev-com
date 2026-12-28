/**
 * V2 CINEMA SHOWREEL PLAYER + DEEP-DIVE ARCHIVE DRAWER (EVENTS / CREATIVE / COMMERCIAL)
 * ------------------------------------------------------------------------------------
 * Interactive layer for the English edition of maxkosarev.com:
 * 1) Fullscreen 24fps Showreel / Case Player (plays a real .mp4 from V2_PORTFOLIO
 *    or renders a smooth 24fps montage with cross-dissolves, slow push-ins, and live timecode).
 * 2) Deep-dive interactive Archive drawer ("Open Archive") with tabs:
 *    "Events", "Creative", "Commercial" + full-frame lightbox zoom.
 */

(function () {
  const prefersReduced = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatTC(sec, fps = 24) {
    const fTotal = Math.max(0, Math.floor(sec * fps));
    const ff = String(fTotal % fps).padStart(2, "0");
    const sTotal = Math.floor(fTotal / fps);
    const ss = String(sTotal % 60).padStart(2, "0");
    const mm = String(Math.floor(sTotal / 60) % 60).padStart(2, "0");
    return `01:${mm}:${ss}:${ff}`;
  }

  function injectSharedOverlayStyles() {
    if (document.getElementById("v2-overlay-styles")) return;
    const style = document.createElement("style");
    style.id = "v2-overlay-styles";
    style.textContent = `
      .v2-modal, .v2-archive-drawer {
        position: fixed;
        inset: 0;
        z-index: 9800;
        background: rgba(8, 9, 11, 0.94);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        color: #EFECE6;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.42s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.42s;
        font-family: "Golos Text", "Onest", system-ui, sans-serif;
      }
      .v2-modal.is-open, .v2-archive-drawer.is-open {
        opacity: 1;
        visibility: visible;
      }
      .v2-modal {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: clamp(16px, 3.5vw, 44px);
      }
      .v2-modal-inner {
        width: min(1260px, 100%);
        display: flex;
        flex-direction: column;
        gap: 14px;
        transform: translateY(18px) scale(0.985);
        transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .v2-modal.is-open .v2-modal-inner {
        transform: translateY(0) scale(1);
      }
      .v2-modal-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 14px;
        flex-wrap: wrap;
      }
      .v2-mono {
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-variant-numeric: tabular-nums;
      }
      .v2-close-btn {
        appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.05);
        color: #F4F1EA;
        padding: 8px 16px;
        border-radius: 999px;
        font-size: 12px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        transition: background 0.22s, border-color 0.22s;
      }
      .v2-close-btn:hover, .v2-close-btn:focus-visible {
        background: rgba(255, 255, 255, 0.16);
        border-color: rgba(255, 255, 255, 0.5);
        outline: none;
      }
      .v2-stage {
        position: relative;
        width: 100%;
        aspect-ratio: 2.39 / 1;
        max-height: 70vh;
        background: #040406;
        border: 1px solid rgba(255, 255, 255, 0.12);
        overflow: hidden;
      }
      @media (max-width: 720px) {
        .v2-stage { aspect-ratio: 16 / 9; }
      }
      .v2-stage canvas, .v2-stage video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .v2-stage [hidden] { display: none !important; }
      .v2-stage-hud {
        position: absolute;
        inset: 14px 18px;
        pointer-events: none;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        font-size: 11px;
        color: rgba(244, 241, 234, 0.82);
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.75);
      }
      .v2-stage-controls {
        display: flex;
        align-items: center;
        gap: 14px;
        flex-wrap: wrap;
      }
      .v2-scrub {
        flex: 1;
        min-width: 160px;
        height: 24px;
        display: flex;
        align-items: center;
        cursor: pointer;
      }
      .v2-scrub-track {
        width: 100%;
        height: 2px;
        background: rgba(255, 255, 255, 0.18);
      }
      .v2-scrub-fill {
        height: 100%;
        width: 0%;
        background: #D6BE9B;
      }
      .v2-chapters {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }
      .v2-chap-btn {
        appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: transparent;
        color: #A9A6A0;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 11px;
        cursor: pointer;
      }
      .v2-chap-btn.is-active {
        border-color: #D6BE9B;
        color: #F4F1EA;
        background: rgba(214, 190, 155, 0.14);
      }

      /* DEEP-DIVE ARCHIVE DRAWER (EVENTS / CREATIVE / COMMERCIAL) */
      .v2-archive-drawer {
        overflow-y: auto;
        padding: clamp(24px, 4vw, 56px);
      }
      .v2-archive-shell {
        width: min(1240px, 100%);
        margin: 0 auto;
        transform: translateY(20px);
        transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .v2-archive-drawer.is-open .v2-archive-shell {
        transform: translateY(0);
      }
      .v2-archive-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
        padding-bottom: 22px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        margin-bottom: 28px;
      }
      .v2-archive-tabs {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .v2-arch-tab {
        appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: transparent;
        color: #A9A6A0;
        padding: 9px 18px;
        border-radius: 999px;
        font-size: 13.5px;
        cursor: pointer;
        transition: all 0.22s;
      }
      .v2-arch-tab.is-active {
        background: #F4F1EA;
        color: #0B0C0E;
        border-color: #F4F1EA;
        font-weight: 500;
      }
      .v2-archive-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: clamp(18px, 2.5vw, 32px);
      }
      @media (max-width: 780px) {
        .v2-archive-grid { grid-template-columns: 1fr; }
      }
      .v2-arch-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
        cursor: zoom-in;
      }
      .v2-arch-frame {
        aspect-ratio: 16 / 10;
        overflow: hidden;
        background: #141518;
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .v2-arch-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .v2-arch-card:hover .v2-arch-frame img {
        transform: scale(1.04);
      }
      .v2-archive-empty {
        grid-column: 1 / -1;
        padding: 48px 24px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        text-align: center;
        color: #9E9B95;
        font-size: 14px;
      }
      .v2-lightbox-zoom {
        position: fixed;
        inset: 0;
        z-index: 9950;
        background: rgba(5, 6, 8, 0.96);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 28px;
        cursor: zoom-out;
      }
      .v2-lightbox-zoom.is-open { display: flex; }
      .v2-lightbox-zoom img {
        max-width: 92vw;
        max-height: 86vh;
        object-fit: contain;
        border: 1px solid rgba(255, 255, 255, 0.14);
      }
    `;
    document.head.appendChild(style);
  }

  window.addEventListener("DOMContentLoaded", () => {
    injectSharedOverlayStyles();
    const data = window.V2_PORTFOLIO;
    if (!data) return;

    // 1. SHOWREEL / CASE MODAL
    const modal = document.createElement("div");
    modal.className = "v2-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Watch Showreel");
    modal.innerHTML = `
      <div class="v2-modal-inner">
        <div class="v2-modal-top">
          <div>
            <strong id="v2m-title" style="font-size:16px; font-weight:500;">Showreel 2025 / 2026</strong>
            <span id="v2m-meta" class="v2-mono" style="font-size:12px; color:#A3A09A; margin-left:14px;">2.39:1 · 24.000 FPS</span>
          </div>
          <button type="button" class="v2-close-btn v2-mono" id="v2m-close" aria-label="Close player">ESC · Close ×</button>
        </div>
        <div class="v2-stage">
          <canvas id="v2m-canvas" width="1280" height="536"></canvas>
          <video id="v2m-video" playsinline controls hidden></video>
          <div class="v2-stage-hud v2-mono">
            <div style="display:flex; justify-content:space-between;">
              <span id="v2m-scene">SCENE 01 / 06</span>
              <span id="v2m-optics">COOKE 40MM · T2.3</span>
            </div>
            <div style="display:flex; justify-content:space-between;">
              <span id="v2m-state">PLAY · 24FPS</span>
              <span id="v2m-tc">TC 01:00:00:00</span>
            </div>
          </div>
        </div>
        <div class="v2-stage-controls">
          <button type="button" class="v2-close-btn v2-mono" id="v2m-play" aria-label="Pause playback">Pause</button>
          <div class="v2-scrub" id="v2m-scrub" role="slider" aria-label="Scrub showreel timeline" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="v2-scrub-track"><div class="v2-scrub-fill" id="v2m-fill"></div></div></div>
          <div class="v2-chapters" id="v2m-chaps" aria-label="Chapters"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const canvas = modal.querySelector("#v2m-canvas");
    const ctx = canvas.getContext("2d");
    const videoEl = modal.querySelector("#v2m-video");
    const titleEl = modal.querySelector("#v2m-title");
    const metaEl = modal.querySelector("#v2m-meta");
    const sceneEl = modal.querySelector("#v2m-scene");
    const opticsEl = modal.querySelector("#v2m-optics");
    const stateEl = modal.querySelector("#v2m-state");
    const tcEl = modal.querySelector("#v2m-tc");
    const playBtn = modal.querySelector("#v2m-play");
    const scrub = modal.querySelector("#v2m-scrub");
    const fill = modal.querySelector("#v2m-fill");
    const chaps = modal.querySelector("#v2m-chaps");

    let shots = [];
    let imgs = new Map();
    let playing = false;
    let open = false;
    let elapsed = 0;
    let lastT = 0;
    let raf = null;
    const shotSec = 3.8;

    function loadImg(src) {
      if (imgs.has(src)) return Promise.resolve(imgs.get(src));
      return new Promise((res) => {
        const im = new Image();
        im.onload = () => { imgs.set(src, im); res(im); };
        im.onerror = () => res(null);
        im.src = src;
      });
    }

    function drawModalFrame() {
      if (!shots.length) return;
      const total = shots.length * shotSec;
      const idx = Math.min(shots.length - 1, Math.floor(elapsed / shotSec));
      const nextIdx = (idx + 1) % shots.length;
      const p = (elapsed % shotSec) / shotSec;
      const s = shots[idx];

      titleEl.textContent = s.title;
      metaEl.textContent = s.meta;
      opticsEl.textContent = s.optics;
      sceneEl.textContent = `SCENE ${String(idx + 1).padStart(2, "0")} / ${String(shots.length).padStart(2, "0")}`;
      tcEl.textContent = `TC ${formatTC(elapsed, 24)}`;
      const pct = (elapsed / total) * 100;
      fill.style.width = `${pct.toFixed(1)}%`;
      scrub.setAttribute("aria-valuenow", String(Math.round(pct)));

      chaps.querySelectorAll(".v2-chap-btn").forEach((b, i) => b.classList.toggle("is-active", i === idx));

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#050608";
      ctx.fillRect(0, 0, w, h);

      const drawCover = (im, alpha, zoom, pan) => {
        if (!im) return;
        ctx.save();
        ctx.globalAlpha = alpha;
        const ir = im.width / im.height;
        const cr = w / h;
        let dw, dh;
        if (ir > cr) { dh = h * zoom; dw = dh * ir; }
        else { dw = w * zoom; dh = dw / ir; }
        ctx.drawImage(im, (w - dw) / 2 + pan, (h - dh) / 2, dw, dh);
        ctx.restore();
      };

      const m = prefersReduced() ? 0 : p;
      drawCover(imgs.get(s.src), 1, 1.02 + m * 0.055, (idx % 2 ? -1 : 1) * (m - 0.5) * 24);

      // Smooth cinematic cross-dissolve during the final 18% of each shot
      if (!prefersReduced() && p > 0.82 && shots.length > 1) {
        const blend = (p - 0.82) / 0.18;
        drawCover(imgs.get(shots[nextIdx].src), blend, 1.02, 0);
      }
    }

    function tick() {
      if (!open || !playing) return;
      const now = performance.now();
      const dt = Math.min(0.1, (now - lastT) / 1000);
      lastT = now;
      elapsed = (elapsed + dt) % (shots.length * shotSec);
      drawModalFrame();
      raf = requestAnimationFrame(tick);
    }

    function openPlayer(list, startIndex = 0, directVideo = "") {
      shots = list;
      elapsed = startIndex * shotSec;
      open = true;
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";

      if (directVideo) {
        canvas.hidden = true;
        videoEl.hidden = false;
        videoEl.src = directVideo;
        videoEl.play().catch(() => {});
        return;
      }

      canvas.hidden = false;
      videoEl.hidden = true;
      chaps.innerHTML = shots
        .map((s, i) => `<button type="button" class="v2-chap-btn v2-mono" data-c="${i}" aria-label="Jump to scene ${i + 1}">${String(i + 1).padStart(2, "0")}</button>`)
        .join("");
      chaps.querySelectorAll(".v2-chap-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          elapsed = Number(btn.dataset.c) * shotSec;
          drawModalFrame();
        });
      });

      Promise.all(shots.map((s) => loadImg(s.src))).then(drawModalFrame);
      playing = !prefersReduced();
      playBtn.textContent = playing ? "Pause" : "Play";
      playBtn.setAttribute("aria-label", playing ? "Pause playback" : "Play showreel");
      stateEl.textContent = playing ? "PLAY · 24FPS" : "STILL";
      lastT = performance.now();
      if (playing) tick();
    }

    function closePlayer() {
      open = false;
      playing = false;
      if (raf) cancelAnimationFrame(raf);
      if (!videoEl.hidden) videoEl.pause();
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    modal.querySelector("#v2m-close").addEventListener("click", closePlayer);
    modal.addEventListener("click", (e) => { if (e.target === modal) closePlayer(); });
    playBtn.addEventListener("click", () => {
      playing = !playing;
      playBtn.textContent = playing ? "Pause" : "Play";
      playBtn.setAttribute("aria-label", playing ? "Pause playback" : "Play showreel");
      stateEl.textContent = playing ? "PLAY · 24FPS" : "PAUSED";
      if (playing) { lastT = performance.now(); tick(); }
      else if (raf) cancelAnimationFrame(raf);
    });
    scrub.addEventListener("click", (e) => {
      const r = scrub.getBoundingClientRect();
      elapsed = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (shots.length * shotSec);
      drawModalFrame();
    });

    // 2. DEEP-DIVE ARCHIVE DRAWER (EVENTS / CREATIVE / COMMERCIAL)
    const drawer = document.createElement("div");
    drawer.className = "v2-archive-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-label", "Archive of events, creative studies, and commercial stills");
    const evCount = String((data.archive.events || []).length).padStart(2, "0");
    const crCount = String((data.archive.creative || []).length).padStart(2, "0");
    const coCount = String((data.archive.commercial || []).length).padStart(2, "0");
    drawer.innerHTML = `
      <div class="v2-archive-shell">
        <div class="v2-archive-head">
          <div>
            <div style="font-size:24px; font-weight:500;">Archive</div>
            <div class="v2-mono" style="font-size:12px; color:#9E9B95; margin-top:4px;">EVENTS · CREATIVE STUDIES · COMMERCIAL STILLS</div>
          </div>
          <div class="v2-archive-tabs" role="tablist" aria-label="Archive categories">
            <button type="button" class="v2-arch-tab is-active" role="tab" aria-selected="true" data-arch-tab="events">Events (${evCount})</button>
            <button type="button" class="v2-arch-tab" role="tab" aria-selected="false" data-arch-tab="creative">Creative (${crCount})</button>
            <button type="button" class="v2-arch-tab" role="tab" aria-selected="false" data-arch-tab="commercial">Commercial (${coCount})</button>
          </div>
          <button type="button" class="v2-close-btn v2-mono" id="v2a-close" aria-label="Close archive">Close ×</button>
        </div>
        <div class="v2-archive-grid" id="v2a-grid"></div>
      </div>
    `;
    document.body.appendChild(drawer);

    const zoomBox = document.createElement("div");
    zoomBox.className = "v2-lightbox-zoom";
    zoomBox.setAttribute("role", "dialog");
    zoomBox.setAttribute("aria-modal", "true");
    zoomBox.setAttribute("aria-label", "Full-frame preview");
    zoomBox.innerHTML = `<img id="v2z-img" alt="Full-frame still preview">`;
    zoomBox.addEventListener("click", () => zoomBox.classList.remove("is-open"));
    document.body.appendChild(zoomBox);

    const archGrid = drawer.querySelector("#v2a-grid");
    function renderArchiveTab(tabKey) {
      const list = data.archive[tabKey] || data.archive.events || [];
      drawer.querySelectorAll("[data-arch-tab]").forEach((b) => {
        const active = b.dataset.archTab === tabKey;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (!list.length) {
        archGrid.innerHTML = `<div class="v2-archive-empty">No frames available in this category yet.</div>`;
        return;
      }

      archGrid.innerHTML = list
        .map(
          (item) => `
          <article class="v2-arch-card" role="button" tabindex="0" data-zoom-src="${item.image}" data-zoom-alt="${item.alt}" aria-label="Enlarge frame: ${item.title}">
            <div class="v2-arch-frame">
              <img src="${item.image}" alt="${item.alt}" loading="lazy">
            </div>
            <div style="display:flex; justify-content:space-between; gap:12px; align-items:baseline;">
              <span style="font-size:15px; color:#F2EFE9;">${item.title}</span>
              <span class="v2-mono" style="font-size:11px; color:#9E9B95;">${item.year}</span>
            </div>
            <div class="v2-mono" style="font-size:11.5px; color:#8E8B85;">${item.meta}</div>
          </article>
        `
        )
        .join("");

      const openZoom = (card) => {
        const zImg = zoomBox.querySelector("#v2z-img");
        zImg.src = card.dataset.zoomSrc;
        zImg.alt = card.dataset.zoomAlt;
        zoomBox.classList.add("is-open");
      };

      archGrid.querySelectorAll("[data-zoom-src]").forEach((card) => {
        card.addEventListener("click", () => openZoom(card));
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openZoom(card);
          }
        });
      });
    }

    drawer.querySelectorAll("[data-arch-tab]").forEach((btn) => {
      btn.addEventListener("click", () => renderArchiveTab(btn.dataset.archTab));
    });

    function openArchive(tabKey = "events") {
      renderArchiveTab(tabKey);
      drawer.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    function closeArchive() {
      drawer.classList.remove("is-open");
      zoomBox.classList.remove("is-open");
      document.body.style.overflow = "";
    }
    drawer.querySelector("#v2a-close").addEventListener("click", closeArchive);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (zoomBox.classList.contains("is-open")) zoomBox.classList.remove("is-open");
        else if (open) closePlayer();
        else if (drawer.classList.contains("is-open")) closeArchive();
      }
    });

    // Global API + declarative hooks
    window.V2Cinema = {
      openShowreel() {
        const list = data.showreel.chapters.map((c) => ({
          title: `${data.showreel.title} — ${c.label}`,
          meta: `${data.showreel.aspect} · ${data.showreel.duration}`,
          optics: c.optics,
          src: c.image
        }));
        openPlayer(list, 0, data.showreel.videoUrl);
      },
      openProject(projectId) {
        const idx = Math.max(0, data.featuredWorks.findIndex((w) => w.id === projectId));
        const list = data.featuredWorks.map((w) => ({
          title: w.title,
          meta: `${w.category} · ${w.duration}`,
          optics: w.optics,
          src: w.image
        }));
        openPlayer(list, idx, "");
      },
      openArchive
    };

    document.addEventListener("click", (e) => {
      const reelBtn = e.target.closest("[data-v2-showreel]");
      if (reelBtn) { e.preventDefault(); window.V2Cinema.openShowreel(); return; }
      const projBtn = e.target.closest("[data-v2-project]");
      if (projBtn) { e.preventDefault(); window.V2Cinema.openProject(projBtn.dataset.v2Project); return; }
      const archBtn = e.target.closest("[data-v2-archive]");
      if (archBtn) { e.preventDefault(); window.V2Cinema.openArchive(archBtn.dataset.v2Archive || "events"); }
    });
  });
})();
