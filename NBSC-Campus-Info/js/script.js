/* ==========================================================
   NBSC Campus Information System - JavaScript
   Features:
   1. Responsive navigation toggle (all pages)
   2. Contact form validation (contact.html)
   3. Gallery lightbox (gallery.html)
   4. News category filter (news.html)
   ========================================================== */

// ---------- 1. Responsive navigation toggle ----------
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('site-nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });
}

// ---------- 2. Contact form validation ----------
const form = document.getElementById('contact-form');

if (form) {
  const status = document.getElementById('form-status');

  // Each rule returns an error message, or '' when the value is valid.
  const rules = {
    name: value => (value.trim().length < 2 ? 'Please enter your full name.' : ''),
    email: value => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Please enter a valid email address.'),
    message: value => (value.trim().length < 10 ? 'Your message should be at least 10 characters.' : '')
  };

  // Show or clear the error message for one field.
  function checkField(field) {
    const message = rules[field.name](field.value);
    document.getElementById(field.id + '-error').textContent = message ? '\u26A0 ' + message : '';
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    return message === '';
  }

  const fields = Array.from(form.querySelectorAll('input, textarea'));

  // Validate a field again as soon as the user leaves it.
  fields.forEach(field => field.addEventListener('blur', () => checkField(field)));

  form.addEventListener('submit', event => {
    event.preventDefault();               // front-end only: nothing is sent anywhere
    status.textContent = '';
    const results = fields.map(checkField);
    const firstInvalid = fields[results.indexOf(false)];

    if (firstInvalid) {
      firstInvalid.focus();               // move keyboard focus to the first problem
      return;
    }
    status.textContent = 'Thank you! Your message is valid. (Demo only, nothing was sent.)';
    form.reset();
  });
}

// ---------- 3. Gallery lightbox ----------
const lightbox = document.getElementById('lightbox');

if (lightbox) {
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  document.querySelectorAll('.gallery-btn').forEach(button => {
    button.addEventListener('click', () => {
      lightboxImg.src = button.dataset.full;
      lightboxImg.alt = button.querySelector('img').alt;
      lightboxCaption.textContent = button.dataset.caption;
      lightbox.showModal();               // <dialog> handles focus trap and the Esc key
    });
  });

  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());

  // Clicking the dark backdrop also closes the viewer.
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
}

// ---------- 4. News category filter ----------
const filterButtons = document.querySelectorAll('[data-filter]');

if (filterButtons.length) {
  const newsCards = document.querySelectorAll('.news-card');
  const emptyMessage = document.getElementById('news-empty');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      let visible = 0;

      newsCards.forEach(card => {
        const show = category === 'all' || card.dataset.cat === category;
        card.hidden = !show;
        if (show) visible++;
      });

      // Update the look and the accessibility state of the buttons.
      filterButtons.forEach(b => {
        const active = b === button;
        b.setAttribute('aria-pressed', String(active));
        b.classList.toggle('btn-primary', active);
        b.classList.toggle('btn-secondary', !active);
      });

      emptyMessage.hidden = visible > 0;
    });
  });
}
