// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', e => { if (e.target.tagName === 'A') nav.classList.remove('open'); });
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Sign-up form validation (front end only)
const form = document.getElementById('signup-form');
if (form) {
  const rules = {
    name:   v => v.trim().length >= 2 || 'Enter your full name.',
    email:  v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
    phone:  v => /^[0-9+\s-]{10,15}$/.test(v.trim()) || 'Enter a valid mobile number.',
    course: v => v !== '' || 'Choose a course.'
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    Object.keys(rules).forEach(name => {
      const field = form.elements[name];
      const result = rules[name](field.value);
      const err = field.parentElement.querySelector('.err');
      field.classList.toggle('invalid', result !== true);
      err.textContent = result === true ? '' : result;
      if (result !== true) ok = false;
    });
    const success = document.getElementById('form-success');
    success.hidden = !ok;
    if (ok) {
      // TODO: send new FormData(form) to your backend here (fetch / PHP / Laravel).
      form.reset();
    }
  });
}
