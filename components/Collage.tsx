"use client";

import Image from "next/image";
import React, { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import maradona from "@/images/096-maradona-s-1986-world-cup.jpg";
import springbok from "@/images/131-mandela-and-the-springbok-captain.jpg";
import iraq from "@/images/134-toppling-of-saddam-hussein-s-statue.jpg";
import nine from "@/images/132-september-11-attacks.jpg";
import dday from "@/images/048-into-the-jaws-of-death.jpg";

const MotionImage = motion.create(Image);

const Collage = () => {
  const reduceMotion = useReducedMotion();

  /* ---- Iraq image: climbs its column as the collage scrolls away ---- */
  const sectionRef = useRef<HTMLDivElement>(null);
  const columnRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // 0 when the collage fills the screen, 1 once it has scrolled fully past the top
  const { scrollYProgress: collageProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Distance from the image's resting spot (bottom) to the top of its column
  const travel = useMotionValue(0);
  useEffect(() => {
    const column = columnRef.current;
    const image = imageRef.current;
    if (!column || !image) return;

    const measure = () =>
      travel.set(Math.max(column.clientHeight - image.offsetHeight, 0));

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(column);
    observer.observe(image);
    return () => observer.disconnect();
  }, [travel]);

  const iraqY = useTransform(
    [collageProgress, travel],
    ([progress, distance]: number[]) => -distance * progress,
  );

  /* ---- D-Day image: slow zoom-out (Ken Burns) plus parallax drift ---- */
  const ddayRef = useRef<HTMLDivElement>(null);

  // 0 as the image enters at the bottom of the screen, 1 as it leaves at the top
  const { scrollYProgress: ddayProgress } = useScroll({
    target: ddayRef,
    offset: ["start end", "end start"],
  });

  // The drift never exceeds the zoom's overflow ((scale - 1) / 2), so no edges show.
  const ddayScale = useTransform(ddayProgress, [0, 1], [1.2, 1.08]);
  const ddayY = useTransform(ddayProgress, [0, 1], ["-4%", "4%"]);

  return (
    <>
      <div
        ref={sectionRef}
        className="w-full flex flex-col gap-4 p-2 md:h-screen md:flex-row"
      >
        <Image
          src={springbok}
          alt="mandela-springbok"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="w-full h-[60vh] object-cover rounded-2xl md:flex-1 md:min-w-0 md:h-full"
        />
        <div
          ref={columnRef}
          className="w-full flex items-end justify-center md:flex-1 md:min-w-0 md:h-full"
        >
          <MotionImage
            ref={imageRef}
            src={iraq}
            alt="iraq-invasion"
            sizes="(min-width: 768px) 50vw, 100vw"
            style={reduceMotion ? undefined : { y: iraqY }}
            className="w-full h-auto rounded-2xl will-change-transform md:w-auto md:max-w-full md:max-h-full"
          />
        </div>
      </div>

      <div ref={ddayRef} className="overflow-hidden">
        <MotionImage
          src={dday}
          alt="Landings at Normandy"
          height={dday.height}
          width={dday.width}
          style={
            reduceMotion ? undefined : { scale: ddayScale, y: ddayY }
          }
          className="will-change-transform"
        />
      </div>
    </>
  );
};

export default Collage;
