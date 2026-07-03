import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Highlights from "@/components/sections/Highlights";
import About from "@/components/sections/About";
import Courses from "@/components/sections/Courses";
import Method from "@/components/sections/Method";
import Lessons from "@/components/sections/Lessons";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import { portraitSrc } from "@/lib/hero";

export default function Home() {
  const portrait = portraitSrc();
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero portrait={portrait} />
        <Highlights />
        <About portrait={portrait} />
        <Courses />
        <Method />
        <Lessons />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
