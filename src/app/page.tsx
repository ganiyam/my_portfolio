import About from "@/components/About";
import AnnouncementBar from "@/components/AnnouncementBar";
import Career from "@/components/Career";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import ScrollProgress from "@/components/ScrollProgress";
import Skills from "@/components/Skills";
import StarsBackground from "@/components/StarsBackground";

export default function Home() {
  return (
    <>
      {/* 고정 배경(별) — 콘텐츠는 z-10 위에 올라갑니다 */}
      <StarsBackground />
      <ScrollProgress />

      <div className="relative z-10">
        <AnnouncementBar />
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Skills />
          <Career />
          <Projects />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
