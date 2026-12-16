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
      "CFY uses **AI** to help stores like REVOLVE and Saks OFF 5TH choose what to show each shopper. I design the tools behind it and the **design system** they’re built on.",
    facts: [
      { label: "Stage", value: "$8.3M seed (2025)" },
      { label: "Partners", value: "REVOLVE, Lulus, Saks OFF 5TH" },
      { label: "So far", value: "**25%** less manual product work" },
    ],
    source: { label: "CFY seed announcement (2025)", href: "https://retailboss.co/shopping-stories-curated-for-you-ai/" },
  },
  email: "casaresmmercedes@gmail.com",
  links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/mercedescasares" }],

  hero: {
    // Small line above the title: what I do and where. The name and company come in the intro below.
    eyebrow: "Product designer in Buenos Aires",
    title: "I untangle *crypto* products",
    // The word walks through real work (Ping, Eden, CFY) and stops on the last one
    words: ["workplace", "retail AI", "complicated"],
    supporting:
      "Hi, I’m Mercedes. I take products with too many rules and make them **easy to use**. Nobody reads the manual anyway.",
    // Revealed word by word on scroll, right after the hero
    messages: [
      "Hi, I’m Mercedes, Staff Product Designer at Curated For You.",
      "I take products with too many rules and make them **easy to use**.",
      "Nobody reads the manual anyway.",
    ],
  },

  obvious: {
    title: "Usability happens off screen too",
    body: "A door you find without looking. A sign you read once. Good design works **before you think about it**.",
    items: [
      { key: "door", label: "A door you find without looking" },
      { key: "sign", label: "A sign you read once" },
      { key: "steps", label: "Steps you just follow" },
      { key: "ui", label: "A button that says what it does" },
    ],
  },

  process: [
    { title: "Complex", body: "Start with the mess: **lots of rules** and lots of opinions." },
    { title: "Structure", body: "Find the **order** underneath. This part takes the longest." },
    { title: "Communicate", body: "Tell it like a story, with **the important part first**." },
    { title: "Simplify", body: "Keep only what helps. Build it **with engineers**." },
    { title: "Obvious", body: "Ship something people **just get**." },
  ],

  about: {
    title: "about me:",
    body: [
      "I studied **communication**, learned to write code and found product design in the middle. It’s where **storytelling, systems and technology** meet.",
      "I like the messy part, the one with lots of rules and even more opinions. I work **closely with product and engineering** until the answer feels obvious.",
    ],
    // How I got here: each stage adds one layer to the next.
    // My story in five chapters, oldest to today. Each one hands a layer to the next.
    path: [
      { era: "Where it started", stage: "Communication", art: "talk", body: "Studied it, then worked in marketing. Learned to tell a story.", adds: "storytelling" },
      { era: "Going digital", stage: "Digital", art: "screen", body: "Wrote for the web and watched what people do on a screen.", adds: "clarity" },
      { era: "Learning to build", stage: "Development", art: "code", body: "Learned HTML and CSS/SASS and built interfaces myself.", adds: "code" },
      { era: "Finding design", stage: "UX/UI", art: "wire", body: "Designed flows where words and screens work together.", adds: "structure" },
      { era: "Today", stage: "Product design", art: "product", body: "Eden, then Settle, now Staff Product Designer at CFY. I use everything above.", adds: "product thinking", now: true },
    ],
    sum: ["storytelling", "design", "technology", "product thinking"],
    more: "Want the full story?",
  },
};

export type Site = typeof site;
