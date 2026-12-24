import type { StaticImageData } from "next/image";

export type GalleryPhoto = {
  id: string;
  src: StaticImageData;
  title: string;
  category: string;
  date: string;
  description: string;
  photographer: string;
  credits: {
    author: string;
    source: string;
    license: string;
    freeToReuse: boolean;
    sourcePage: string;
    usageNote?: string;
  };
  wikipedia: string;
};
