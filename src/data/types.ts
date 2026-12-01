import type { IconName } from '../icons';

// Strings may contain inline HTML (<em>, <strong>, <a>); they are written by hand, never user input.
export type Html = string;
export type Kind = 'work' | 'school' | 'free' | 'mil';

export interface Row {
  when: string;
  title: string;
  where: string;
  text: Html;
  honours?: Html[];
}

export interface Certificate {
  name: string;
  meta: string;
  body: Html[];
  link?: { href: string; label: string };
}

/** One hobby on the free-time page. */
export interface Hobby {
  title: string;
  icon: IconName;
  /** Short line under the title: since when, or what kind. */
  meta: string;
  body: Html[];
  link?: { href: string; label: string };
}

export interface TimelineItem {
  when: string;
  kind: Kind;
  title?: string;
  where?: string;
  text: Html;
  list?: string[];
}

/** Every text on the home page and in the page frame. Both languages must fill all of it. */
export interface SiteContent {
  meta: { title: string; description: string };
  nav: { label: string; language: string; work: string; projects: string; certificates: string; timeline: string; contact: string };
  hero: {
    subtitle: string;
    email: string;
    github: string;
    /** Use {age} in a value to insert the current age. */
    glance: { label: string; value: Html }[];
  };
  work: { title: string; intro: string; items: Row[] };
  projects: { title: string; groups: Record<'school' | 'free', string>; quickLook: string; readMore: string };
  setup: { title: string; paragraphs: Html[] };
  certificates: { title: string; intro: string; openAll: string; closeAll: string; items: Certificate[] };
  schools: { title: string; intro: string; items: Row[] };
  skills: { title: string; groups: { title: string; icon: IconName; items: string[] }[] };
  outside: {
    title: string;
    items: { title: string; icon: IconName; since: string; text: Html }[];
    /** The other hobbies in one paragraph, under the items. */
    also: Html;
    more: string;
  };
  timeline: {
    title: string;
    intro: string;
    filterLabel: string;
    all: string;
    kinds: Record<Kind, string>;
    upcomingLabel: string;
    upcoming: TimelineItem[];
    pastLabel: string;
    past: TimelineItem[];
  };
  contact: { title: string; lead: string; email: string; linkedin: string };
  footer: { source: string; builtWith: string; imprint: string };
  projectPage: { back: string; next: string; status: string; kinds: Record<'school' | 'free', string> };
  legalPage: { back: string };
  freeTime: { title: string; description: string; subtitle: string; back: string; items: Hobby[] };
  notFound: { title: string; text: string; home: string };
}
