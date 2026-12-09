import { site } from "@/content/site";
import { Desk } from "./Desk";
import { Enter, WordReveal } from "./motion";
import { Rich } from "./Rich";

export function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <Enter delay={0.1} className="hero-role">
            <span className="dot" aria-hidden="true" />
            <span className="hero-role-text">
              <strong className="hero-role-title">{site.current.role}</strong> at {site.current.name} ({site.current.short})
            </span>
            <span className="hero-role-sep" aria-hidden="true">·</span>
            <span className="hero-role-where">{site.location}</span>
          </Enter>

          <h1 id="hero-title" className="hero-title">
            <WordReveal text={site.hero.title} delay={0.2} onMount />
          </h1>

          <Enter delay={0.75} as="p" className="hero-support">
            <Rich text={site.hero.supporting} />
          </Enter>
          <Enter delay={0.95} className="hero-cue mono">
            <a href="#work" className="hero-cue-link">
              <span className="arrow" aria-hidden="true">↓</span>
              Selected work
            </a>
          </Enter>
        </div>

        <Enter delay={0.3} className="hero-desk">
          <Desk />
        </Enter>
      </div>
    </section>
  );
}
