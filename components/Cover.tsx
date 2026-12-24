import { photos } from "@/data/Photos";
import Image from "next/image";
import React from "react";

const apollo = photos[0];

const Cover = () => {
  return (
    <>
      <div className="relative w-full">
        <Image
          src={apollo.src}
          alt="apollo moon landing"
          width={apollo.width}
          height={apollo.height}
          className="w-full h-auto"
          loading="eager" //makes the image load super fast because its at start of page
        />

        <div className="absolute top-8 right-8 max-w-1/2 text-right text-white md:top-24 md:right-24">
          <h1 className="font-title text-xl md:text-5xl">
            The most iconic and important photos ever taken
          </h1>
          <p className="mt-2 font-body text-sm md:mt-4 md:text-xl">
            Humanity&apos;s most important moments captured on camera.
          </p>
        </div>
      </div>
    </>
  );
};

export default Cover;
