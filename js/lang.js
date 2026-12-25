// Interface language: 'fa' (default) or 'en'. The choice is stored on the device; switching reloads the page.
export const LANG = (() => { try { return localStorage.getItem('lang') === 'en' ? 'en' : 'fa'; } catch (e) { return 'fa'; } })();
export const EN = LANG === 'en';
export const tr = (fa, en) => (EN ? en : fa);
export const num = (n) => (EN ? String(n) : String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]));
export const PCT = EN ? '%' : '٪';
export function setLang(l) { try { localStorage.setItem('lang', l); return localStorage.getItem('lang') === l; } catch (e) { return false; } }
