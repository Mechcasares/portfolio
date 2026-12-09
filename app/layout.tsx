import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { MotionProvider } from "@/components/motion";
import { site } from "@/content/site";
import { plain } from "@/components/Rich";

export const metadata: Metadata = {
  title: { default: `${site.name} · Product Designer`, template: `%s · ${site.name}` },
  description: `${site.role} at ${site.current.name}, ${site.location}. ${plain(site.hero.supporting)}`,
};

export const viewport: Viewport = {
  themeColor: "#f4f3ef",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">
        <a className="skip" href="#main">Skip to content</a>
        <div className="paper" aria-hidden="true" />
        <MotionProvider>
          <Nav />
          <main id="main">{children}</main>
        </MotionProvider>
      </body>
    </html>
  );
}
