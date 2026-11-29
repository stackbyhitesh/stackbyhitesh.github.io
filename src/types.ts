/** Shared types for the content in `src/data.ts`. */
import type { IconName } from './components/icons';

export interface Profile {
  name: string;
  location: string;
  hometown: string;
  email: string;
  phone: string;
  tel: string;
  whatsapp: string;
  linkedin: string;
  /** Path to the resume PDF in the public folder. Leave empty to hide every resume button. */
  resume: string;
  /** Optional. Leave empty to hide. */
  github: string;
  /** Optional booking link. Leave empty to hide. */
  calendar: string;
  /** Short availability line with a pulsing dot in the hero. Leave empty to hide. */
  status: string;
}

/** A pair of strings, for example [title, description]. */
export type Pair = readonly [string, string];

export interface Service {
  icon: string;
  title: string;
  text: string;
  result: string;
}

export interface Stat {
  n: number;
  s: string;
  label: string;
  /** Short caption used in the headline strip under the hero. */
  short: string;
}

export interface HeroCopy {
  badge: string;
  /** One entry per line. */
  headline: [string, string];
  /** The word inside `headline` that is shown in the accent colour. */
  accent: string;
  roles: string;
  lede: string;
}


export interface JobResult {
  /** Big number or word, for example "−18%" */
  value: string;
  /** Plain-language label, for example "faster API responses" */
  label: string;
}

export interface Job {
  company: string;
  role: string;
  /** Short extra line, for example "Fintech · 110M+ users" */
  meta?: string;
  /** Dates as shown on the card, for example "Nov 2025 – Present" */
  period: string;
  /** "YYYY-MM". Used for the career chart and the duration. */
  start: string;
  /** "YYYY-MM". Leave out for the current job. */
  end?: string;
  now?: boolean;
  /** One plain-language sentence that explains the role. */
  summary: string;
  /** The headline results, shown as big numbers. */
  results: JobResult[];
  /** Details, shown when "What I did" is opened. */
  points: string[];
  tags: string[];
}

/** Which small diagram is drawn on a project card. See components/ProjectVisual.tsx. */
export type ProjectVisualKind = 'caching' | 'virtual-list' | 'microfrontends' | 'crm' | 'offline' | 'payments' | 'rbac';

export interface Project {
  /** Short id, used for the link to this project (#project-<slug>). */
  slug: string;
  title: string;
  /** One or two sentences: what it is. */
  text: string;
  /** Employer name(s) exactly as in `jobs`, so the matching logo is shown. */
  companies: string[];
  /** For example "Nov 2025 – Present". */
  period: string;
  /** The headline result, for example "−18%". */
  big: string;
  /** What the headline result measures, for example "average API response time". */
  bigLabel: string;
  visual: ProjectVisualKind;
  /** The three parts shown under "How it came together". */
  challenge: string;
  approach: string;
  outcome: string;
  tags: string[];
  /** Used by the filter buttons in the Projects section. A project can be in several categories. */
  categories: string[];
}

export interface Degree {
  /** Full name, for example "Master of Science". */
  degree: string;
  /** Short form, for example "MSc". */
  abbr: string;
  field: string;
  /** College or school, when it differs from the university. */
  college?: string;
  university: string;
  startYear: number;
  endYear: number;
}

export interface Step {
  title: string;
  /** One sentence: what this stage is for. */
  text: string;
  /** Name of an icon from components/icons.tsx. */
  icon: IconName;
  /** What I actually do in this stage. */
  does: string[];
  /** One number from my work that shows this stage in practice. */
  proof: { value: string; label: string; where: string };
}

export interface SkillGroup {
  title: string;
  tags: string[];
}

export interface Achievement {
  /** File name (without extension) of the image in src/assets/achievements. */
  slug: string;
  title: string;
  note: string;
  /** Optional exact file name in src/assets/achievements (for example 'IMG_1234.jpg') if it does not follow the naming rule. */
  file?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export type Theme = 'dark' | 'light';
