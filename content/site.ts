// Global copy for the site. Everything here is meant to be edited.
// House rules: CFY stays secondary to the personal brand (context, not branding).
// No dashes and no comma before "and" in the copy.

export const site = {
  name: "Mercedes Casares",
  fullName: "Mercedes Casares",
  role: "Staff Product Designer",
  location: "Buenos Aires",
  current: {
    short: "CFY",
    name: "Curated For You",
    role: "Staff Product Designer",
    what: "AI for retail",
    blurb:
      "CFY uses **AI** to help stores like REVOLVE and Saks Off Fifth choose what to show each shopper. I design the tools behind it and the **design system** they’re built on.",
    facts: [
      { label: "Stage", value: "$8.3M seed (2025)" },
      { label: "Partners", value: "REVOLVE, Lulus, Saks Off Fifth" },
      { label: "So far", value: "**25%** less manual product work" },
    ],
    source: { label: "CFY seed announcement (2025)", href: "https://retailboss.co/shopping-stories-curated-for-you-ai/" },
  },
  email: "casaresmmercedes@gmail.com",
  links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/mercedescasares" }],

  hero: {
    title: "I untangle *complicated* products.",
    // The highlighted word cycles through these after the first one
    words: ["messy", "confusing", "cluttered", "overloaded"],
    supporting:
      "I studied **communication** and learned to **code**. Product design lets me use both to make **hard things easy to use**.",
  },

  obvious: {
    title: "Usability isn’t only about screens.",
    body: "A door you find without looking. A sign you read once. Good design works **without making you think**.",
    items: [
      { key: "door", label: "A door you find without looking" },
      { key: "sign", label: "A sign you read once" },
      { key: "steps", label: "Steps you just follow" },
      { key: "ui", label: "A button that says what it does" },
    ],
  },

  process: [
    { title: "Complex", body: "Start with the mess: **too many rules** and too many opinions." },
    { title: "Structure", body: "Find the **order** underneath. This part takes the longest." },
    { title: "Communicate", body: "Tell it like a story, with a **clear hierarchy**." },
    { title: "Simplify", body: "Cut what doesn’t help. Build it **with engineers**." },
    { title: "Obvious", body: "Ship something people **use without thinking**." },
  ],

  about: {
    title: "about me:",
    body: [
      "I studied **communication**, learned to write code and found product design in the middle. It’s where **storytelling, systems and technology** meet.",
      "I like the messy part, when there are too many rules and too many opinions. I work **closely with product and engineering** until the answer feels obvious.",
    ],
    // How I got here: each stage adds one layer to the next.
    // My story in five chapters, oldest to today. Each one hands a layer to the next.
    path: [
      { era: "Where it started", stage: "Communication", art: "talk", body: "Studied it, then worked in marketing. Learned to tell a story.", adds: "storytelling" },
      { era: "Going digital", stage: "Digital", art: "screen", body: "Wrote for the web and watched what people do on a screen.", adds: "clarity" },
      { era: "Learning to build", stage: "Development", art: "code", body: "Learned HTML and CSS/SASS and built interfaces myself.", adds: "feasibility" },
      { era: "Finding design", stage: "UX/UI", art: "wire", body: "Designed flows where words and screens work together.", adds: "structure" },
      { era: "Today", stage: "Product Design", art: "product", body: "Eden, then Settle, now Staff Designer at CFY. I use everything above.", adds: "product thinking", now: true },
    ],
    sum: ["storytelling", "design", "technology", "product thinking"],
    more: "Want the full story?",
  },
};

export type Site = typeof site;
