import Vue from 'vue';
import VueI18n from 'vue-i18n';
import en from '../lang/en';

Vue.use(VueI18n);

// Only the fallback locale ships in the entry bundle; every other locale is
// its own lazy chunk, fetched when a user actually uses that language.
const lazyLocales = require.context('../lang', false, /\.js$/, 'lazy');
const loadedLocales = ['en'];

let locale = localStorage.getItem('lang');

if (!locale) {
  locale = navigator.language.replace('-', '_').toLocaleLowerCase();
}

const i18n = new VueI18n({
  fallbackLocale: 'en',
  locale,
  messages: { en },
  silentFallbackWarn: true,
});

export function loadLocale(lang) {
  if (loadedLocales.indexOf(lang) !== -1 || lazyLocales.keys().indexOf(`./${lang}.js`) === -1) {
    return Promise.resolve();
  }
  return lazyLocales(`./${lang}.js`).then((m) => {
    i18n.setLocaleMessage(lang, m.default);
    loadedLocales.push(lang);
  });
}

loadLocale(locale);

export default i18n;
