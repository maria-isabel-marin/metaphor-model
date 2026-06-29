const DEFAULT_LANG = 'en';
const STORAGE_KEY = 'site_lang';

function getBrowserLang() {
  const navLang = (navigator.language || navigator.userLanguage || DEFAULT_LANG).toLowerCase();
  return navLang.startsWith('es') ? 'es' : 'en';
}


function getInitialLang() {
  /*
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'en' || saved === 'es') return saved;
  */
  return getBrowserLang();
}


async function loadTranslations(lang) {
  const res = await fetch(`./lang/${lang}.json`);
  if (!res.ok) {
    throw new Error(`Cannot load lang file: ${lang}`);
  }
  return res.json();
}

function applyTranslations(translations) {
  // html lang attribute
  document.documentElement.lang = translations.htmlLang || 'en';

  // title
  if (translations.title) {
    document.title = translations.title;
  }

  // elements with data-i18n
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key && translations[key] !== undefined) {
      el.textContent = translations[key];
    }
  });
}

async function setLanguage(lang) {
  try {
    const translations = await loadTranslations(lang);
    applyTranslations(translations);
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (err) {
    console.error(err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const initialLang = getInitialLang();
  setLanguage(initialLang);

  // language switch buttons
  const btnEn = document.getElementById('btn-en');
  const btnEs = document.getElementById('btn-es');

  if (btnEn) {
    btnEn.addEventListener('click', () => setLanguage('en'));
  }
  if (btnEs) {
    btnEs.addEventListener('click', () => setLanguage('es'));
  }
});