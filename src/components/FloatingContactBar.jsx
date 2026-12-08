import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingContactBar() {
  const { t } = useLanguage();
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const handleFocusIn = (event) => {
      if (event.target.matches('input, select, textarea')) setKeyboardOpen(true);
    };
    const handleFocusOut = () => {
      window.setTimeout(() => {
        setKeyboardOpen(Boolean(document.activeElement?.matches('input, select, textarea')));
      }, 0);
    };
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  if (keyboardOpen) return null;

  return (
    <div className="floating-contact-bar fixed inset-x-0 bottom-0 z-40 flex border-t border-slate-200 bg-paper sm:hidden">
      <a href="tel:+919567560192" className="flex min-h-14 flex-1 items-center justify-center gap-2 text-sm font-semibold text-navy">
        <Phone size={17} />{t.float.call}
      </a>
      <a href="https://wa.me/919567560192" target="_blank" rel="noreferrer" className="flex min-h-14 flex-1 items-center justify-center gap-2 border-l border-slate-200 text-sm font-semibold text-navy">
        <MessageCircle size={17} />{t.float.whatsapp}
      </a>
    </div>
  );
}
