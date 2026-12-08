import { motion, useReducedMotion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, description, centered = false }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && <p className="mb-2 text-sm font-semibold text-[#8B641F]">{eyebrow}</p>}
      <h2 className="text-2xl font-semibold leading-tight tracking-tight text-navy sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 text-sm leading-6 text-slate-600 sm:mt-4 sm:text-base sm:leading-7">{description}</p>}
    </motion.div>
  );
}
