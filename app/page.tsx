import Carousel from "@/components/Carousel";
import Collage from "@/components/Collage";
import Contact from "@/components/Contact";
import Cover from "@/components/Cover";
import Text1 from "@/components/Quotes";

// The navbar and footer come from app/layout.tsx.
export default function Home() {
  return (
    <>
      <Cover />
      <Text1 />
      <Collage />
      <Carousel />
      <Contact />
    </>
  );
}
