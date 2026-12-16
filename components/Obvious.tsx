"use client";

import { site } from "@/content/site";
import { Reveal, ScrollFade } from "./motion";
import { Rich } from "./Rich";
import { DoodleIcon } from "./DoodleIcon";

export function Obvious() {
  const o = site.obvious;
  return (
    <section className="section container obvious" aria-labelledby="obvious-title">
      <div className="section-head">
        <h2 id="obvious-title">Good design feels obvious</h2>
        <span className="mono muted">On screen and off</span>
      </div>
      <div className="obvious-grid">
        <Reveal className="obvious-text">
          <h3>{o.title}</h3>
          <ScrollFade><Rich text={o.body} /></ScrollFade>
        </Reveal>
        <ul className="obvious-items">
          {o.items.map((it, i) => (
            <Reveal as="li" key={it.key} className="obvious-item" delay={i * 0.08}>
              <DoodleIcon name={it.key} className="obvious-icon" delay={0.15} />
              <span className="obvious-label">{it.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
