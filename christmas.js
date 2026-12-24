/* Zygote Builder: Merry Christmas and Happy 2027.
   Welcome if you've come to see the 'behind-the-scenes'. */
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
  if (header) header.insertAdjacentHTML('afterbegin', '<p class="xm-greet">Merry Christmas<br>and Happy 2027</p>');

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
