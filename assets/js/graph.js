// Slow-moving network of nodes drawn behind the page.
// Faint on purpose; respects prefers-reduced-motion and pauses in background tabs.
(function () {
  const canvas = document.getElementById("bg-graph");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  // Colors come from CSS (--graph-nodes, --graph-line) so they can stay very light
  // and switch with the light/dark theme.
  let palette = ["#d6e2ee"];
  const weights = [5, 3, 3, 3, 2, 1];
  const LINK = 150;

  let w = 0, h = 0, dpr = 1, nodes = [], raf = 0, lineRGB = "120,140,160";

  function pick() {
    let r = Math.random() * weights.slice(0, palette.length).reduce((a, b) => a + b, 0);
    for (let i = 0; i < palette.length; i++) { if ((r -= (weights[i] || 1)) < 0) return palette[i]; }
    return palette[0];
  }

  function readTheme() {
    const css = getComputedStyle(document.documentElement);
    const line = css.getPropertyValue("--graph-line").trim();
    const cols = css.getPropertyValue("--graph-nodes").trim();
    if (line) lineRGB = line;
    if (cols) palette = cols.split(/\s*,\s*/);
    nodes.forEach((n, i) => (n.c = palette[i % palette.length]));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.max(22, Math.min(70, Math.round((w * h) / 24000)));
    while (nodes.length < target) nodes.push(make());
    nodes.length = target;
  }

  function make() {
    const big = Math.random() < 0.12;
    const speed = 0.08 + Math.random() * 0.18;
    const a = Math.random() * Math.PI * 2;
    return {
      x: Math.random() * w, y: Math.random() * h,
      vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
      r: big ? 6 + Math.random() * 6 : 1.5 + Math.random() * 2.5,
      ring: big && Math.random() < 0.5,
      c: pick()
    };
  }

  function step() {
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < -20) n.x = w + 20; else if (n.x > w + 20) n.x = -20;
      if (n.y < -20) n.y = h + 20; else if (n.y > h + 20) n.y = -20;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < LINK * LINK) {
          const alpha = (1 - Math.sqrt(d2) / LINK) * 0.9;
          ctx.strokeStyle = "rgba(" + lineRGB + "," + alpha.toFixed(3) + ")";
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    for (const n of nodes) {
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      if (n.ring) { ctx.strokeStyle = n.c; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1; }
      else { ctx.fillStyle = n.c; ctx.fill(); }
    }
  }

  function loop() { step(); draw(); raf = requestAnimationFrame(loop); }
  function start() { cancelAnimationFrame(raf); if (reduceMotion.matches) draw(); else loop(); }
  function stop() { cancelAnimationFrame(raf); }

  readTheme(); resize(); start();
  window.addEventListener("resize", () => { resize(); if (reduceMotion.matches) draw(); });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  reduceMotion.addEventListener?.("change", start);
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => { readTheme(); draw(); });
  document.addEventListener("themechange", () => { readTheme(); draw(); });
})();
