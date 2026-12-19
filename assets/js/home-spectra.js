(() => {
  const header = document.querySelector(".v2-header");
  const links = [...header.querySelectorAll('.v2-navigation a[href^="#"]')];
  const sections = links.map(link => document.querySelector(link.hash));

  function updateNavigation() {
    header.classList.toggle("is-scrolled", window.scrollY > 18);
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = i;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      // On tall screens News and Services can share the same final scroll position.
      const target = links.findIndex(link => link.hash === window.location.hash);
      current = target >= 0 && sections[target].getBoundingClientRect().top >= header.offsetHeight
        ? target : links.length - 1;
    }
    if (links[current].hasAttribute("aria-current")) return;
    links.forEach(link => link.removeAttribute("aria-current"));
    links[current].setAttribute("aria-current", "location");
  }

  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("hashchange", updateNavigation);
  window.addEventListener("resize", updateNavigation);
  updateNavigation();

  const canvas = document.getElementById("home-spectra");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const hero = document.getElementById("about");
  const toggle = hero.querySelector(".v2-motion");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = motion.matches;
  let visible = true;
  let frame = 0;
  let last = 0;
  let phase = 0;
  let pointer = 0;
  let drift = 0;
  let width, height;

  function draw() {
    const mobile = width <= 760;
    const dark = document.documentElement.dataset.theme === "dark";
    ctx.clearRect(0, 0, width, height);
    ctx.lineDashOffset = -phase * 14;

    // Each strand follows the same two peaks, offset by its spectral band.
    for (let i = 0; i < 36; i++) {
      const band = i / 35;
      const hue = 196 + band * 81;
      const ink = alpha => `hsla(${hue}, 78%, ${dark ? 74 : 56}%, ${alpha})`;
      if (mobile) {
        ctx.strokeStyle = ink(0.23);
      } else {
        // Lower the line opacity under the biography, leaving the portrait side vivid.
        const stroke = ctx.createLinearGradient(0, 0, width, 0);
        stroke.addColorStop(0, ink(0.26));
        stroke.addColorStop(0.16, ink(0.055));
        stroke.addColorStop(0.51, ink(0.045));
        stroke.addColorStop(0.71, ink(0.33));
        stroke.addColorStop(1, ink(0.46));
        ctx.strokeStyle = stroke;
      }
      ctx.lineWidth = i % 8 === 0 ? 1.2 : 0.8;
      ctx.setLineDash(i % 5 === 0 ? [1, 5] : []);
      ctx.beginPath();
      for (let x = 0; x <= width + 5; x += 5) {
        const u = x / width;
        const wave = 0.068 * Math.sin(11 * u + band * 3.7 + phase)
          + 0.042 * Math.cos(17 * u - band * 2 + phase * 0.7)
          + 0.07 * drift * Math.sin(5 * u + band * 2.8);
        const y = mobile
          ? 0.43 + band * 0.23 + wave
          : 0.61 + band * 0.27 + wave
            - 0.4 * Math.exp(-Math.pow((u - 0.84 + 0.14 * band) / 0.145, 2))
            - 0.3 * Math.exp(-Math.pow((u - 1.07 + 0.14 * band) / 0.093, 2));
        ctx.lineTo(x, y * height);
      }
      ctx.stroke();
    }
  }

  function resize() {
    width = canvas.clientWidth;
    const bottom = width <= 760 ? hero.querySelector(".v2-about__media") : hero;
    height = Math.ceil(bottom.getBoundingClientRect().bottom + window.scrollY);
    const ratio = Math.min(window.devicePixelRatio, 2);
    canvas.style.height = height + "px";
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }

  function animate(now) {
    if (now - last >= 32) {
      phase += Math.min(now - last, 60) / 4300;
      last = now;
      drift += (pointer - drift) * 0.05;
      draw();
    }
    frame = requestAnimationFrame(animate);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    if (!paused && visible && !document.hidden) frame = requestAnimationFrame(animate);
    toggle.title = paused ? "Play animation" : "Pause animation";
    toggle.setAttribute("aria-label", toggle.title);
    toggle.querySelector("i").className = paused ? "fas fa-play" : "fas fa-pause";
  }

  window.addEventListener("pointermove", event => {
    if (visible && event.pointerType === "mouse") pointer = event.pageY / height - 0.5;
  }, { passive: true });
  toggle.addEventListener("click", () => {
    paused = !paused;
    syncMotion();
  });
  motion.addEventListener("change", () => {
    paused = motion.matches;
    syncMotion();
  });
  document.addEventListener("visibilitychange", syncMotion);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }).observe(canvas);
  new ResizeObserver(resize).observe(hero);
  new MutationObserver(draw).observe(document.documentElement, { attributeFilter: ["data-theme"] });
  resize();
  toggle.hidden = false;
  syncMotion();
})();
