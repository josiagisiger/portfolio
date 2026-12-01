export const locales = ['en', 'de'] as const;
export type Locale = (typeof locales)[number];

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Absolute path inside the site, including the /portfolio/ base. */
export const href = (path = '') => base + path.replace(/^\//, '');

export const homePath = (lang: Locale) => (lang === 'en' ? '' : 'de/');

/** English project pages live under /projects/, German ones under /de/projekte/. */
export const projectPath = (lang: Locale, slug: string) =>
  lang === 'en' ? `projects/${slug}/` : `de/projekte/${slug}/`;

/** Hobbies and free time, one page per language. */
export const freeTimePath = (lang: Locale) => (lang === 'en' ? 'free-time/' : 'de/freizeit/');

/** Imprint, disclaimer and privacy, one page per language. */
export const legalPath = (lang: Locale) => (lang === 'en' ? 'imprint/' : 'de/impressum/');

/** Content collection ids look like "en/immich". */
export const splitId = (id: string) => {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Locale, slug: rest.join('/') };
};
