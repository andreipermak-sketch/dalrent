document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item => { const active = item === button; item.classList.toggle('is-active', active); item.setAttribute('aria-pressed', String(active)); });
  document.querySelectorAll('[data-group]').forEach(section => { section.hidden = filter !== 'all' && section.dataset.group !== filter; });
  document.querySelector('.acc-extension').hidden = filter !== 'all';
}));
