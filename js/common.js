// Shared across every page: theme toggle, mobile nav, toast helper.

(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('algolab-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.textContent = initial === 'dark' ? '☀️' : '🌙';
      btn.addEventListener('click', () => {
        const now = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', now);
        localStorage.setItem('algolab-theme', now);
        btn.textContent = now === 'dark' ? '☀️' : '🌙';
      });
    }

    // highlight active nav link
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navlinks a').forEach(a => {
      if (a.getAttribute('href') === path) a.classList.add('active');
    });
  });

  window.showToast = function (msg) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  };
})();
