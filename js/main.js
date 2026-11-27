// ============================================================
//  Mor Digital: comportamiento del sitio
//  Usa WHATSAPP_NUMBER, INSTAGRAM_USER y WHATSAPP_MESSAGE (config.js)
//  y PROJECTS (projects.js).
// ============================================================

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Utilidades ----------

  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const icon = (id, cls = "icon") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  const externalLink = (url, text, cls = "btn btn-ghost btn-sm") =>
    `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(text)} ${icon("ext")}</a>`;

  // ---------- Contacto (WhatsApp e Instagram) ----------

  function setupContactLinks() {
    const waUrl = `https://wa.me/${encodeURIComponent(WHATSAPP_NUMBER)}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    const igUrl = `https://www.instagram.com/${encodeURIComponent(INSTAGRAM_USER)}/`;

    document.querySelectorAll("[data-wa]").forEach((a) => {
      a.href = waUrl;
      a.target = "_blank";
      a.rel = "noopener";
    });
    document.querySelectorAll("[data-ig]").forEach((a) => {
      a.href = igUrl;
      a.target = "_blank";
      a.rel = "noopener";
    });
    document.querySelectorAll("[data-ig-user]").forEach((el) => {
      el.textContent = `@${INSTAGRAM_USER}`;
    });
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  // ---------- Proyectos ----------

  const TYPE_ORDER = { cliente: 0, propio: 1 };

  function sortProjects(list) {
    return list
      .map((p, i) => ({ p, i }))
      .sort((a, b) => {
        const t = (TYPE_ORDER[a.p.tipo] ?? 9) - (TYPE_ORDER[b.p.tipo] ?? 9);
        if (t !== 0) return t;
        const d = (b.p.destacado ? 1 : 0) - (a.p.destacado ? 1 : 0);
        return d !== 0 ? d : a.i - b.i;
      })
      .map(({ p }) => p);
  }

  // "capturas/interpro/domotica.png" → "img/projects/interpro-domotica"
  // (misma regla que usa _tools/optimize-images.js para nombrar los webp)
  const webpBase = (capturaPath) =>
    "img/projects/" +
    String(capturaPath)
      .replace(/^\.?\/?capturas\//, "")
      .replace(/\.(png|jpe?g|webp)$/i, "")
      .replace(/[\\/]/g, "-");

  function picture(img, sizes) {
    const base = webpBase(img.captura);
    return `<img src="${esc(base)}-1200.webp"
      srcset="${esc(base)}-640.webp 640w, ${esc(base)}-1200.webp 1200w"
      sizes="${sizes}" width="1200" height="750"
      alt="${esc(img.alt || "")}" loading="lazy" decoding="async">`;
  }

  function includesList(items) {
    if (!items || !items.length) return "";
    return `<ul class="includes">${items.map((t) => `<li>${icon("check", "")}<span>${esc(t)}</span></li>`).join("")}</ul>`;
  }

  function projectBody(p) {
    const tag = p.tipo === "cliente" ? `<span class="tag">Cliente:</span> ` : "";
    const label = p.destacado ? `<span class="featured-label">Caso destacado</span>` : "";
    const links = (p.links || []).map((l) => externalLink(l.url, l.texto)).join("");
    return `
      <div class="project-body">
        ${label}
        ${p.rubro ? `<p class="project-rubro">${esc(p.rubro)}</p>` : ""}
        <h3>${tag}${esc(p.titulo)}</h3>
        ${p.descripcion ? `<p class="project-desc">${esc(p.descripcion)}</p>` : ""}
        ${includesList(p.incluye)}
        ${links ? `<div class="project-links">${links}</div>` : ""}
      </div>`;
  }

  function carousel(p, sizes) {
    const slides = p.imagenes
      .map(
        (img, i) => `
        <figure class="slide" role="group" aria-roledescription="diapositiva" aria-label="${i + 1} de ${p.imagenes.length}${img.titulo ? `: ${esc(img.titulo)}` : ""}">
          <div class="shot">${picture(img, sizes)}</div>
          ${
            img.titulo || img.link
              ? `<figcaption class="slide-caption">
                  <strong>${esc(img.titulo || "")}</strong>
                  ${img.link ? externalLink(img.link, img.textoLink || "Ver sitio", "btn btn-gold btn-sm") : ""}
                </figcaption>`
              : ""
          }
        </figure>`
      )
      .join("");

    const dots = p.imagenes
      .map(
        (img, i) =>
          `<button type="button" class="carousel-dot" data-index="${i}" aria-label="Ver ${esc(img.titulo || `imagen ${i + 1}`)}"${i === 0 ? ' aria-current="true"' : ""}></button>`
      )
      .join("");

    return `
      <div class="carousel" role="region" aria-roledescription="carrusel" aria-label="Capturas de ${esc(p.titulo)}">
        <div class="carousel-track" tabindex="0">${slides}</div>
        <div class="carousel-nav">
          <button type="button" class="carousel-btn" data-dir="-1" aria-label="Anterior" disabled>${icon("prev", "")}</button>
          <div class="carousel-dots">${dots}</div>
          <button type="button" class="carousel-btn" data-dir="1" aria-label="Siguiente">${icon("next", "")}</button>
        </div>
      </div>`;
  }

  function projectCard(p) {
    const featured = !!p.destacado;
    const sizes = featured ? "(min-width: 1120px) 620px, (min-width: 960px) 56vw, 100vw" : "(min-width: 720px) 50vw, 100vw";
    const imgs = p.imagenes || [];
    let media = "";
    if (imgs.length > 1) media = carousel(p, sizes);
    else if (imgs.length === 1) media = `<div class="shot">${picture(imgs[0], sizes)}</div>`;

    return `<article class="project-card reveal${featured ? " is-featured" : ""}">${media}${projectBody(p)}</article>`;
  }

  function renderProjects() {
    const root = document.getElementById("projects-root");
    if (!root || typeof PROJECTS === "undefined") return;

    const sorted = sortProjects(PROJECTS);
    const featured = sorted.filter((p) => p.destacado);
    const clients = sorted.filter((p) => !p.destacado && p.tipo === "cliente");
    const own = sorted.filter((p) => !p.destacado && p.tipo === "propio");

    let html = featured.map(projectCard).join("");
    if (clients.length) {
      html += `<h3 class="projects-subtitle reveal">Más trabajos para clientes</h3>
               <div class="projects-grid">${clients.map(projectCard).join("")}</div>`;
    }
    if (own.length) {
      html += `<h3 class="projects-subtitle reveal">Proyectos propios</h3>
               <div class="projects-grid">${own.map(projectCard).join("")}</div>`;
    }
    root.innerHTML = html;
    root.querySelectorAll(".carousel").forEach(setupCarousel);
  }

  // ---------- Carrusel (scroll-snap nativo + flechas y puntos) ----------

  function setupCarousel(el) {
    const track = el.querySelector(".carousel-track");
    const slides = [...el.querySelectorAll(".slide")];
    const dots = [...el.querySelectorAll(".carousel-dot")];
    const prev = el.querySelector('[data-dir="-1"]');
    const next = el.querySelector('[data-dir="1"]');
    let current = 0;

    const goTo = (i, instant = false) => {
      const target = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: target * track.clientWidth, behavior: reduceMotion || instant ? "auto" : "smooth" });
    };

    const update = () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i === current && dots[i]?.getAttribute("aria-current")) return;
      current = i;
      dots.forEach((d, j) => (j === i ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
      prev.disabled = i <= 0;
      next.disabled = i >= slides.length - 1;
    };

    let ticking = false;
    track.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          update();
          ticking = false;
        });
      },
      { passive: true }
    );

    prev.addEventListener("click", () => goTo(current - 1));
    next.addEventListener("click", () => goTo(current + 1));
    dots.forEach((d) => d.addEventListener("click", () => goTo(Number(d.dataset.index))));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1); }
    });
    window.addEventListener("resize", () => goTo(current, true), { passive: true });
  }

  // ---------- Animaciones de aparición ----------

  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Pequeño escalonado entre tarjetas hermanas.
    items.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      const idx = siblings.indexOf(el);
      if (idx > 0) el.style.setProperty("--delay", `${Math.min(idx, 4) * 90}ms`);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  }

  // ---------- Inicio ----------

  setupContactLinks();
  renderProjects();
  setupReveal();
})();
