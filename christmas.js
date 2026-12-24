/* Zygote Builder: Merry Christmas and Happy 2027.
   To remove after the season, delete the <script src="christmas.js"> line. */
(function () {
  const css = document.createElement('style');
  css.textContent = `
  .xm-greet{margin-bottom:14px;font-family:"Cinzel Decorative",Georgia,serif;font-size:clamp(.95rem,3.6vw,1.45rem);line-height:1.6;color:#ffd27e;text-shadow:0 0 14px rgba(255,90,90,.55);position:relative;z-index:2}
  body.light .xm-greet{color:#b3172c;text-shadow:0 0 12px rgba(255,255,255,.9)}
  .xm-cap{position:absolute;width:112px;height:84px;left:2px;top:-46px;z-index:4;pointer-events:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))}
  .xm-lights{position:fixed;top:3px;left:0;right:0;z-index:90;display:flex;justify-content:space-around;pointer-events:none;border-top:1px solid rgba(132,237,198,.45)}
  .xm-lights i{width:6px;height:9px;border-radius:50%;background:currentColor;box-shadow:0 0 9px 2px currentColor;color:#ff4d5e;animation:xm-glow 1.8s ease-in-out infinite}
  .xm-lights i:nth-child(3n+2){color:#4be38a;animation-delay:.6s}
  .xm-lights i:nth-child(3n){color:#ffd27e;animation-delay:1.2s}
  @keyframes xm-glow{50%{opacity:.35}}
  .xm-snow{position:fixed;inset:0;z-index:6;overflow:hidden;pointer-events:none}
  .xm-snow i{position:absolute;top:-10px;border-radius:50%;background:#fff;animation:xm-fall linear infinite}
  body.light .xm-snow i{background:#7fb2e6}
  @keyframes xm-fall{to{transform:translate(40px,105vh)}}
  @media(prefers-reduced-motion:reduce){.xm-snow{display:none}.xm-lights i{animation:none}}`;
  document.head.appendChild(css);

  // Greeting above the hero
  const header = document.querySelector('header');
  if (header) header.insertAdjacentHTML('afterbegin', '<p class="xm-greet">Merry Christmas</p>');

  // Red Christmas cap on the logo cell
  const cell = document.querySelector('.cell');
  if (cell) cell.insertAdjacentHTML('beforeend',
    '<svg class="xm-cap" viewBox="0 0 112 84" aria-hidden="true">' +
    '<path d="M18 62C22 30 45 8 70 10C88 12 100 28 102 50C92 38 84 34 77 35C84 45 88 54 90 64Z" fill="#d7263d"/>' +
    '<path d="M28 56C34 34 48 21 66 16" fill="none" stroke="#ff6b7a" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="10" y="58" width="90" height="18" rx="9" fill="#fff"/>' +
    '<circle cx="101" cy="52" r="10" fill="#fff"/></svg>');

  // Fairy lights and snowfall
  const lights = document.createElement('div');
  lights.className = 'xm-lights';
  lights.innerHTML = '<i></i>'.repeat(innerWidth < 700 ? 15 : 32);

  const snow = document.createElement('div');
  snow.className = 'xm-snow';
  for (let n = 0; n < (innerWidth < 700 ? 28 : 55); n++) {
    const f = document.createElement('i');
    const size = 2 + Math.random() * 4, time = 9 + Math.random() * 12;
    f.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;opacity:${.35 + Math.random() * .5};animation-duration:${time}s;animation-delay:-${Math.random() * time}s`;
    snow.appendChild(f);
  }
  document.body.append(lights, snow);
})();

/* Biology mode: snowy day, with bacteria surfing on smooth snow */
(function () {
  const css = document.createElement('style');
  css.textContent = `
  body.light{--bg:#bcd4ea;--bg2:#e6f0f9;--panel:rgba(255,255,255,.78);--text:#14263f;--muted:#465973;--line:rgba(60,100,150,.2);--cyan:#0b6a9e;--cyan2:#1d86b8;--violet:#5a48b8;--mint:#147a62;--shadow:rgba(60,95,135,.22);background:linear-gradient(180deg,#bcd4ea,#e6f0f9 70%,#f7fbff)}
  body.light .xm-snow i{background:#fff;box-shadow:0 0 3px #5f8fc0}
  .xm-hill{display:none;position:fixed;left:0;bottom:0;width:100%;height:170px;z-index:2;pointer-events:none}
  body.light .xm-hill{display:block}`;
  document.head.appendChild(css);

  const NS = 'http://www.w3.org/2000/svg';
  const hill = document.createElementNS(NS, 'svg');
  hill.setAttribute('class', 'xm-hill');
  hill.setAttribute('aria-hidden', 'true');

  // one rod-shaped bacterium on a red board
  const surfer = color =>
    '<g><path d="M-24 -3Q0 3 26 -6" fill="none" stroke="#d7263d" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M-15 -15q-8 -7 -13 0t-12 -1" fill="none" stroke="#2f6f62" stroke-width="1.5"/>' +
    `<rect x="-16" y="-24" width="34" height="18" rx="9" fill="${color}" stroke="#24584e" stroke-width="1.5"/>` +
    '<circle cx="5" cy="-17" r="2" fill="#14263f"/><circle cx="12" cy="-17" r="2" fill="#14263f"/>' +
    '<path d="M5 -12q4 3 8 0" fill="none" stroke="#14263f" stroke-width="1.3"/></g>';

  hill.innerHTML = '<path fill="#dceafa"/><path fill="#fff" stroke="#a9c8e6" stroke-width="2"/>' +
    ['#84edc6', '#c3b5ff', '#ffb3c7'].map(surfer).join('');
  document.body.appendChild(hill);

  const [back, front] = hill.querySelectorAll('path:not(g path)');
  const riders = hill.querySelectorAll(':scope > g');
  const y = x => 100 + Math.sin(x / 150) * 26 + Math.sin(x / 67) * 7;

  function draw() {
    const w = innerWidth;
    let a = 'M0 170', b = 'M0 170';
    for (let x = 0; x <= w + 12; x += 12) {
      a += `L${x} ${y(x + 260) - 30}`;
      b += `L${x} ${y(x)}`;
    }
    back.setAttribute('d', a + `L${w + 12} 170Z`);
    front.setAttribute('d', b + `L${w + 12} 170Z`);
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ride(t) {
    const span = innerWidth + 120;
    riders.forEach((r, i) => {
      const x = ((still ? 0 : t * (.05 + i * .012)) + i * span / 3 + 60) % span - 60;
      const tilt = Math.atan((y(x + 4) - y(x - 4)) / 8) * 57.3;
      r.setAttribute('transform', `translate(${x} ${y(x)}) rotate(${tilt})`);
    });
    if (!still) requestAnimationFrame(ride);
  }

  addEventListener('resize', draw);
  draw();
  requestAnimationFrame(ride);
})();
