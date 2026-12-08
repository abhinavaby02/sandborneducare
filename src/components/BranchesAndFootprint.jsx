import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionHeading from './SectionHeading';

export default function BranchesAndFootprint() {
  const { t } = useLanguage();
  const mapQuery = 'EDATHIL Building, 1st Floor, Kanakkari Jn., Kottayam 686632, Kerala';
  const mapLink = `https://maps.google.com/?q=${encodeURIComponent(mapQuery)}`;
  const mapEmbed = 'https://maps.google.com/maps?ll=9.705879%2C76.547045&z=14&output=embed';

  return (
    <section id="regions" className="bg-white py-12 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <SectionHeading eyebrow={t.regions.eyebrow} title={t.regions.title} description={t.regions.description} />
        <div className="mt-7 grid gap-7 sm:mt-11 sm:gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div className="relative min-w-0 overflow-hidden border border-slate-200 bg-slate-50">
            <iframe
              title={t.regions.mapTitle}
              src={mapEmbed}
              className="block h-[260px] w-full border-0 sm:h-[340px] lg:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#0F2557]/[0.05]" aria-hidden="true" />
            <a
              href={mapLink}
              target="_blank"
              rel="noreferrer"
              className="absolute left-1/2 top-1/2 inline-flex min-h-12 -translate-x-1/2 -translate-y-1/2 items-center gap-2 border border-gold bg-navy px-5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#163172] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ExternalLink size={15} aria-hidden="true" />
              {t.regions.openMap}
            </a>
          </div>
          <div className="flex min-w-0 flex-col gap-7 sm:gap-9">
            <div className="border-t border-slate-300 pt-4 sm:pt-6">
              <p className="text-sm font-medium text-slate-600">{t.regions.hq}</p>
              <h3 className="mt-2 text-xl font-semibold leading-snug text-navy sm:text-2xl">Kanakkari Jn., Kottayam</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{t.regions.address}</p>
            </div>
            <div className="border-t border-slate-300 pt-4 sm:pt-6">
              <h3 className="text-base font-semibold text-navy">{t.regions.branches}</h3>
              <ul className="mt-2 grid grid-cols-2 gap-x-5">
                {t.regions.branchList.map((branch) => <li key={branch} className="border-b border-slate-200 py-2 text-sm text-slate-700">{branch}</li>)}
              </ul>
              <div className="mt-5">
                <p className="text-sm font-semibold text-navy">{t.regions.coverage}</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{t.regions.states.join(', ')}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">{t.regions.coverageSub}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
