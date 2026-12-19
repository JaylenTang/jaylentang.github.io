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
  let width, height, copyLeft, copyRight;

  function waveY(u, band) {
    const wave = 0.058 * Math.sin(11 * u + band * 3.7 + phase)
      + 0.036 * Math.cos(17 * u - band * 2 + phase * 0.7)
      + 0.05 * drift * Math.sin(5 * u + band * 2.8);
    const baseline = width <= 760
      ? 0.48 + band * 0.27
      : 0.61 + band * 0.27
        - 0.4 * Math.exp(-Math.pow((u - 0.84 + 0.14 * band) / 0.145, 2))
        - 0.3 * Math.exp(-Math.pow((u - 1.07 + 0.14 * band) / 0.093, 2));
    return (baseline + wave) * height;
  }

  // Sample the middle of the spectrum to place successive layers of neurons.
  function drawNetwork(dark) {
    const mobile = width <= 760;
    const spacing = mobile ? 36 : 58;
    const rows = mobile ? 5 : 7;
    const gap = mobile ? 26 : 34;
    const signal = dark ? "#8affef" : "#007f82";
    let previous = [];
    ctx.setLineDash([]);
    ctx.lineWidth = 0.85;

    // Keep the graph at least 24 px away from the text on either side.
    const start = mobile ? -spacing / 2 : (copyLeft - 24) % spacing - spacing;
    for (let layer = 0, x = start; x < width + spacing; layer++, x += spacing) {
      if (!mobile && x > copyLeft - 24 && x < copyRight + 24) {
        previous = [];
        continue;
      }
      const nodes = [];
      const center = 0.65 * waveY(x / width, 0.5) + 0.35 * height * 0.55;
      const pulse = (phase * 2 + layer * 0.37) % 1;
      for (let row = 0; row < rows; row++) {
        const y = center + gap * (row - (rows - 1) / 2) + 6 * Math.sin(layer + row * 4 + phase);
        const color = `hsl(${175 + row * 17}, 80%, ${dark ? 74 : 48}%)`;
        nodes.push(y);
        ctx.strokeStyle = color;
        ctx.globalAlpha = dark ? 0.25 : 0.19;
        ctx.beginPath();
        for (let from = row - 1; from <= row + 1; from++) {
          if (previous[from] === undefined) continue;
          ctx.moveTo(x - spacing, previous[from]);
          ctx.lineTo(x, y);
        }
        ctx.stroke();
        const active = (layer + row) % 4 === 0;
        ctx.fillStyle = active ? signal : color;
        ctx.globalAlpha = active ? 0.95 : 0.68;
        ctx.beginPath();
        ctx.arc(x, y, active ? 2.7 : 1.8, 0, Math.PI * 2);
        ctx.fill();
        if (active && previous[row] !== undefined) {
          ctx.globalAlpha = Math.sin(pulse * Math.PI);
          ctx.beginPath();
          ctx.arc(x - spacing * (1 - pulse), previous[row] + (y - previous[row]) * pulse, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      previous = nodes;
    }
    ctx.globalAlpha = 1;
  }

  function draw() {
    const mobile = width <= 760;
    const dark = document.documentElement.dataset.theme === "dark";
    ctx.clearRect(0, 0, width, height);
    ctx.lineDashOffset = -phase * 14;

    for (let i = 0; i < 26; i++) {
      const band = i / 25;
      const hue = 176 + band * 101;
      const ink = alpha => `hsla(${hue}, 78%, ${dark ? 74 : 56}%, ${alpha})`;
      if (mobile) {
        ctx.strokeStyle = ink(0.25);
      } else {
        // Lower the line opacity under the biography, leaving the portrait side vivid.
        const stroke = ctx.createLinearGradient(0, 0, width, 0);
        stroke.addColorStop(0, ink(0.26));
        stroke.addColorStop(copyLeft / width, ink(0.035));
        stroke.addColorStop(copyRight / width, ink(0.035));
        stroke.addColorStop(Math.min(1, (copyRight + 100) / width), ink(0.38));
        stroke.addColorStop(1, ink(0.46));
        ctx.strokeStyle = stroke;
      }
      ctx.lineWidth = i % 8 === 0 ? 1.2 : 0.8;
      ctx.setLineDash(i % 5 === 0 ? [1, 5] : []);
      ctx.beginPath();
      for (let x = 0; x <= width + 5; x += 5) {
        ctx.lineTo(x, waveY(x / width, band));
      }
      ctx.stroke();
    }
    drawNetwork(dark);
  }

  function resize() {
    width = canvas.clientWidth;
    const copy = hero.querySelector(".v2-about__copy").getBoundingClientRect();
    copyLeft = copy.left;
    copyRight = copy.right;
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
  window.addEventListener("resize", resize);
  new MutationObserver(draw).observe(document.documentElement, { attributeFilter: ["data-theme"] });
  resize();
  toggle.hidden = false;
  syncMotion();
})();
