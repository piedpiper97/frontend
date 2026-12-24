import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryPhoto from "@/components/CategoryPhoto";
import { categories, isCategorySlug } from "@/data/categories";

// Builds every category page ahead of time: /society, /politics, …
export function generateStaticParams() {
  return Object.keys(categories).map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[category]">): Promise<Metadata> {
  const { category } = await params;
  if (!isCategorySlug(category)) return {};
  const { title, intro } = categories[category];
  return { title: `${title} | History in photos`, description: intro };
}

export default async function CategoryPage({
  params,
}: PageProps<"/[category]">) {
  const { category } = await params;
  if (!isCategorySlug(category)) notFound(); // e.g. /banana -> 404

  const { title, intro, photos } = categories[category];
  const first = photos[0]?.date.replace(/^c\. /, "");
  const last = photos.at(-1)?.date.replace(/^c\. /, "");

  return (
    <main className="w-full bg-black px-5 pt-12 pb-20 text-white md:px-16 md:pt-20">
      <header className="mb-12 max-w-3xl md:mb-16">
        <h1 className="font-title text-5xl leading-[0.92] font-medium tracking-tight md:text-7xl">
          {title}
        </h1>
        <p className="mt-5 font-body text-lg text-gray-300 md:text-xl">
          {intro}
        </p>
        <p className="mt-4 font-credits text-sm text-gray-500">
          {photos.length} photos
          {first && last && ` · ${first.slice(0, 4)}–${last.slice(0, 4)}`}
        </p>
      </header>

      {/* One row per photo: picture and story side by side, alternating sides. */}
      <div>
        {photos.map((photo, i) => (
          <CategoryPhoto
            key={photo.id}
            index={i}
            src={photo.src}
            title={photo.title}
            date={photo.date}
            photographer={photo.photographer}
            description={photo.description}
            wikipedia={photo.wikipedia}
            license={photo.credits.license}
            sourcePage={photo.credits.sourcePage}
          />
        ))}
      </div>
    </main>
  );
}
