"use client";

import { site } from "@/content/site";
import { Reveal } from "./motion";
import { Rich } from "./Rich";
import { FreehandIcon } from "./FreehandIcon";

export function Obvious() {
  const o = site.obvious;
  return (
    <section className="section container obvious" aria-labelledby="obvious-title">
      <div className="section-head">
        <h2 id="obvious-title">Good design feels obvious</h2>
        <span className="mono muted">Not only on screens</span>
      </div>
      <div className="obvious-grid">
        <Reveal className="obvious-text">
          <h3>{o.title}</h3>
          <p><Rich text={o.body} /></p>
        </Reveal>
        <ul className="obvious-items">
          {o.items.map((it, i) => (
            <Reveal as="li" key={it.key} className="obvious-item" delay={i * 0.08}>
              <FreehandIcon name={it.key} className="obvious-icon" delay={0.15} />
              <span className="obvious-label">{it.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
