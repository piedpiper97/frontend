import Carousel from "@/components/Carousel";
import Collage from "@/components/Collage";
import Cover from "@/components/Cover";
import Navbar from "@/components/Navbar";
import Text1 from "@/components/Quotes";

export default function Home() {
  return (
    <>
      <Navbar />
      <Cover />
      <Text1 />
      <Collage />
      <Carousel />
    </>
  );
}
