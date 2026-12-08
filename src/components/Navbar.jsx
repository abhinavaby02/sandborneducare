import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import brandLogo from '../sandborn-logo.png';

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const links = [
    ['#services', t.nav.services],
    ['#courses', t.nav.courses],
    ['#regions', t.nav.regions],
    ['#contact', t.nav.contact],
  ];
  const goToForm = () => {
    setMenuOpen(false);
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-paper">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[76px] sm:px-5 lg:px-8">
        <a href="#home" className="flex min-w-0 items-center" aria-label="Sandborn Educare home">
          <img src={brandLogo} alt="Sandborn Educare" className="h-14 w-auto sm:h-16" />
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map(([href, label]) => <a key={href} href={href} className="text-sm font-medium text-slate-600 transition-colors hover:text-navy">{label}</a>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex items-center gap-2 text-sm font-medium">
            {['en', 'ml'].map((lang) => (
              <button key={lang} onClick={() => setLanguage(lang)} className={`relative min-h-11 px-2 transition-colors ${language === lang ? 'text-navy' : 'text-slate-500 hover:text-navy'}`} aria-pressed={language === lang}>
                {language === lang && <motion.span layoutId="language-active-desktop" className="absolute inset-x-2 bottom-0 h-0.5 bg-gold" transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }} />}
                {lang === 'en' ? 'EN' : 'മലയാളം'}
              </button>
            ))}
          </div>
          <button onClick={goToForm} className="min-h-11 bg-gold px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-[#E2B95F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">{t.nav.book}</button>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <div className="flex items-center gap-1 text-xs font-medium">
            {['en', 'ml'].map((lang) => <button key={lang} onClick={() => setLanguage(lang)} aria-pressed={language === lang} className={`relative min-h-11 px-2 ${language === lang ? 'text-navy' : 'text-slate-500'}`}>
              {language === lang && <motion.span layoutId="language-active-mobile" className="absolute inset-x-2 bottom-0 h-0.5 bg-gold" transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }} />}
              {lang === 'en' ? 'EN' : 'മലയാളം'}
            </button>)}
          </div>
          <button onClick={() => setMenuOpen((open) => !open)} className="grid h-11 w-11 place-items-center text-navy transition-colors hover:text-gold" aria-label={menuOpen ? t.nav.closeMenu : t.nav.menu} aria-expanded={menuOpen}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav className="border-t border-slate-200 bg-paper px-5 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col py-3">
            {links.map(([href, label]) => <a key={href} onClick={() => setMenuOpen(false)} href={href} className="border-b border-slate-100 py-3 text-sm font-medium text-slate-700">{label}</a>)}
            <button onClick={goToForm} className="mt-3 min-h-11 bg-gold px-4 py-3 text-sm font-semibold text-navy">{t.nav.book}</button>
          </div>
        </nav>}
    </header>
  );
}
