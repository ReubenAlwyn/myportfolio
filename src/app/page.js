
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Beyond from "../components/Beyond";
import Contact from "../components/Contact";
import ScrollProgress from "@/components/ScrollProgress";
import SectionDivider from "../components/SectionDivider";
import BackToTop from "../components/BackToTop";

export default function Home() {
  return (
    <main>
  <ScrollProgress />
  <Navbar />
  <Hero />
  <SectionDivider />
  <About />
  <SectionDivider />
  <Projects />
  <SectionDivider />
  <Experience />
  <SectionDivider />
  <Skills />
  <SectionDivider />
  <Beyond />
  <SectionDivider />
  <Contact />
  <BackToTop />
</main>
  );
}
