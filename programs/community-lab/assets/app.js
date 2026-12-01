(() => {
  const config = window.ZYBOT_COMMUNITY_CONFIG || {};
  const form = document.getElementById('idea-form');
  const idea = document.getElementById('idea');
  const counter = document.getElementById('counter');
  const submit = document.getElementById('submit');
  const message = document.getElementById('message');
  const trap = document.getElementById('website');
  let turnstileToken = '';
  let widgetReady = false;
  const setMessage = (text, error = false) => { message.textContent = text; message.classList.toggle('error', error); };
  const refresh = () => { counter.textContent = `${idea.value.length} / 1800`; submit.disabled = !(idea.value.trim().length >= 12 && idea.value.trim().length <= 1800 && widgetReady && turnstileToken); };
  idea.addEventListener('input', refresh);
  function initialise() {
    if (!config.apiBase || config.apiBase.includes('REPLACE-WITH') || !config.turnstileSiteKey || config.turnstileSiteKey.includes('REPLACE_WITH')) {
      setMessage('The Community Lab is not connected yet. Please try again later.', true);
      document.getElementById('security-note').textContent = 'The submission service has not been configured.';
      return;
    }
    let waitAttempts = 0;
    const wait = () => {
      if (!window.turnstile) {
        if (++waitAttempts > 40) return setMessage('The security check did not load. Please refresh and try again.', true);
        return setTimeout(wait, 150);
      }
      window.turnstile.render('#turnstile', {
        sitekey: config.turnstileSiteKey,
        callback: token => { turnstileToken = token; widgetReady = true; refresh(); },
        'expired-callback': () => { turnstileToken = ''; widgetReady = false; refresh(); },
        'error-callback': () => { turnstileToken = ''; widgetReady = false; refresh(); setMessage('The quiet security check could not load. Please refresh and try again.', true); }
      });
    };
    wait();
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const text = idea.value.trim();
    if (text.length < 12 || text.length > 1800 || !turnstileToken) return;
    submit.disabled = true; submit.textContent = 'Sending…'; setMessage('');
    try {
      const res = await fetch(`${config.apiBase}/api/ideas`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ idea: text, turnstileToken, website: trap.value }) });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result.error === 'daily_limit' ? 'That is enough ideas for today from this connection. Thank you.' : 'We could not send that just now. Please try again later.');
      form.reset(); turnstileToken = ''; if (window.turnstile) window.turnstile.reset();
      setMessage('Your idea has reached the lab. Thank you for adding to the curiosity.');
    } catch (error) { setMessage(error.message || 'Something went wrong. Please try again.', true); if (window.turnstile) window.turnstile.reset(); turnstileToken = ''; }
    finally { submit.innerHTML = 'Send your idea <span>↗</span>'; refresh(); }
  });
  initialise();
})();
