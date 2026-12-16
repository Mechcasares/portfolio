import Image from "next/image";
import { site } from "@/content/site";
import { Arrow, Circled, Note, PenFrame } from "./hand";
import { Reveal, ScrollFade } from "./motion";
import { Rich } from "./Rich";
import { Path } from "./Path";

export function About() {
  return (
    <section id="about" className="section container" aria-labelledby="about-title">
      <div className="section-head">
        <h2 id="about-title">About me</h2>
        <span className="mono muted">Buenos Aires, Argentina</span>
      </div>

      <div className="grid about-sheet">
        <Reveal className="about-photo" y={16}>
          <PenFrame />
          <div className="about-photo-img">
            <Image src="/images/about/mercedes.jpg" alt={site.fullName} width={1400} height={1400} unoptimized />
          </div>
          <div className="about-hi" aria-hidden="true">
            <Arrow box={[46, 40]} from={[42, 32]} to={[8, 5]} bend={-0.3} seed={31} delay={1.2} />
            <Note delay={1.5}>hi! that’s me</Note>
          </div>
        </Reveal>

        <div className="about-card">
          <Reveal className="about-body">
            {site.about.body.map((b) => (
              <ScrollFade key={b.slice(0, 24)}><Rich text={b} /></ScrollFade>
            ))}
          </Reveal>
          <Reveal className="about-more">
            <span>{site.about.more}</span>
            <a href={site.links[0].href} target="_blank" rel="noreferrer" className="story-cta">
              <span className="label">LinkedIn</span> <span className="arrow" aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Reveal>
        </div>
      </div>
      <Path />
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="mono contact-lead">Contact</h2>
        <Reveal>
          <a className="contact-mail" href={`mailto:${site.email}`}>
            Let’s <Circled delay={0.5}>talk</Circled>
          </a>
        </Reveal>
        <div className="contact-row">
          <a className="contact-address" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <Arrow box={[96, 52]} from={[90, 4]} to={[8, 40]} bend={-0.25} seed={12} delay={0.9} />
        </div>
        <footer className="footer mono">
          <span>© {new Date().getFullYear()} {site.fullName}</span>
          <div className="footer-links">
            {site.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
            ))}
          </div>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
