// Nieve decorativa animada con Canvas.
(() => {
  const canvas = document.getElementById('snow');
  const ctx = canvas.getContext('2d');
  let w, h, flakes = [];
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({length: w < 700 ? 35 : 65}, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2 + .5, speed: Math.random() * .55 + .18,
      drift: (Math.random() - .5) * .25, alpha: Math.random() * .45 + .2
    }));
  }
  function animate() {
    ctx.clearRect(0, 0, w, h);
    flakes.forEach(f => {
      f.y += f.speed; f.x += f.drift;
      if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
      if (f.x < -4) f.x = w + 4;
      if (f.x > w + 4) f.x = -4;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,239,213,${f.alpha})`; ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  window.addEventListener('resize', resize, {passive: true});
  resize(); animate();
})();