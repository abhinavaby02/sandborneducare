import { cloneElement, useEffect, useState } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionHeading from './SectionHeading';

const initialForm = { name: '', phone: '', language: 'en', course: '', location: '' };
const courses = ['B.Sc. Nursing', 'General Nursing (GNM)', 'Allied Health Science', 'Medical', 'Dental', 'Pharmacy', 'Engineering', 'Management'];

export default function CounsellingForm({ selectedCourseIndex }) {
  const { t, language } = useLanguage();
  const [values, setValues] = useState({ ...initialForm, language });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (Number.isInteger(selectedCourseIndex)) {
      setValues((current) => ({ ...current, course: String(selectedCourseIndex) }));
    }
  }, [selectedCourseIndex]);

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };
  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = t.form.required;
    if (!/^[6-9]\d{9}$/.test(values.phone.replace(/\D/g, '').slice(-10))) nextErrors.phone = t.form.invalidPhone;
    if (values.course === '') nextErrors.course = t.form.invalidCourse;
    if (values.location === '') nextErrors.location = t.form.invalidLocation;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-paper py-12 sm:py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:gap-10 sm:px-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-16 lg:px-8">
        <div>
          <SectionHeading eyebrow={t.form.eyebrow} title={t.form.title} description={t.form.description} />
          <div className="mt-5 sm:mt-8">
            <p className="mb-2 text-sm leading-6 text-slate-600 sm:mb-3">{t.form.message}</p>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              <a href="tel:+919567560192" className="flex min-h-11 items-center gap-2 text-xs font-semibold text-navy hover:text-gold sm:text-sm"><Phone size={15} className="shrink-0 text-gold" />{t.form.call}</a>
              <a href="tel:+919846560192" className="flex min-h-11 items-center gap-2 text-xs font-semibold text-navy hover:text-gold sm:text-sm"><Phone size={15} className="shrink-0 text-gold" />{t.form.callSecond}</a>
              <a href="https://wa.me/919567560192" target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 text-xs font-semibold text-navy hover:text-gold sm:text-sm"><MessageCircle size={15} className="shrink-0 text-gold" />{t.form.whatsapp}</a>
              <a href="mailto:sandborneducare@gmail.com" className="flex min-h-11 items-center gap-2 break-all text-xs font-semibold text-slate-600 hover:text-navy sm:text-sm"><Mail size={16} className="shrink-0 text-gold" />sandborneducare@gmail.com</a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-300 pt-5 sm:pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div aria-live="polite">
            {submitted ? (
              <div className="flex min-h-0 flex-col justify-center sm:min-h-[480px]">
                <p className="text-sm font-medium text-slate-600">{t.form.summary}</p>
                <h3 className="mt-2 text-2xl font-semibold leading-snug text-navy">{t.form.successTitle.replace('{name}', values.name.trim())}</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">{t.form.successText}</p>
                <div className="mt-5 grid gap-3 border-y border-slate-200 py-4 text-sm sm:grid-cols-2">
                  <p><span className="block text-xs text-slate-500">{t.form.summaryCourse}</span><strong className="mt-1 block text-navy">{t.courses.items[Number(values.course)]?.[0]}</strong></p>
                  <p><span className="block text-xs text-slate-500">{t.form.summaryLocation}</span><strong className="mt-1 block text-navy">{t.form.selectLocations[Number(values.location)]}</strong></p>
                  <p><span className="block text-xs text-slate-500">{t.form.summaryLanguage}</span><strong className="mt-1 block text-navy">{values.language === 'ml' ? t.form.malayalam : t.form.english}</strong></p>
                  <p><span className="block text-xs text-slate-500">{t.form.phone}</span><strong className="mt-1 block text-navy">{values.phone}</strong></p>
                </div>
                <button onClick={() => { setSubmitted(false); setValues({ ...initialForm, language }); }} className="mt-4 inline-flex min-h-11 items-center border-b border-navy self-start text-sm font-semibold text-navy hover:border-gold">{t.form.submit}</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate aria-label={t.nav.book}>
                <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                  <Field label={t.form.name} error={errors.name} id="name"><input id="name" name="name" value={values.name} onChange={update} placeholder={t.form.namePlaceholder} autoComplete="name" aria-invalid={Boolean(errors.name)} /></Field>
                  <Field label={t.form.phone} error={errors.phone} id="phone"><input id="phone" name="phone" type="tel" inputMode="tel" value={values.phone} onChange={update} placeholder={t.form.phonePlaceholder} autoComplete="tel" aria-invalid={Boolean(errors.phone)} /></Field>
                  <Field label={t.form.language} id="language"><select id="language" name="language" value={values.language} onChange={update}><option value="en">{t.form.english}</option><option value="ml">{t.form.malayalam}</option></select></Field>
                  <Field label={t.form.course} error={errors.course} id="course"><select id="course" name="course" value={values.course} onChange={update} aria-invalid={Boolean(errors.course)}><option value="">{t.form.chooseCourse}</option>{t.courses.items.map(([name], index) => <option value={index} key={courses[index]}>{name}</option>)}</select></Field>
                  <Field label={t.form.location} error={errors.location} id="location" wide><select id="location" name="location" value={values.location} onChange={update} aria-invalid={Boolean(errors.location)}><option value="">{t.form.chooseLocation}</option>{t.form.selectLocations.map((location, index) => <option value={index} key={location}>{location}</option>)}</select></Field>
                </div>
                <button type="submit" className="mt-4 inline-flex min-h-12 w-full items-center justify-center bg-navy px-4 py-3 text-sm font-semibold text-white hover:bg-[#163172] sm:mt-5">{t.form.submit}</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, id, wide = false, children }) {
  return <label htmlFor={id} className={`block ${wide ? 'sm:col-span-2' : ''}`}>
    <span className="mb-1.5 block text-xs font-bold text-slate-700">{label}</span>
    {cloneElement(children, { className: `min-h-11 w-full border bg-white px-3 py-2.5 text-sm text-navy outline-none placeholder:text-slate-400 focus:border-navy focus:ring-2 focus:ring-navy/15 ${error ? 'border-red-600' : 'border-slate-300'} ${children.props.className || ''}` })}
    {error && <span className="mt-1 block text-xs text-red-600" role="alert">{error}</span>}
  </label>;
}
