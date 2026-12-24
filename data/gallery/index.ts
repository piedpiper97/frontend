export type { GalleryPhoto } from "./types";
import type { GalleryPhoto } from "./types";
import { society } from "./society";
import { politics } from "./politics";
import { sportsEntertainment } from "./sports-entertainment";
import { scienceNature } from "./science-nature";

export { society, politics, sportsEntertainment, scienceNature };

// "c. 1892" -> "1892", so approximate dates sort with the exact ones.
const sortDate = (photo: GalleryPhoto) => photo.date.replace(/^c\. /, "");

// Every photo, in date order.
export const allPhotos = [...society, ...politics, ...sportsEntertainment, ...scienceNature].sort((a, b) =>
  sortDate(a).localeCompare(sortDate(b)) || a.id.localeCompare(b.id)
);
