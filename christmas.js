/* Zygote Builder: Happy New Year 2027.*/
(function () {
  const css = document.createElement('style');
  css.textContent = `
  .ny-greet{margin-bottom:14px;font-family:"Cinzel Decorative",Georgia,serif;font-size:clamp(1rem,4vw,1.6rem);line-height:1.5;color:#ffd27e;text-shadow:0 0 16px rgba(255,170,60,.6);position:relative;z-index:2}
  body.light .ny-greet{color:#8a2d8f;text-shadow:0 0 12px #fff}
  body.light{--bg:#fff1dc;--bg2:#f3eaff;--panel:rgba(255,255,255,.76);--text:#2a1c3d;--muted:#645673;--cyan:#0b6f8f;--violet:#7446b8;background:linear-gradient(180deg,#fff1dc,#ffe6ee 45%,#f3eaff)}
  .ny-hat{position:absolute;width:80px;height:96px;left:8px;top:-62px;rotate:-18deg;z-index:4;pointer-events:none}
  .ny-sky{position:fixed;inset:0;width:100%;height:100%;z-index:6;pointer-events:none}`;
  document.head.appendChild(css);

  const header = document.querySelector('header');
  if (header) header.insertAdjacentHTML('afterbegin', '<p class="ny-greet">Happy New Year<br>2027</p>');

  const cell = document.querySelector('.cell');
  if (cell) cell.insertAdjacentHTML('beforeend',
    '<svg class="ny-hat" viewBox="0 0 80 96" aria-hidden="true">' +
    '<path d="M40 10L72 86Q40 98 8 86Z" fill="#7b4dff"/>' +
    '<path d="M31 32L53 41M22 53L63 68M14 73L43 87" stroke="#ffd27e" stroke-width="7"/>' +
    '<circle cx="40" cy="10" r="9" fill="#ff5d8f"/></svg>');

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const sky = document.createElement('canvas');
  sky.className = 'ny-sky';
  sky.setAttribute('aria-hidden', 'true');
  document.body.appendChild(sky);
  const c = sky.getContext('2d');
  const COLORS = ['#ff5d8f', '#ffc23d', '#38c9a7', '#5bb8ff', '#9f7bff'];
  const R = Math.random, pick = () => COLORS[R() * COLORS.length | 0];
  let W, H, sparks = [], nextBurst = 0;

  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    sky.width = W * d; sky.height = H * d;
    c.setTransform(d, 0, 0, d, 0, 0);
  }
  addEventListener('resize', size);
  size();

  const confetti = Array.from({ length: 45 }, () => ({ x: R() * W, y: R() * H, v: .5 + R(), color: pick(), a: R() * 6 }));
  const balloons = Array.from({ length: 4 }, (_, i) => ({ x: (i + .5) / 4, y: R() * H, v: .35 + R() * .4, color: COLORS[i] }));

  // Astronomy: fireworks
  function fireworks(t) {
    if (t > nextBurst) {
      const x = W * (.1 + R() * .8), y = H * (.08 + R() * .4), color = pick();
      for (let i = 0; i < 46; i++) {
        const a = i / 46 * 6.283, s = 1 + R() * 2.4;
        sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, color });
      }
      nextBurst = t + 900 + R() * 1300;
    }
    sparks = sparks.filter(p => p.life > 0);
    for (const p of sparks) {
      p.x += p.vx; p.y += p.vy; p.vy += .025; p.vx *= .985; p.life -= .014;
      c.globalAlpha = Math.max(0, p.life);
      c.fillStyle = p.color;
      c.beginPath(); c.arc(p.x, p.y, 2, 0, 6.283); c.fill();
    }
  }

  // Biology: confetti, plus bacteria riding balloons
  function party(t) {
    for (const p of confetti) {
      p.y = p.y > H ? -10 : p.y + p.v;
      c.save();
      c.translate(p.x + Math.sin(t * .002 + p.a) * 12, p.y);
      c.rotate(t * .003 + p.a);
      c.fillStyle = p.color;
      c.fillRect(-4, -2, 8, 4);
      c.restore();
    }
    for (const b of balloons) {
      b.y = b.y < -90 ? H + 40 : b.y - b.v;
      const x = b.x * W + Math.sin(t * .001 + b.v * 9) * 18, y = b.y;
      c.globalAlpha = .85;
      c.fillStyle = b.color;
      c.beginPath(); c.ellipse(x, y, 17, 22, 0, 0, 6.283); c.fill();
      c.strokeStyle = '#24584e'; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(x, y + 22); c.lineTo(x, y + 52); c.stroke();
      c.fillStyle = '#84edc6';
      c.beginPath(); c.roundRect(x - 16, y + 50, 32, 17, 9); c.fill(); c.stroke();
      c.fillStyle = '#14263f';
      c.fillRect(x - 6, y + 55, 3, 3); c.fillRect(x + 4, y + 55, 3, 3);
      c.globalAlpha = 1;
    }
  }

  function frame(t) {
    c.clearRect(0, 0, W, H);
    c.globalAlpha = 1;
    if (document.body.classList.contains('light')) party(t); else fireworks(t);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
