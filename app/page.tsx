import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { site } from "@/content/site";
import { Obvious } from "@/components/Obvious";
import { Process } from "@/components/Process";
import { Work } from "@/components/Work";
import { About, Contact } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto messages={site.hero.messages} />
      <Work />
      <Obvious />
      <Process />
      <About />
      <Contact />
    </>
  );
}
