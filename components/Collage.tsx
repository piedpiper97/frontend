"use client";

import Image from "next/image";
import React, { useEffect, useRef } from "react";
import maradona from "@/images/096-maradona-s-1986-world-cup.jpg";
import springbok from "@/images/131-mandela-and-the-springbok-captain.jpg";
import iraq from "@/images/134-toppling-of-saddam-hussein-s-statue.jpg";
import nine from "@/images/132-september-11-attacks.jpg";
import dday from "@/images/048-into-the-jaws-of-death.jpg";

const Collage = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const columnRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      const column = columnRef.current;
      const image = imageRef.current;
      if (!section || !column || !image) return;

      // 0 when the collage fills the screen, 1 once it has scrolled fully past the top
      const rect = section.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);

      // Distance from the image's resting spot (bottom) to the top of its column
      const travel = Math.max(column.clientHeight - image.offsetHeight, 0);
      image.style.transform = `translateY(${-travel * progress}px)`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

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
          <Image
            ref={imageRef}
            src={iraq}
            alt="iraq-invasion"
            sizes="(min-width: 768px) 50vw, 100vw"
            onLoad={() => window.dispatchEvent(new Event("resize"))}
            className="w-full h-auto rounded-2xl will-change-transform md:w-auto md:max-w-full md:max-h-full"
          />
        </div>
      </div>

      <Image
        src={dday}
        alt="Landings at Normandy"
        height={dday.height}
        width={dday.width}
      />
    </>
  );
};

export default Collage;
