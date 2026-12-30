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

// Keep every community and project link pointed at the official Discord invite.
document.querySelectorAll('a[href*="discord.gg"]').forEach(link => {
  link.href = inviteUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

document.querySelector('#year').textContent = new Date().getFullYear();
