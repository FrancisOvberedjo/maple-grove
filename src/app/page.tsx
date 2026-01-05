import About from "@/components/home/About";
import Blog from "@/components/home/Blog";
import Contact from "@/components/home/Contact";
import Hero from "@/components/home/Hero";
import Portfolio from "@/components/home/Portfolio";
import Trust from "@/components/home/Trust";
import Image from "next/image";

export default function Home() {
  return (
   <main>
    <Hero />
    <About />
    <Trust />
    <Blog />
    <Portfolio />
    <Contact />
   </main>
  );
}
