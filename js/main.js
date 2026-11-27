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
                  ${img.link ? externalLink(img.link, img.textoLink || "Ver sitio") : ""}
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

  // ---------- Demo del inicio: chat que se responde solo ----------
  // El HTML trae el chat completo. Si el usuario pide "reducir movimiento", se queda así.
  // Si no, se esconde y se reproduce en loop, solo mientras el celular está en pantalla.

  function setupChatDemo() {
    const stream = document.querySelector("[data-chat]");
    if (!stream || reduceMotion) return;

    const phone = stream.closest(".phone");
    const msgs = [...stream.querySelectorAll("[data-msg]")];
    const typing = stream.querySelector("[data-typing]");
    const status = document.querySelector("[data-chat-status]");

    const setStatus = (isTyping) => {
      status.textContent = isTyping ? "escribiendo…" : "en línea";
      status.classList.toggle("is-typing", isTyping);
    };
    const show = (m) => {
      m.hidden = false;
      m.classList.add("pop");
      if (m.classList.contains("out")) m.classList.add("unread");
    };
    const startTyping = (readMsg) => {
      readMsg.classList.remove("unread"); // el negocio "leyó": tildes azules
      typing.hidden = false;
      typing.classList.add("pop");
      setStatus(true);
    };
    const stopTyping = () => {
      typing.hidden = true;
      typing.classList.remove("pop");
      setStatus(false);
    };
    const reset = () => {
      msgs.forEach((m) => {
        m.hidden = true;
        m.classList.remove("pop", "unread");
      });
      stopTyping();
      stream.classList.remove("is-fading");
    };

    // Guion: [espera en ms antes del paso, qué pasa]
    const SCRIPT = [
      [700, () => show(msgs[0])],
      [900, () => startTyping(msgs[0])],
      [1900, () => { stopTyping(); show(msgs[1]); }],
      [1900, () => show(msgs[2])],
      [800, () => startTyping(msgs[2])],
      [1900, () => { stopTyping(); show(msgs[3]); }],
      [4800, () => stream.classList.add("is-fading")],
      [600, reset],
    ];

    let step = 0;
    let timer = null;
    let running = false;
    let inView = false;

    const next = () => {
      const [delay, action] = SCRIPT[step];
      timer = setTimeout(() => {
        action();
        step = (step + 1) % SCRIPT.length;
        if (running) next();
      }, delay);
    };
    const start = () => {
      if (running) return;
      running = true;
      reset();
      step = 0;
      next();
    };
    const stop = () => {
      running = false;
      clearTimeout(timer);
    };
    const sync = () => (inView && !document.hidden ? start() : stop());

    reset();
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        sync();
      }, { threshold: 0.25 }).observe(phone);
    } else {
      inView = true;
      sync();
    }
    document.addEventListener("visibilitychange", sync);
  }

  // ---------- "Cómo trabajo": trazo que se dibuja con el scroll ----------
  // Une los centros de los hexágonos (los hexágonos tapan la línea) con un quiebre
  // en forma de medio hexágono entre cada paso. Vertical en celular, horizontal en escritorio.

  function setupStepsTrace() {
    const wrap = document.querySelector(".steps-wrap");
    if (!wrap) return;
    const svg = wrap.querySelector(".steps-trace");
    const track = svg.querySelector(".trace-track");
    const line = svg.querySelector(".trace-line");
    const list = wrap.querySelector(".steps");
    const steps = [...list.querySelectorAll(".step")];

    let length = 0;
    let stops = []; // largo del trazo hasta cada hexágono
    let centers = [];
    let horizontal = false;

    // Posiciones con offset* (no les afecta la animación de aparición)
    const centerOf = (step) => {
      const num = step.querySelector(".step-num");
      return {
        x: list.offsetLeft + step.offsetLeft + num.offsetLeft + num.offsetWidth / 2,
        y: list.offsetTop + step.offsetTop + num.offsetTop + num.offsetHeight / 2,
      };
    };

    const build = () => {
      centers = steps.map(centerOf);
      horizontal = Math.abs(centers[1].y - centers[0].y) < 4;
      svg.setAttribute("viewBox", `0 0 ${wrap.clientWidth} ${wrap.clientHeight}`);

      const J = 9; // tamaño del quiebre
      const K = J * 0.866;
      const parts = [`M${centers[0].x} ${centers[0].y}`];
      for (let i = 1; i < centers.length; i++) {
        const a = centers[i - 1];
        const b = centers[i];
        if (horizontal) {
          const m = (a.x + b.x) / 2;
          parts.push(`L${m - J} ${a.y}L${m - J / 2} ${a.y - K}L${m + J / 2} ${a.y - K}L${m + J} ${a.y}L${b.x} ${b.y}`);
        } else {
          const m = (a.y + b.y) / 2;
          parts.push(`L${a.x} ${m - J}L${a.x + K} ${m - J / 2}L${a.x + K} ${m + J / 2}L${a.x} ${m + J}L${b.x} ${b.y}`);
        }
      }

      // Largo acumulado hasta cada hexágono
      stops = parts.map((_, i) => {
        line.setAttribute("d", parts.slice(0, i + 1).join(""));
        return i === 0 ? 0 : line.getTotalLength();
      });
      const d = parts.join("");
      track.setAttribute("d", d);
      line.setAttribute("d", d);
      length = line.getTotalLength();
      line.style.strokeDasharray = `${length}`;
      update();
    };

    const update = () => {
      let p = 1;
      if (!reduceMotion) {
        const vh = window.innerHeight;
        const top = wrap.getBoundingClientRect().top;
        if (horizontal) {
          // Se dibuja mientras la fila sube del 85% al 40% de la pantalla
          p = (vh * 0.85 - (top + centers[0].y)) / (vh * 0.45);
        } else {
          // La punta del trazo sigue una línea imaginaria al 65% de la pantalla
          const first = top + centers[0].y;
          const last = top + centers[centers.length - 1].y;
          p = (vh * 0.65 - first) / (last - first);
        }
        p = Math.max(0, Math.min(1, p));
      }
      const drawn = length * p;
      line.style.strokeDashoffset = `${length - drawn}`;
      // El primer hexágono se enciende apenas arranca el trazo; los demás, cuando el trazo llega.
      steps.forEach((s, i) => s.classList.toggle("is-reached", i === 0 ? p > 0 : drawn >= stops[i] - 1));
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    build();
    window.addEventListener("scroll", onScroll, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(build).observe(wrap);
    else window.addEventListener("resize", build, { passive: true });
  }

  // ---------- Inicio ----------

  setupContactLinks();
  renderProjects();
  setupReveal();
  setupChatDemo();
  setupStepsTrace();
})();
