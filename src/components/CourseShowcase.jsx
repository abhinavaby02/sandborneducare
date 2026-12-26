import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const imageNames = ['bsc-nursing', 'gnm', 'allied-health', 'medical', 'dental', 'pharmacy', 'engineering', 'management'];
const imageSource = (index) => `/images/courses/${imageNames[index]}.webp`;

export default function CourseShowcase() {
  const { t, language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const courses = t.courses.items;
  const [name, description, guidance] = courses[index];
  const playing = !reduceMotion && !paused && !hovered && !focused;
  const labels = language === 'ml'
    ? { previous: 'മുൻ കോഴ്‌സ്', next: 'അടുത്ത കോഴ്‌സ്', pause: 'സ്ലൈഡ് മാറ്റം നിർത്തുക', play: 'സ്ലൈഡ് മാറ്റം തുടരുക', show: 'കോഴ്‌സ് കാണുക' }
    : { previous: 'Previous course', next: 'Next course', pause: 'Pause slideshow', play: 'Play slideshow', show: 'Show course' };

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % courses.length), 6500);
    return () => window.clearTimeout(timer);
  }, [index, playing, courses.length]);

  useEffect(() => {
    const image = new Image();
    image.src = imageSource((index + 1) % courses.length);
  }, [index, courses.length]);

  const move = (direction) => setIndex((current) => (current + direction + courses.length) % courses.length);
  const controlClass = 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t.hero.courseCarousel}
      className="min-w-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F0D8A7]">{t.hero.courseCarousel}</p>
        <span className="shrink-0 text-sm tabular-nums text-white/65">{String(index + 1).padStart(2, '0')} / {String(courses.length).padStart(2, '0')}</span>
      </div>

      <div aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
        <div role="group" aria-roledescription="slide" aria-label={`${index + 1} / ${courses.length}: ${name}`}>
          <div className="relative isolate aspect-[3/2] overflow-hidden rounded-xl bg-white/5 ring-1 ring-inset ring-white/10">
            {imageNames.map((imageName, imageIndex) => (
              <motion.img
                key={imageName}
                src={imageSource(imageIndex)}
                alt={imageIndex === index ? name : ''}
                aria-hidden={imageIndex !== index}
                width="1200"
                height="800"
                loading={imageIndex === 0 ? 'eager' : 'lazy'}
                fetchPriority={imageIndex === 0 ? 'high' : 'auto'}
                initial={false}
                animate={{ opacity: imageIndex === index ? 1 : 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.5 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ))}
            <span aria-hidden="true" className="absolute left-4 top-4 rounded-full border border-white/35 bg-navy/80 px-3 py-1 text-xs font-medium tabular-nums text-white backdrop-blur-sm">{String(index + 1).padStart(2, '0')}</span>
          </div>
          <div className={`pt-4 ${language === 'ml' ? 'min-h-[185px] sm:min-h-[175px]' : 'min-h-[150px]'}`}>
            <h2 className={`text-2xl font-semibold tracking-tight text-[#F0D8A7] sm:text-3xl ${language === 'ml' ? 'leading-[1.6]' : 'leading-tight'}`}>{name}</h2>
            <p className="mt-2 text-sm leading-6 text-white/80">{description}</p>
            <p className="mt-2 text-xs leading-5 text-white/55">{guidance}</p>
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/15 pt-3">
        <div className="flex min-w-0 flex-1 items-center gap-0.5">
          {courses.map(([title], courseIndex) => (
            <button key={imageNames[courseIndex]} type="button" onClick={() => setIndex(courseIndex)} aria-label={`${labels.show}: ${title}`} aria-current={courseIndex === index ? 'true' : undefined} className="group flex h-11 min-w-0 flex-1 items-center justify-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
              <span className={`h-1 w-full rounded-full transition-colors ${courseIndex === index ? 'bg-gold' : 'bg-white/25 group-hover:bg-white/60'}`} />
            </button>
          ))}
        </div>
        <div className="ml-2 flex gap-1.5">
          {!reduceMotion && <button type="button" aria-label={paused ? labels.play : labels.pause} onClick={() => setPaused((current) => !current)} className={controlClass}>{paused ? <Play size={14} /> : <Pause size={14} />}</button>}
          <button type="button" aria-label={labels.previous} onClick={() => move(-1)} className={controlClass}><ArrowLeft size={17} /></button>
          <button type="button" aria-label={labels.next} onClick={() => move(1)} className={controlClass}><ArrowRight size={17} /></button>
        </div>
      </div>
    </div>
  );
}
