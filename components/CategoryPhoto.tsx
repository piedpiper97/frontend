"use client";

import Image, { type StaticImageData } from "next/image";
import { MotionConfig, motion, type Variants } from "motion/react";

type CategoryPhotoProps = {
  index: number;
  src: StaticImageData;
  title: string;
  date: string;
  photographer: string;
  description: string;
  wikipedia: string;
  license: string;
  sourcePage: string;
};

// The text block plays its lines one after another as it scrolls into view.
const textBlock: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const line: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};
const rule: Variants = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * One photo with its story beside it. Rows alternate sides (picture left, then right) on wide screens,
 * and stack, picture first, on phones.
 */
export default function CategoryPhoto({
  index,
  src,
  title,
  date,
  photographer,
  description,
  wikipedia,
  license,
  sourcePage,
}: CategoryPhotoProps) {
  const flip = index % 2 === 1;

  return (
    // With reduced motion on, the pieces fade in without sliding or zooming.
    <MotionConfig reducedMotion="user">
      <article className="grid items-center gap-8 border-t border-white/10 py-14 md:grid-cols-12 md:gap-14 md:py-24">
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className={`md:col-span-7 lg:col-span-8 ${flip ? "md:order-2" : ""}`}
        >
          <Image
            src={src}
            alt={title}
            // Next makes a blurred preview for JPEG/PNG/WebP/AVIF, but not for GIFs.
            placeholder={src.blurDataURL ? "blur" : "empty"}
            sizes="(min-width: 1024px) 66vw, (min-width: 768px) 58vw, 100vw"
            loading={index < 2 ? "eager" : "lazy"}
            className="mx-auto h-auto max-h-[92vh] w-auto max-w-full rounded-sm"
          />
        </motion.div>

        <motion.div
          variants={textBlock}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.4 }}
          className={`md:col-span-5 lg:col-span-4 ${flip ? "md:order-1" : ""}`}
        >
          <motion.span
            variants={rule}
            aria-hidden="true"
            className="block h-px w-16 origin-left bg-white/40"
          />
          <motion.p
            variants={line}
            className="mt-5 font-credits text-xs tracking-[0.2em] text-gray-400 uppercase"
          >
            {date}
          </motion.p>
          <motion.h2
            variants={line}
            className="mt-2 font-title text-3xl leading-tight tracking-tight md:text-4xl"
          >
            {title}
          </motion.h2>
          <motion.p
            variants={line}
            className="mt-5 max-w-prose font-body text-base leading-relaxed text-gray-300 md:text-lg"
          >
            {description}
          </motion.p>
          <motion.p
            variants={line}
            className="mt-6 font-credits text-sm text-gray-400"
          >
            Photograph by <span className="text-gray-200">{photographer}</span>
          </motion.p>
          <motion.p
            variants={line}
            className="mt-2 font-credits text-xs text-gray-500"
          >
            <a
              href={wikipedia}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:text-gray-300 hover:underline"
            >
              Read more
            </a>
            {" · "}
            <a
              href={sourcePage}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:text-gray-300 hover:underline"
            >
              {license}
            </a>
          </motion.p>
        </motion.div>
      </article>
    </MotionConfig>
  );
}
