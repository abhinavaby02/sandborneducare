import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import RotatingText from './RotatingText';

export default function Hero() {
  const { t, language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [courseIndex, setCourseIndex] = useState(0);
  const courses = t.courses.items;
  const courseTitles = useMemo(() => courses.map(([name]) => name), [courses]);
  const [, courseDescription, courseGuidance] = courses[courseIndex];
  const enter = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  });
  return (
    <section id="home" className="overflow-hidden bg-navy text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 py-8 sm:gap-10 sm:px-5 sm:py-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <motion.p {...enter()} className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-[#F0D8A7] sm:mb-5">
            <span className="h-2 w-2 bg-gold" aria-hidden="true" />
            {t.hero.open}
          </motion.p>
          <motion.h1
            {...enter(0.08)}
            className={`max-w-[13ch] font-semibold tracking-tight text-paper ${language === 'ml' ? 'text-[2rem] leading-[1.55] sm:text-[2.9rem]' : 'text-4xl leading-[1.08] sm:text-5xl lg:text-[3.8rem]'}`}
          >
            {t.hero.title}
          </motion.h1>
          <motion.p {...enter(0.16)} className="mt-3 max-w-xl border-l-2 border-gold pl-4 text-base font-medium leading-7 text-white/90 sm:mt-5 sm:text-lg sm:leading-8">
            {t.hero.tagline}
          </motion.p>
          <motion.p {...enter(0.24)} className="mt-2 max-w-lg text-sm leading-6 text-white/70 sm:mt-3 sm:text-base sm:leading-7">
            {t.hero.description}
          </motion.p>
          <motion.div {...enter(0.32)} className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mt-8">
            <a href="#courses" className="group inline-flex min-h-12 items-center gap-3 bg-gold px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-[#E2B95F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              {t.hero.explore}
              <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a href="#services" className="inline-flex min-h-11 items-center gap-1 border-b border-white/50 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-[#F0D8A7]">
              {t.hero.knowMore}
              <ArrowUpRight size={14} />
            </a>
            <a href="tel:+919567560192" className="hidden min-h-11 items-center gap-2 text-sm font-medium text-white/85 transition-colors hover:text-white sm:inline-flex">
              <Phone size={15} />
              {t.hero.talk}
            </a>
          </motion.div>
          <motion.div
            aria-hidden="true"
            className="mt-6 h-px w-24 origin-left bg-gold sm:mt-8"
            animate={reduceMotion ? undefined : { scaleX: [0.35, 1, 0.35], opacity: [0.55, 1, 0.55] }}
            transition={reduceMotion ? undefined : { duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <motion.aside {...enter(0.28)} className="border-t border-white/20 pt-5 sm:pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <div role="region" aria-roledescription="carousel" aria-label={t.hero.courseCarousel} className="min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F0D8A7]">{t.hero.courseCarousel}</p>
              <span className="text-sm tabular-nums text-white/65">
                {String(courseIndex + 1).padStart(2, '0')} / {String(courses.length).padStart(2, '0')}
              </span>
            </div>
            <div className="mt-7 min-h-[235px] sm:mt-9 sm:min-h-[250px]">
              <span className="text-3xl font-light leading-none tabular-nums text-[#F0D8A7] sm:text-4xl">
                {String(courseIndex + 1).padStart(2, '0')}
              </span>
              <h2 aria-label={courseTitles[courseIndex]} className="mt-4 font-semibold leading-tight">
                <RotatingText
                  aria-hidden="true"
                  texts={courseTitles}
                  effect="slide"
                  direction="up"
                  highlight
                  highlightColor="#F4B41A"
                  rotationInterval={4500}
                  staggerDuration={0.02}
                  staggerFrom="last"
                  splitBy="words"
                  auto={!reduceMotion}
                  onNext={setCourseIndex}
                  mainClassName={`text-2xl font-semibold leading-tight sm:text-3xl ${language === 'ml' ? 'leading-[1.6]' : ''}`}
                />
              </h2>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={courseIndex}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.3, ease: 'easeOut' }}
                >
                  <p className="mt-3 text-sm leading-6 text-white/75">{courseDescription}</p>
                  <p className="mt-2 text-xs leading-5 text-white/55">{courseGuidance}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
