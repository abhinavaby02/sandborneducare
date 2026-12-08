import { useLanguage } from '../context/LanguageContext';
import SectionHeading from './SectionHeading';

export default function ServicesSection() {
  const { t } = useLanguage();
  return (
    <section id="services" className="bg-white py-12 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <div className="mb-7 md:mb-10">
          <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} description={t.services.description} />
        </div>
        <div className="grid gap-x-8 md:grid-cols-2">
          {t.services.items.map(([title, detail], index) => {
            return (
              <article key={title} className="grid grid-cols-[2rem_1fr] gap-3 border-t border-slate-200 py-4 sm:gap-4 sm:py-5">
                <span className="pt-0.5 text-xs font-semibold tabular-nums text-[#8B641F]">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-sm font-semibold leading-5 text-navy sm:text-base">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{detail}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
