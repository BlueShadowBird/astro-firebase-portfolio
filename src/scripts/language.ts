const key = 'portfolio-language';
const supported = (value: string | null): value is 'en' | 'id' => value === 'en' || value === 'id';
const select = document.querySelector<HTMLSelectElement>('[data-language-switch]');
const pathLang = location.pathname.startsWith('/id/') ? 'id' : 'en';
const saved = localStorage.getItem(key);
if (!saved) {
  const browser = navigator.languages?.[0] ?? navigator.language ?? '';
  const preferred = browser.toLowerCase().startsWith('id') ? 'id' : 'en';
  if (preferred !== pathLang && location.pathname === '/') location.replace(`/${preferred}/`);
}
if (select) {
  select.addEventListener('change', () => {
    const next = select.value;
    if (!supported(next)) return;
    localStorage.setItem(key, next);
    const target = location.pathname.replace(/^\/(en|id)(?=\/|$)/, `/${next}`);
    location.assign(target || `/${next}/`);
  });
}
