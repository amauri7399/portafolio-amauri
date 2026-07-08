// Global reactive settings (language + theme) using Svelte 5 runes in a
// .svelte.js module. Persisted to localStorage, with sensible auto-detection.
import { translations } from './i18n.js';

const THEME_KEY = 'pf-theme';
const LANG_KEY = 'pf-lang';

function initialTheme() {
  if (typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

function initialLang() {
  if (typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  }
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('es')) {
    return 'es';
  }
  return 'en';
}

let theme = $state(initialTheme());
let lang = $state(initialLang());

export const app = {
  get theme() {
    return theme;
  },
  get lang() {
    return lang;
  },
  // current translation table — reading this in markup makes it reactive
  get t() {
    return translations[lang];
  },
  setTheme(value) {
    theme = value;
    if (typeof localStorage !== 'undefined') localStorage.setItem(THEME_KEY, value);
  },
  toggleTheme() {
    this.setTheme(theme === 'dark' ? 'light' : 'dark');
  },
  setLang(value) {
    lang = value;
    if (typeof localStorage !== 'undefined') localStorage.setItem(LANG_KEY, value);
  }
};
