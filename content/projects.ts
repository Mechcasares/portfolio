// Project + case study content.
//
// Copy and images come from Mercedes' own case study material. Sections are
// only included where there's something real to say. No forced sections,
// no invented metrics, no dashes in the copy.
// Company context comes from public sources, linked in `about.sources`.
// Wrap keywords in **double asterisks** to render them bold and highlighted.

export type Img = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** "contain" keeps the whole image visible on a neutral canvas (for cut-outs and composites). */
  fit?: "cover" | "contain";
};

export type Block =
  | { kind: "image"; image: Img; caption?: string; placement?: "full" | "bleed" | "inset-left" | "inset-right"; tape?: boolean }
  | { kind: "gallery"; images: Img[]; caption?: string }
  /** A large desktop shot with a phone overlapping its corner. */
  | { kind: "composite"; main: Img; overlay: Img; caption?: string }
  | { kind: "list"; items: { title: string; body: string }[] }
  | { kind: "quote"; text: string }
  | { kind: "facts"; items: { label: string; value: string }[] }
  | { kind: "stats"; items: { value: string; label: string }[]; note?: string }
  | { kind: "shipped"; items: string[] };

export type Section = {
  id: string;
  title: string;
  lead?: string;
  /** Phrase inside the lead that gets a red pen underline. */
  mark?: string;
  body?: string[];
  blocks?: Block[];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  year: string;
  role: string;
  company: string;
  tags: string[];
  layout: "feature" | "media-left" | "media-right";
  /** Handwritten note that appears on hover. */
  note: string;
  /** What I actually owned, in one line. */
  roleDetail: string;
  /** What I owned. */
  scope: string[];
  /** What made it hard, in one line. */
  complexity: string;
  /** How I thought about it, in one line. */
  approach: string;
  /** Real outcomes only. `value` is big, `label` explains it. */
  outcomes: { value: string; label: string }[];
  /** Small stickers (accelerator, stage…). */
  badges: string[];
  /** Public context about the company, shown as a strip in the case study. */
  about: {
    items: { label: string; value: string }[];
    sources: { label: string; href: string }[];
  };
  cover: Img;
  sections: Section[];
};

const ping = (name: string) => `/images/ping/${name}`;
const eden = (name: string) => `/images/eden/${name}`;

export const projects: Project[] = [
  {
    slug: "ping",
    index: "01",
    title: "Ping",
    category: "Fintech / Crypto",
    summary:
      "Most people don’t want to learn crypto. They want to get paid. So I designed **flows that feel like a regular bank**. Ping grew to **more than 20,000 users** moving **over $10 million a month**.",
    year: "2024 to 2026",
    role: "Product Designer",
    company: "Settle Network",
    tags: ["Product design", "Design systems", "Fintech", "Mobile and desktop"],
    layout: "feature",
    note: "20k+ users, $10M+ a month",
    roleDetail: "Designed the product end to end. Built the design system with a founder",
    complexity: "A lot of crypto rules, on three platforms",
    approach: "Step by step flows, banking patterns people know and one design system",
    scope: ["End to end product design", "Design system (co led)", "Brand to product identity", "Mobile, desktop and web"],
    outcomes: [
      { value: "20k+", label: "users" },
      { value: "$10M+", label: "moved each month" },
      { value: "6 mo", label: "to break even" },
    ],
    badges: ["Y Combinator S22"],
    about: {
      items: [
        { label: "What", value: "Global **digital bank** for contractors and freelancers" },
        { label: "Founded", value: "**2021** in Buenos Aires" },
        { label: "Backed by", value: "Y Combinator S22 and a **$15M** seed (2022)" },
        { label: "Reach", value: "Users in **16 countries** at seed" },
      ],
      sources: [
        { label: "Ping on Y Combinator", href: "https://www.ycombinator.com/companies/ping" },
        { label: "Seed round, Business Wire (2022)", href: "https://www.businesswire.com/news/home/20221109005365/en/Ping-Raises-$15M-Seed-Round-to-Expand-Payment-Platform-For-Freelancers-and-the-Gig-Economy" },
        { label: "Settle Network", href: "https://www.settlenetwork.com/" },
      ],
    },
    cover: { src: ping("cover.png"), alt: "Ping overview: mission, key metrics, logo, typography, colors and the mobile wallet", width: 1920, height: 1080, fit: "contain" },
    sections: [
      {
        id: "context",
        title: "Context",
        lead: "Ping wanted crypto to feel like a regular bank account.",
        mark: "bank account",
        body: [
          "Ping is Settle’s payments app. Freelancers and contractors in **Latin America** use one account to **send, receive and manage money** in regular currency and crypto.",
          "I joined as Product Designer and owned the experience **end to end** on mobile, desktop and web.",
        ],
        blocks: [
          {
            kind: "image",
            image: { src: ping("wallets-dashboard.png"), alt: "Ping wallets screen with the total balance and a list of regular and stablecoin wallets", width: 883, height: 568, fit: "contain" },
            caption: "regular money and stablecoins in one view",
            placement: "inset-right",
            tape: true,
          },
        ],
      },
      {
        id: "problem",
        title: "Problem",
        lead: "For most people, crypto still feels too technical.",
        mark: "too technical",
        body: [
          "Wallets, networks, conversions and fees come with **a lot of rules to learn**. Sending an invoice or getting paid had to feel **easy and safe**, because it’s real money.",
        ],
      },
      {
        id: "complexity",
        title: "Complexity",
        lead: "Simple on the surface, complex underneath.",
        mark: "complex underneath",
        body: [
          "We had to make it simple **without hiding the details**. People still needed to see what they were sending, how and what the other person would get.",
          "We also started from a brandbook. It had to become a **product identity** that worked on **three platforms**.",
          "I joined knowing about as much crypto as our users. That turned out to be **my best research tool**. I learned how wallets differ, how networks work and what other payment apps do well.",
        ],
      },
      {
        id: "thinking",
        title: "Thinking",
        lead: "Guide people through anything new, one step at a time.",
        mark: "one step at a time",
        blocks: [
          {
            kind: "list",
            items: [
              {
                title: "Guided flows",
                body: "I split invoices, payments and currency conversion into small steps, so people only made **one simple choice** at a time.",
              },
              {
                title: "Money at a glance",
                body: "Balances and activity had to be **easy to read right away**, even for someone new to crypto.",
              },
              {
                title: "Speed and reliability",
                body: "We designed for **speed and reliability** from the first screen.",
              },
            ],
          },
        ],
      },
      {
        id: "design",
        title: "Design",
        lead: "Familiar patterns for a new kind of money.",
        body: [
          "Invoices, activity, buy, sell, deposit, withdraw and swap share **one structure**. The balance is always on screen. Confirmations say exactly **what you sent, to who and how much**.",
          "I led the **design system** with one of the founders. We turned the brandbook into layouts and screens that help people get things done.",
        ],
        blocks: [
          {
            kind: "image",
            image: { src: ping("invoice-sent-clean.png"), alt: "Ping confirmation screen saying the invoice was sent, with the invoice number, client email and amount", width: 924, height: 704, fit: "contain" },
            caption: "what you sent, to who and how much",
          },
          {
            kind: "image",
            image: { src: ping("brand-hero.png"), alt: "Ping brand banner with the logo", width: 1216, height: 516 },
          },
          {
            kind: "gallery",
            images: [
              { src: ping("icon-sheet.webp"), alt: "The Ping icon set", width: 962, height: 1038 },
              { src: ping("color-palette.webp"), alt: "The Ping color palette", width: 1236, height: 1241 },
            ],
            caption: "icons and colors live in the system",
          },
        ],
      },
      {
        id: "result",
        title: "Result",
        lead: "One platform and one system, ready to launch on mobile, desktop and web.",
        mark: "one system",
        body: [
          "Moving money between regular currency and crypto felt **simple and familiar**. And the product did **better than we expected**.",
        ],
        blocks: [
          {
            kind: "stats",
            items: [
              { value: "20,000+", label: "Users" },
              { value: "$10M+", label: "Moved each month" },
              { value: "6 months", label: "To break even" },
            ],
          },
          {
            kind: "composite",
            main: { src: ping("wallets-dashboard.png"), alt: "Ping wallets screen on desktop", width: 883, height: 568 },
            overlay: { src: ping("mobile-wallet.png"), alt: "Ping wallet on a phone, showing the balance", width: 375, height: 740 },
            caption: "same system on desktop and mobile",
          },
          {
            kind: "quote",
            text: "I loved learning that world and making it easier for the people who use it.",
          },
        ],
      },
    ],
  },
  {
    slug: "eden",
    index: "02",
    title: "Eden",
    category: "B2B SaaS / Workplace",
    summary:
      "Hybrid offices paid for a platform and still ran on spreadsheets. I gave each task **its own flow** and rebuilt the navigation. **Adoption went up.**",
    year: "2023",
    role: "Product Designer",
    company: "Eden",
    tags: ["Product design", "B2B SaaS", "UX/UI", "Information architecture"],
    layout: "media-right",
    note: "adoption went up",
    roleDetail: "Product Designer on the office management redesign",
    complexity: "Three tasks squeezed into one form. Navigation that slowed admins down",
    approach: "One flow per task, a new dashboard and clearer specs for engineers",
    scope: ["Office management redesign", "Dashboard architecture and navigation", "Desk and room booking flows", "Design to dev documentation"],
    outcomes: [
      { value: "↑", label: "more teams using it" },
      { value: "↓", label: "less time on admin" },
      { value: "3", label: "features shipped" },
    ],
    badges: ["Y Combinator S15"],
    about: {
      items: [
        { label: "What", value: "Workplace platform for **hybrid offices**" },
        { label: "Founded", value: "**2015** in San Francisco" },
        { label: "Backed by", value: "Y Combinator S15 and a **$25M** Series B (2019)" },
        { label: "Products", value: "Desks, rooms, visitors, tickets and deliveries" },
      ],
      sources: [
        { label: "Eden on Y Combinator", href: "https://www.ycombinator.com/companies/eden" },
        { label: "Series B, Business Wire (2019)", href: "https://www.businesswire.com/news/home/20191119005244/en/Eden-Announces-25M-Series-Led-Reshape" },
        { label: "Eden products", href: "https://www.edenworkplace.com/products" },
      ],
    },
    cover: { src: eden("cover.png"), alt: "Eden overview: mission, office tools, logo, typography, colors and the workplace app home", width: 1920, height: 1080, fit: "contain" },
    sections: [
      {
        id: "context",
        title: "Context",
        lead: "Hybrid offices were running on spreadsheets and Slack threads.",
        mark: "spreadsheets and Slack threads",
        body: [
          "Eden is a workplace platform for **hybrid offices**: desk booking, meeting rooms, visitor access, internal ticketing and deliveries.",
          "I worked on the **office management redesign**. The goal was to get more teams **using the platform**.",
        ],
        blocks: [
          {
            kind: "image",
            image: { src: eden("home-dashboard.png"), alt: "Eden home screen on desktop and mobile, with today’s desks, rooms, visitors and tickets", width: 814, height: 740, fit: "contain" },
            caption: "today at a glance: desks, rooms, visitors, tickets",
            placement: "inset-left",
            tape: true,
          },
        ],
      },
      {
        id: "problem",
        title: "Problem",
        lead: "When the tool didn’t fit, people found workarounds.",
        mark: "found workarounds",
        body: [
          "Users and the team kept raising the same issue. Hybrid schedules created new needs **the product had to catch up with**. **Adoption stalled.**",
        ],
      },
      {
        id: "complexity",
        title: "Complexity",
        lead: "One generic form did the work of three.",
        mark: "did the work of three",
        body: [
          "Desk booking, room booking and visitor access each needed **their own flow**. The dashboard and navigation also slowed people down. Admins spent more time **looking for the right screen** than running their office.",
        ],
        blocks: [
          {
            kind: "gallery",
            images: [
              { src: eden("room-reservation.png"), alt: "Eden room booking flow", width: 452, height: 512, fit: "contain" },
              { src: eden("visitor-management.png"), alt: "Eden visitor check in screen", width: 592, height: 478, fit: "contain" },
            ],
            caption: "one flow for each task",
          },
        ],
      },
      {
        id: "thinking",
        title: "Thinking",
        lead: "Give each task its own flow, then rebuild the structure around it.",
        mark: "its own flow",
        body: [
          "Start with what people do most, **desk and room booking**. Make each one obvious. Then fix the **dashboard and navigation** so admins land in the right place.",
        ],
      },
      {
        id: "design",
        title: "Design",
        lead: "Features moved from design to code faster.",
        mark: "design to code faster",
        body: [
          "I also pushed for better **collaboration and documentation** between design and engineering, so engineers had answers before they asked and features **shipped faster**.",
        ],
      },
      {
        id: "result",
        title: "Result",
        lead: "More teams used the platform and spent less time on daily office work.",
        body: [
          "The redesign **increased adoption**. The new dashboard and navigation **saved time** for the people using it every day.",
        ],
        blocks: [
          { kind: "shipped", items: ["Internal ticketing", "Desk booking", "Deliveries"] },
          {
            kind: "gallery",
            images: [
              { src: eden("internal-ticketing.png"), alt: "Eden internal ticketing screen", width: 656, height: 491, fit: "contain" },
              { src: eden("desk-booking.png"), alt: "Eden desk booking screen", width: 560, height: 520, fit: "contain" },
              { src: eden("deliveries.png"), alt: "Eden deliveries screen", width: 518, height: 520, fit: "contain" },
            ],
          },
        ],
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
