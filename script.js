(() => {
  const root = document.documentElement;
  const button = document.querySelector('.lang-toggle');

  function setLanguage(lang) {
    const english = lang === 'en';
    root.classList.toggle('lang-en', english);
    root.lang = english ? 'en' : 'zh-CN';
    if (button) {
      button.textContent = english ? '中文' : 'EN';
      button.setAttribute('aria-label', english ? '切换到中文' : 'Switch to English');
    }
    try { localStorage.setItem('siteLang', english ? 'en' : 'zh'); } catch {}
  }

  let stored = null;
  try { stored = localStorage.getItem('siteLang'); } catch {}
  setLanguage(stored || (navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'));
  button?.addEventListener('click', () => setLanguage(root.classList.contains('lang-en') ? 'zh' : 'en'));

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('.reveal').forEach(item => item.classList.add('visible'));
})();
