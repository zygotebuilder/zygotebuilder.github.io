/* Zygote Builder background music. */
(function () {
  const MUSIC_FILE = 'christmas.mp3';
  const VOLUME = 0.4; // 0 to 1

  if (typeof AU === 'undefined') return; // needs the homepage's music player
  const song = new Audio(MUSIC_FILE);
  song.loop = true;
  song.volume = VOLUME;
  song.preload = 'auto';

  let missing = false;
  const synthStart = AU.start.bind(AU), synthStop = AU.stop.bind(AU), toggle = AU.toggle.bind(AU);
  const play = () => song.play().catch(() => {});

  // Your file replaces the generated ambient music; button sounds still work
  AU.start = () => {
    if (missing) return synthStart();
    AU.clear();
    AU.m.gain.setTargetAtTime(0.1, AU.c.currentTime, 0.3);
    play();
  };
  AU.stop = () => { song.pause(); synthStop(); };
  AU.toggle = on => {
    if (!missing && (on === undefined ? !AU.on : on)) play(); // must run directly on the tap
    return toggle(on);
  };

  // If the file is not found, fall back to the original ambient music
  song.addEventListener('error', () => { missing = true; if (AU.on) synthStart(); });

  // Play as soon as the site opens. If the browser blocks that, start on the first tap or key press
  const button = document.getElementById('au');
  let wantsMusic = true;
  try { wantsMusic = localStorage.getItem('zyg-music') !== 'off'; } catch (e) {}

  button.addEventListener('click', () => {
    wantsMusic = AU.on;
    try { localStorage.setItem('zyg-music', AU.on ? 'on' : 'off'); } catch (e) {}
  });

  function firstTouch(e) {
    removeEventListener('click', firstTouch, true);
    removeEventListener('keydown', firstTouch, true);
    if (wantsMusic && !button.contains(e.target)) AU.toggle(true);
  }
  addEventListener('click', firstTouch, true);
  addEventListener('keydown', firstTouch, true);

  if (wantsMusic) song.play().then(() => {
    button.classList.add('on');
    button.setAttribute('aria-pressed', 'true');
    AU.toggle(true);
  }).catch(() => {}); // blocked: firstTouch will start it
})();
