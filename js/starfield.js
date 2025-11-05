(() => {
  const canvas = document.getElementById('skiesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let stars = [];
  const affirmations = [
    "You shine even on heavy days.",
    "The sky feels bigger with you in it.",
    "You deserve soft evenings and warm cups.",
    "Your calm makes nights gentler.",
    "Tiny joys add up — keep collecting them."
  ];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    const count = Math.floor((canvas.width * canvas.height) / 15000);
    stars = new Array(count).fill(0).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      tw: Math.random() * 0.8 + 0.2
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      const alpha = 0.6 + Math.sin(Date.now() * 0.001 * s.tw) * 0.4;
      ctx.beginPath();
      const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
      grad.addColorStop(0, `rgba(111,163,255,${alpha})`);
      grad.addColorStop(1, `rgba(179,157,219,0)`);
      ctx.fillStyle = grad;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  function click(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    // find nearest star
    let nearest = null, dmin = Infinity;
    for (const s of stars) {
      const d = Math.hypot(s.x - x, s.y - y);
      if (d < dmin) { dmin = d; nearest = s; }
    }
    if (nearest && dmin < 80) {
      // glow burst
      gsap.to(nearest, { r: nearest.r + 4, duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut" });
      // show affirmation toast
      showToast(affirmations[Math.floor(Math.random() * affirmations.length)]);
    }
  }

  function showToast(text) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  window.addEventListener('resize', resize, { passive: true });
  canvas.addEventListener('click', click);
  resize();
  draw();
})();
