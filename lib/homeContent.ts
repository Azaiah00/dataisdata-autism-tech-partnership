// All copy + data for the home-page narrative scenes lives here, so the scene
// components stay focused on motion/layout. Edit numbers and captions in one
// place. Sources are the partnership brief (autism employment + Virginia).

// SCENE 1 — THE STAKES. Four gut-punch stats counted up one at a time.
// `display` is used for the non-numeric "1 in 31" stat.
export type Stake = {
  num: number;
  caption: string;
  prefix?: string;
  suffix?: string;
  display?: string;
};

export const STAKES: Stake[] = [
  {
    num: 85,
    suffix: "%",
    caption:
      "of autistic adults are unemployed or underemployed — even college graduates.",
  },
  {
    num: 40,
    suffix: "%",
    caption:
      "lower pay than non-disabled peers — the largest wage gap of any disability group.",
  },
  {
    num: 36,
    suffix: "%",
    caption: "of autistic graduates find full-time work within 15 months.",
  },
  {
    num: 31,
    prefix: "1 in ",
    display: "1 in 31",
    caption: "U.S. children identified with autism — the future workforce.",
  },
] as const;

export const STAKES_CLOSER =
  "The mismatch is the opportunity. The company that builds the bridge in Virginia owns the pipeline.";

// SCENE 2 — PROVEN, NOT THEORETICAL. Horizontal card track of existing programs.
export const PROVEN = [
  {
    company: "SAP",
    program: "Autism at Work",
    points: [
      "90%+ retention",
      "Since 2013 · 12 countries",
      "~150 people placed",
      "Goal: 1% of workforce",
    ],
  },
  {
    company: "Microsoft",
    program: "Neurodiversity Hiring Program",
    points: [
      "Running since 2015",
      "Founded the Neurodiversity @ Work Roundtable",
      "Reworked the interview model",
    ],
  },
  {
    company: "CAI",
    program: "Neurodiverse Solutions",
    points: [
      "Hundreds placed since 2013",
      "Fortune 1000 clients",
      "Dedicated on-site support teams",
    ],
  },
  {
    company: "Auticon & Aspiritech",
    program: "Specialist consultancies",
    points: [
      "Autistic engineers, QA & data",
      "Billing at market rate",
      "Proof the work sells",
    ],
  },
] as const;

export const PROVEN_CLOSER =
  "Every program is national or coastal. No one has built the VIRGINIA engine. That's the opening.";

// SCENE 3 — THE MODEL. The Innovation-as-a-Service flow as a 4-step path.
export const MODEL_STEPS = [
  { n: 1, k: "Discover & Design", v: "Map demand and co-design the engine with partners." },
  { n: 2, k: "Source & Train", v: "Find neurodiverse talent and build job-ready skills." },
  { n: 3, k: "Place & Support", v: "Match into gov + private IT roles, with ongoing support." },
  { n: 4, k: "Scale & Fund", v: "Stack funding and grow the pipeline statewide." },
] as const;

export const MODEL_SUBHEAD =
  "DataIsData's Innovation-as-a-Service model, applied to a neurodiverse tech workforce.";
export const MODEL_TAGLINE =
  "We don't run a job board. We architect the engine — and hand you the keys.";

// SCENE 4 — WHAT PARTNERS GET. Four pillars. `icon` maps to a lucide name in
// the component (kept here as a string to avoid importing React into data).
export const PILLARS = [
  { icon: "bot", k: "AI-powered support tools", v: "Assistive tech that helps talent thrive on the job." },
  { icon: "grad", k: "Training & internship pipeline", v: "A repeatable path from raw skill to real placement." },
  { icon: "briefcase", k: "Workforce placement", v: "Government and private IT roles, filled and supported." },
  { icon: "handshake", k: "Corporate & public partnerships", v: "Funders, agencies, and employers aligned on one engine." },
] as const;

// SCENE 5 — THE VIRGINIA ADVANTAGE. Three corridors (x/y are % on the map),
// plus supporting cards and the stackable-funding note.
export const CORRIDORS = [
  { name: "Northern Virginia", x: 74, y: 16 },
  { name: "Richmond", x: 46, y: 52 },
  { name: "Virginia Beach", x: 82, y: 82 },
] as const;

export const VIRGINIA_CARDS = [
  {
    k: "Three tech corridors",
    v: "Richmond, Northern Virginia, and Virginia Beach — talent and employers, already clustered.",
  },
  {
    k: "Public-sector demand",
    v: "State and local government plus federal contractors need IT talent now.",
  },
  {
    k: "Existing ecosystem",
    v: "VA DARS Autism & Customized Employment, 85+ Employment Service Organizations, Commonwealth Autism, and the VCU-affiliated Virginia Autism Resource Center.",
  },
] as const;

export const VIRGINIA_NOTE =
  "Stackable funding: corporate + per-placement + state / DARS + federal.";

// SCENE 6 — WHY DATAISDATA. Tony Wood bio, revealed line-by-line, + pull-quote.
export const TONY_BIO = [
  "Tony Wood — former IBM Enterprise Architect.",
  "Designed the first web-enabled ATM.",
  "Created Cabinet-level positions inside state government.",
  "Headquartered in Chesterfield, in the Richmond corridor.",
] as const;

export const PULL_QUOTE =
  "A highly sought-after, exclusive organization that industry power players come to when reaching for the next big win.";

// SCENE 7 — THE CALL. Climactic three-beat reveal, then the founding CTA.
export const CALL_LINES = [
  "Virginia's neurodiverse talent is ready.",
  "The funding is on the table.",
  "The connector is here.",
] as const;
