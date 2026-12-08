import { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import SectionHeading from './SectionHeading';

const categories = [
  { key: 'nursing', values: [0, 1] },
  { key: 'health', values: [2, 3, 4, 5] },
  { key: 'other', values: [6, 7] },
];
export default function CoursesSection({ onSelectCourse }) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('nursing');
  const entries = useMemo(
    () => filter === null
      ? t.courses.items.map((_, index) => index)
      : categories.find((category) => category.key === filter).values,
    [filter, t.courses.items],
  );
  return (
    <section id="courses" className="bg-paper py-12 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <SectionHeading eyebrow={t.courses.eyebrow} title={t.courses.title} description={t.courses.description} />
        <div className="mt-5 flex min-w-0 flex-nowrap gap-5 overflow-x-auto border-b border-slate-200 sm:mt-7 sm:flex-wrap sm:gap-7" role="tablist" aria-label={t.courses.title}>
          {categories.map(({ key }) => <button key={key} role="tab" aria-selected={filter === key} onClick={() => setFilter(key)} className={`min-h-11 shrink-0 border-b-2 px-0.5 text-sm transition-colors ${filter === key ? 'border-navy font-semibold text-navy' : 'border-transparent text-slate-600 hover:text-navy'}`}>
            {t.courses[key]}
          </button>)}
        </div>
        <div className="mt-4 grid gap-x-8 md:mt-6 md:grid-cols-2">
            {entries.map((index) => {
              const [name, detail, guidance] = t.courses.items[index];
              return <article key={name} className="border-t border-slate-300 py-4 sm:py-5">
                <h3 className="text-base font-semibold leading-6 text-navy">{name}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{detail}</p>
                <p className="mt-1 text-sm leading-6 text-slate-500">{guidance}</p>
                <button onClick={() => onSelectCourse(index)} className="mt-2 inline-flex min-h-11 items-center border-b border-navy text-sm font-semibold leading-5 text-navy hover:border-gold">{t.courses.enquire}</button>
              </article>;
            })}
        </div>
        <p className="mt-3 text-[11px] leading-4 text-slate-500 sm:mt-5 sm:text-xs sm:leading-5">{t.courses.note}</p>
      </div>
    </section>
  );
}
