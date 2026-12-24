import {
  politics,
  scienceNature,
  society,
  sportsEntertainment,
  type GalleryPhoto,
} from "@/data/gallery";
import { categoryMeta, type CategorySlug } from "@/data/category-meta";

export { isCategorySlug, type CategorySlug } from "@/data/category-meta";

export type Category = {
  title: string;
  intro: string;
  photos: GalleryPhoto[];
};

// "c. 1892" -> "1892", so approximate dates sort with the exact ones.
const year = (photo: GalleryPhoto) => photo.date.replace(/^c\. /, "");
const byDate = (photos: GalleryPhoto[]) =>
  [...photos].sort(
    (a, b) => year(a).localeCompare(year(b)) || a.id.localeCompare(b.id),
  );

const photosBySlug: Record<CategorySlug, GalleryPhoto[]> = {
  society,
  politics,
  "sports-entertainment": sportsEntertainment,
  "science-nature": scienceNature,
};

/** Each category page's title, intro and photos (oldest first). Server-side only: it holds every photo. */
export const categories = Object.fromEntries(
  (Object.keys(categoryMeta) as CategorySlug[]).map((slug) => [
    slug,
    { ...categoryMeta[slug], photos: byDate(photosBySlug[slug]) },
  ]),
) as Record<CategorySlug, Category>;
