import { site } from "@/content/site";
import { Tangle } from "./Tangle";
import { Enter } from "./motion";
import { ScrambleTitle } from "./Scramble";

export function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <Enter delay={0.1} className="hero-role">
        <span className="dot" aria-hidden="true" />
        <span className="hero-role-text">{site.hero.eyebrow}</span>
      </Enter>

      <h1 id="hero-title" className="hero-title">
        <ScrambleTitle text={site.hero.title} words={site.hero.words} />
      </h1>
      <Tangle delay={0.8} />

    </section>
  );
}
