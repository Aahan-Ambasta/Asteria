(() => {
  const container = document.getElementById('textHeart');
  if (!container) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const text = "Mwahhh<3";
  const points = [];

  const w = container.clientWidth, h = container.clientHeight;
  const cx = w / 2, cy = h / 2;
  const scale = Math.min(w, h) / 18;

  for (let t = 0; t < Math.PI * 2; t += 0.18) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
    points.push({ x: cx + x * scale, y: cy + y * scale });
  }

  points.forEach((p, i) => {
    const span = document.createElement("span");
    span.className = "love-word";
    span.style.left = p.x + "px";
    span.style.top = p.y + "px";
    span.style.animationDelay = (i * 0.08) + "s";
    span.textContent = text;
    container.appendChild(span);
  });

  if (prefersReduced) {
    document.querySelectorAll('.love-word').forEach(el => { el.style.animation = 'none'; });
  }
})();
