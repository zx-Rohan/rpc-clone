import About from "../components/sections/About";
import CTA from "../components/sections/CTA";
import Hero from "../components/sections/Hero";
import InteriorSolutions from "../components/sections/InteriorSolutions";
import Newsletter from "../components/sections/NewsLetter";
import Products from "../components/sections/Products";
import Testimonials from "../components/sections/Testimonials";


export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Products />
      <InteriorSolutions />
      <Testimonials />
      <CTA />
      <Newsletter />
    </>
  );
}
