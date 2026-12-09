import { site } from "@/content/site";
import { Tangle } from "./Tangle";
import { Enter } from "./motion";
import { ScrambleTitle } from "./Scramble";
import { Rich } from "./Rich";
import { HeroCollage } from "./HeroCollage";
import { HeroBg } from "./HeroBg";

export function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <Enter delay={0.1} className="hero-role">
        <span className="dot" aria-hidden="true" />
        <span className="hero-role-text">
          <strong className="hero-role-title">{site.current.role}</strong> at {site.current.name} ({site.current.short})
        </span>
        <span className="hero-role-sep" aria-hidden="true">·</span>
        <span className="hero-role-where">{site.location}</span>
      </Enter>

      <HeroBg />
      <HeroCollage />
      <h1 id="hero-title" className="hero-title">
        <ScrambleTitle text={site.hero.title} />
      </h1>
      <Tangle delay={0.8} />

      <div className="grid hero-bottom">
        <Enter delay={0.75} as="p" className="hero-support">
          <Rich text={site.hero.supporting} />
        </Enter>
        <Enter delay={0.95} className="hero-cue mono">
          <a href="#work" style={{ display: "inline-flex", gap: 12, alignItems: "center" }} className="hero-cue">
            <span className="arrow" aria-hidden="true">↓</span>
            Selected work
          </a>
        </Enter>
      </div>
    </section>
  );
}
