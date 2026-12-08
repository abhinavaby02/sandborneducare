import { Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import brandLogo from '../sandborn-logo.png';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-slate-200 bg-[#f1f0eb] text-navy">
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-7 px-4 py-9 sm:px-5 sm:py-12 md:grid-cols-4 lg:px-8">
        <div>
          <a href="#home" className="inline-flex items-center" aria-label="Sandborn Educare home">
            <img src={brandLogo} alt="Sandborn Educare" className="h-16 w-auto" />
          </a>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-600">{t.footer.tagline}</p>
          <p className="mt-3 text-sm text-slate-600">{t.footer.contactPerson}</p>
          <a
            href="https://www.instagram.com/sandborneducare?bqrl=MTliajVjNmJzNTRtaw%3D%3D&utm_source=qr"
            target="_blank"
            rel="noreferrer"
            aria-label={t.footer.instagram}
            className="mt-4 inline-flex h-11 w-11 items-center justify-center border border-slate-300 text-slate-600 transition-colors hover:border-gold hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Instagram size={19} aria-hidden="true" />
          </a>
        </div>
        <div>
          <h3 className="text-sm font-semibold">{t.footer.addressTitle}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">EDATHIL Building, 1st Floor,<br />Kanakkari Jn., Kottayam – 686632, Kerala</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">{t.footer.contactTitle}</h3>
          <a href="tel:+919567560192" className="mt-3 block min-h-11 py-2 text-sm text-slate-600 hover:text-navy">+91 95675 60192</a>
          <a href="tel:+919846560192" className="block min-h-11 py-2 text-sm text-slate-600 hover:text-navy">+91 98465 60192</a>
          <a href="mailto:sandborneducare@gmail.com" className="block break-all py-2 text-sm text-slate-600 hover:text-navy">sandborneducare@gmail.com</a>
        </div>
        <div>
          <h3 className="text-sm font-semibold">{t.footer.branchesTitle}</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">{t.regions.branchList.map((branch) => <li key={branch}>{branch}</li>)}</ul>
          <a href="#contact" className="mt-4 inline-flex min-h-11 items-center border-b border-navy text-sm font-semibold hover:border-gold">{t.nav.book}</a>
        </div>
      </div>
      <div className="border-t border-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs leading-5 text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-5 lg:px-8">
          <p>{t.footer.copyright.replace('{year}', new Date().getFullYear())}</p>
          <p className="max-w-2xl">{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
