const inviteUrl = 'https://discord.gg/a4evsczYsG';
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuToggle.querySelector('span').textContent = open ? '×' : '＋';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');
  const symbol = menuToggle?.querySelector('span');
  if (symbol) symbol.textContent = '＋';
}));

document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  const select = document.querySelector('select[name="service"]');
  if (select) select.value = link.dataset.service;
}));

document.querySelectorAll('a[href*="discord.gg"]').forEach(link => {
  link.href = inviteUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

document.querySelector('#year').textContent = new Date().getFullYear();
const form = document.querySelector('#project-form');
form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const email = 'REPLACE_WITH_REAL_CONTACT_EMAIL';
  const subject = `Dream Designs project enquiry — ${data.get('service')}`;
  const body = [
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Discord: ${data.get('discord') || 'Not provided'}`,
    `Service: ${data.get('service')}`,
    '',
    'Project details:',
    data.get('details'),
  ].join('\n');
  const status = document.querySelector('#form-status');
  if (email.startsWith('REPLACE_')) {
    status.textContent = 'The enquiry form is ready, but the studio email address still needs to be configured. Please use the Discord link above for now.';
    window.open(inviteUrl, '_blank', 'noopener,noreferrer');
    return;
  }
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Your email app should open with the enquiry ready to review. Nothing is sent automatically.';
});
