import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Projects } from "@/components/projects";
import { Stack } from "@/components/stack";
import { Skills } from "@/components/skills";
import { Contact } from "@/components/contact";
import { Footer, ScrollProgress } from "@/components/footer";
import { ScrollVideoBackground } from "@/components/scroll-video-background";
import { Intro } from "@/components/site/intro";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Cursor } from "@/components/motion/cursor";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <>
      <SmoothScroll />
      <Intro />
      <Cursor />
      <ScrollProgress />
      <div className="grain" aria-hidden="true" />
      <ScrollVideoBackground />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Stack />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
