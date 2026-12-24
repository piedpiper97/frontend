"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

type TypewriterProps = {
  text: string;
  /** Seconds each character takes to appear. */
  charDuration?: number;
  /** Seconds to wait, once in view, before typing starts. */
  delay?: number;
  className?: string;
};

/**
 * Types `text` out one character at a time when it scrolls into view,
 * followed by a blinking cursor.
 */
export function Typewriter({
  text,
  charDuration = 0.07,
  delay = 0.2,
  className = "",
}: TypewriterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

  const count = useMotionValue(0);
  const typed = useTransform(count, (latest) =>
    text.slice(0, Math.round(latest)),
  );

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      count.set(text.length);
      return;
    }
    const controls = animate(count, text.length, {
      type: "tween",
      ease: "linear",
      duration: text.length * charDuration,
      delay,
    });
    return () => controls.stop();
  }, [inView, reduceMotion, text, charDuration, delay, count]);

  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      {/* Read once by screen readers, not letter by letter. */}
      <span className="sr-only">{text}</span>
      {/* Invisible copy reserves the full size, so nothing shifts while typing. */}
      <span aria-hidden className="invisible">
        {text}
      </span>
      <span aria-hidden className="absolute inset-0">
        <motion.span>{typed}</motion.span>
        <motion.span
          className="ml-[0.05em] inline-block h-[0.85em] w-[0.06em] bg-current align-[-0.05em]"
          animate={reduceMotion ? undefined : { opacity: [1, 1, 0, 0] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            times: [0, 0.5, 0.5, 1],
            ease: "linear",
          }}
        />
      </span>
    </span>
  );
}
