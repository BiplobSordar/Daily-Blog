import Image from "next/image";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import BlogSlider from "./components/BlogSlider";
import FeaturedPosts from "./components/FeaturedPosts";
import Newsletter from "./components/Newsletter";



export default function Home() {


  return (
    <>
      <Hero />
      <Categories />
      <BlogSlider />
      <FeaturedPosts  />
      <Newsletter />
    </>
  );
}
