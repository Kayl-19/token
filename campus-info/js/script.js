const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;

// Dark mode, remembered between pages
const store = {
  get: () => { try { return localStorage.getItem('theme'); } catch { return null; } },
  set: v => { try { localStorage.setItem('theme', v); } catch {} }
};
root.classList.toggle('dark', store.get() === 'dark');
$('#theme').onclick = () => store.set(root.classList.toggle('dark') ? 'dark' : 'light');

// Mobile menu
$('#menu').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('nav').classList.toggle('open'));

// Reveal cards on scroll
if ('IntersectionObserver' in window) {
  root.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('show')));
  $$('.reveal').forEach(el => io.observe(el));
}

// Animated counters
$$('[data-count]').forEach(el => {
  const end = +el.dataset.count, t0 = performance.now();
  const tick = t => {
    const p = Math.min(Math.max((t - t0) / 1400, 0), 1);
    el.textContent = Math.round(end * p).toLocaleString();
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});

// Program filter
$$('[data-filter]').forEach(b => b.onclick = () => {
  $$('[data-filter]').forEach(x => x.classList.toggle('on', x === b));
  $$('[data-cat]').forEach(c => c.hidden = b.dataset.filter !== 'all' && c.dataset.cat !== b.dataset.filter);
});

// Event search
$('#search')?.addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  let found = 0;
  $$('.grid .card').forEach(c => { c.hidden = !c.textContent.toLowerCase().includes(q); found += !c.hidden; });
  $('#empty').hidden = found > 0;
});

// Contact form validation (front-end only)
$('form')?.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  $$('form label').forEach(l => {
    const f = l.querySelector('input, textarea');
    let msg = f.value.trim() ? '' : 'This field is required.';
    if (!msg && f.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)) msg = 'Enter a valid email.';
    l.querySelector('small').textContent = msg;
    if (msg) valid = false;
  });
  $('#ok').textContent = valid ? 'Looks good! (Demo only, nothing was sent.)' : '';
  if (valid) e.target.reset();
});
