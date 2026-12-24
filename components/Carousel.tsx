"use client";

import React from "react";
import {
  CylinderCarousel,
  type CylinderItem,
} from "@/components/ui/3d-cylinder-carousel";
import { Typewriter } from "@/components/ui/typewriter";
import rapinoe from "@/images/158-megan-rapinoe-s-victory-pose.jpg";
import berlin from "@/images/098-fall-of-the-berlin-wall.jpg";
import afghan from "@/images/091-afghan-girl.jpg";
import wright from "@/images/015-wright-brothers-first-flight.jpg";

const photos: CylinderItem[] = [
  {
    src: wright.src,
    alt: "Wright brothers' first flight",
    title: "Science & Nature",
    href: "/science-nature",
    caption: "Wright brothers' first flight",
  },
  {
    src: afghan.src,
    alt: "Afghan Girl",
    title: "Society",
    href: "/society",
    caption: "Afghan girl - 1984",
  },
  {
    src: berlin.src,
    alt: "Fall of the Berlin Wall",
    title: "Politics",
    href: "/politics",
    caption: "Fall of the Berlin wall - 1989",
  },
  {
    src: rapinoe.src,
    alt: "Megan Rapinoe's victory pose",
    title: "Sports & Pop culture",
    href: "/sports-entertainment",
    caption: "Rapinoe's Victory Pose - 2019",
  },
];

// Twice round, so the cylinder looks full.
const items = [...photos, ...photos];

const Carousel = () => {
  return (
    <section className="flex h-svh w-full flex-col bg-background text-foreground">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-8 pt-12 md:px-16 md:pt-16">
        <h2 className="font-title text-5xl leading-[0.92] font-medium tracking-tight md:text-7xl">
          <Typewriter text="Pick a category" />
        </h2>
        <p className="font-credits text-sm text-gray-400">
          Drag to spin, click a picture to explore.
        </p>
      </div>
      <CylinderCarousel
        items={items}
        unique={photos.length}
        interval={4}
        tilt={-6}
        className="min-h-0 flex-1 font-title"
      />
    </section>
  );
};

export default Carousel;
