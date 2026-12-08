import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { useCallback, useEffect, useLayoutEffect, useMemo } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import './RotatingText.css';

const readableText = (color) => {
  const match = String(color).match(/^#([0-9a-f]{6})$/i);
  if (!match) return '#0F2557';
  const channels = [0, 2, 4].map((index) => parseInt(match[1].slice(index, index + 2), 16) / 255);
  const luminance = channels
    .map((channel) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4))
    .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
  return luminance > 0.3 ? '#0F2557' : '#FFFFFF';
};

const RotatingText = forwardRef(function RotatingText({
  texts = [],
  effect = 'flip',
  direction = 'up',
  highlight = false,
  highlightColor = '#F4B41A',
  rotationInterval = 4500,
  staggerDuration = 0.025,
  staggerFrom = 'last',
  loop = true,
  auto = true,
  splitBy = 'words',
  onNext,
  mainClassName = '',
  splitLevelClassName = '',
  elementLevelClassName = '',
  style,
  ...rest
}, ref) {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const measureRef = useRef(null);
  const [highlightWidth, setHighlightWidth] = useState(null);
  const onNextRef = useRef(onNext);
  const reduceMotion = useReducedMotion();
  onNextRef.current = onNext;

  const activeIndex = Math.min(index, Math.max(texts.length - 1, 0));
  const words = useMemo(() => {
    const text = texts[activeIndex] ?? '';
    return splitBy === 'characters' ? Array.from(text) : text.split(splitBy === 'words' ? ' ' : splitBy);
  }, [activeIndex, splitBy, texts]);

  useLayoutEffect(() => {
    if (!highlight) return;
    const width = measureRef.current?.getBoundingClientRect().width;
    if (width) setHighlightWidth(width);
  }, [activeIndex, highlight, mainClassName, texts]);

  const goTo = useCallback((nextIndex) => {
    if (!texts.length || nextIndex === indexRef.current) return;
    indexRef.current = nextIndex;
    setIndex(nextIndex);
    onNextRef.current?.(nextIndex);
  }, [texts.length]);

  const next = useCallback(() => {
    const current = Math.min(indexRef.current, Math.max(texts.length - 1, 0));
    goTo(current < texts.length - 1 ? current + 1 : loop ? 0 : current);
  }, [goTo, loop, texts.length]);

  const previous = useCallback(() => {
    const current = Math.min(indexRef.current, Math.max(texts.length - 1, 0));
    goTo(current > 0 ? current - 1 : loop ? texts.length - 1 : current);
  }, [goTo, loop, texts.length]);

  useImperativeHandle(ref, () => ({ next, previous, jumpTo: goTo, reset: () => goTo(0) }), [goTo, next, previous]);

  useEffect(() => {
    if (!auto || texts.length < 2) return undefined;
    const timer = window.setTimeout(next, rotationInterval);
    return () => window.clearTimeout(timer);
  }, [activeIndex, auto, next, rotationInterval, texts.length]);

  if (!texts.length) return null;

  const highlightedStyle = highlight
    ? { ...style, backgroundColor: highlightColor, color: readableText(highlightColor) }
    : style;
  const isFlip = effect === 'flip';

  return (
    <MotionConfig reducedMotion="user">
      <motion.span
        className={`text-rotate${highlight ? ' text-rotate-highlight' : ''} ${mainClassName}`}
        {...rest}
        style={highlightedStyle}
        initial={false}
        animate={highlight && highlightWidth !== null ? { width: highlightWidth } : undefined}
        transition={{ width: { duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] } }}
      >
        {highlight && (
          <span
            ref={measureRef}
            className={`text-rotate text-rotate-highlight text-rotate-measure ${mainClassName}`}
            style={style}
            aria-hidden="true"
          >
            {texts[activeIndex]}
          </span>
        )}
        <span className="text-rotate-sr-only">{texts[activeIndex]}</span>
        <span className="text-rotate-highlight-content" aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            {words.map((word, wordIndex) => {
              const delayIndex = staggerFrom === 'last' ? words.length - 1 - wordIndex : wordIndex;
              return (
                <motion.span
                  key={`${activeIndex}-${wordIndex}-${word}`}
                  initial={reduceMotion ? false : isFlip
                    ? { rotateX: direction === 'up' ? -90 : 90, opacity: 0 }
                    : { y: direction === 'up' ? '100%' : '-100%', opacity: 0 }}
                  animate={{ rotateX: 0, y: 0, opacity: 1 }}
                  exit={reduceMotion ? undefined : isFlip
                    ? { rotateX: direction === 'up' ? 90 : -90, opacity: 0 }
                    : { y: direction === 'up' ? '-100%' : '100%', opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.32, delay: delayIndex * staggerDuration, ease: [0.22, 1, 0.36, 1] }}
                  className={`text-rotate-word ${splitLevelClassName} ${elementLevelClassName}`}
                  style={{ transformOrigin: '50% 50% -0.45em', backfaceVisibility: 'hidden' }}
                >
                  {word}
                  {wordIndex < words.length - 1 && <span className="text-rotate-space"> </span>}
                </motion.span>
              );
            })}
          </AnimatePresence>
        </span>
      </motion.span>
    </MotionConfig>
  );
});

export default RotatingText;
