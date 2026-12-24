import { categoryMeta } from "@/data/category-meta";

// Home, then one link per category page, in the order they're listed in category-meta.ts.
// To rename a category, change its title there.
export const navLinks = [
  { href: "/", label: "Home" },
  ...Object.entries(categoryMeta).map(([slug, { title }]) => ({
    href: `/${slug}`,
    label: title,
  })),
];
