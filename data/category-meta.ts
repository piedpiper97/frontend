/**
 * The category pages, without their photos (kept light, so the navbar can use it in the browser).
 * The key is the URL: "society" -> /society. The order here is the navbar's order.
 * To add a category, add it here and give it photos in categories.ts.
 */
export const categoryMeta = {
  society: {
    title: "Society",
    intro:
      "How people lived, worked, loved and grieved: everyday life and its turning points, from the first photographed street to today.",
  },
  politics: {
    title: "Politics",
    intro:
      "Revolutions, wars, treaties and protests: the moments that redrew borders and changed who held power.",
  },
  "sports-entertainment": {
    title: "Sports & Pop Culture",
    intro:
      "Records broken, stars made and crowds united: the triumphs and spectacles the world watched together.",
  },
  "science-nature": {
    title: "Science & Nature",
    intro:
      "Discovery and the natural world, from the first powered flight to the edge of the observable universe.",
  },
};

export type CategorySlug = keyof typeof categoryMeta;

export const isCategorySlug = (slug: string): slug is CategorySlug =>
  Object.hasOwn(categoryMeta, slug);
