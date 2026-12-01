<div align="center">

<img src=".github/assets/icon.svg" width="72" height="72" alt="">

# Josia Gisiger

Personal website of a system engineer in Zurich, trained as ICT-Fachmann EFZ.<br>
Work, projects, certificates and a timeline, in English and German.

**[Open the site](https://josiagisiger.github.io/portfolio/)** · [Deutsch](https://josiagisiger.github.io/portfolio/de/) · [Releases](https://github.com/josiagisiger/portfolio/releases) · [Changelog](CHANGELOG.md)

[![Build and deploy](https://github.com/josiagisiger/portfolio/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/josiagisiger/portfolio/actions/workflows/deploy.yml)
[![Latest release](https://img.shields.io/github/v/release/josiagisiger/portfolio?color=2f6f86&label=release)](https://github.com/josiagisiger/portfolio/releases/latest)
[![Astro 7](https://img.shields.io/badge/Astro-7-2f6f86?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript, strict](https://img.shields.io/badge/TypeScript-strict-2f6f86?logo=typescript&logoColor=white)](tsconfig.json)
[![WCAG 2 AA, checked with axe](https://img.shields.io/badge/WCAG_2_AA-checked_with_axe-2f6f86)](scripts/check-a11y.mjs)
[![Conventional Commits](https://img.shields.io/badge/commits-conventional-2f6f86?logo=conventionalcommits&logoColor=white)](CONTRIBUTING.md)

<br>

<img src=".github/assets/home.webp" alt="The home page: the name, the current role and the facts at a glance next to it" width="880">

</div>

## On the site

<table>
  <tr>
    <td><img src=".github/assets/project.webp" alt="A project page: moving private code to GitLab or Codeberg, with status and facts" width="600"></td>
    <td><img src=".github/assets/phone.webp" alt="The home page on a phone" width="230"></td>
  </tr>
</table>

- **Work and training**: the current role, the apprenticeship, schools and certificates, with details that fold open.
- **Projects**, most with a page of their own: the Cloud-native Bootcamp, a self-hosted Immich server, the conveniat27 website and app, and the evaluation of GitLab and Codeberg.
- **A timeline** of work, school, free time and military service that filters by kind.
- **English and German** throughout. The language switch keeps the section you are reading.
- **No cookies and no tracking.** Fonts and icons come with the site, nothing loads from other servers. Details in the [imprint](https://josiagisiger.github.io/portfolio/imprint/).

## How it is built

| | |
| --- | --- |
| Framework | [Astro](https://astro.build) 7 with TypeScript in strict mode. The output is static HTML and CSS plus one small script. |
| Content | Project pages are MDX files in a typed content collection (`src/content.config.ts`). All other text lives in `src/data/en.ts` and `src/data/de.ts`, which must fill the same `SiteContent` type, so a missing translation fails the type check. |
| Assets | IBM Plex Sans and Source Serif 4, self-hosted through Fontsource. Icons from [Tabler Icons](https://tabler.io/icons) in one SVG sprite. |
| Hosting | GitHub Pages, deployed by GitHub Actions from `main`. |

## How changes get in

Every change goes through a pull request into `dev`, and it only merges when three checks pass:

- **Check and build**: the type check, the build, and every internal link and anchor.
- **Accessibility**: every page through [pa11y-ci](https://github.com/pa11y/pa11y-ci) with the axe rules, WCAG 2 AA.
- **Conventional PR title**: `feat(projects): …`, `fix: …` and so on.

`dev` goes to `main` in bundles of several changes. [release-please](https://github.com/googleapis/release-please) turns the titles into versions, [release notes](CHANGELOG.md) and [GitHub releases](https://github.com/josiagisiger/portfolio/releases), and Dependabot keeps the dependencies current. [CONTRIBUTING.md](CONTRIBUTING.md) has the details.

## Structure

```
src/
  content/projects/{en,de}/*.mdx   project pages and project cards
  content/legal/{en,de}.md         imprint, disclaimer and privacy
  data/{en,de}.ts                  texts of the home page
  components/                      sections, cards and MDX components
  layouts/Base.astro               page frame: head, header, footer
  plugins/rehype.ts                turns ## headings into two-column sections, opens external links in a new tab
  scripts/site.ts                  folding sections, timeline filter, scroll effects
  styles/global.css
scripts/                           link and accessibility checks
```

## Run it locally

```sh
npm install
npm run dev          # local server at http://localhost:4321/portfolio/
npm run check        # TypeScript and Astro diagnostics
npm run build        # static site in dist/
npm run test:links   # every internal link and anchor in dist/
npm run test:a11y    # every page through pa11y-ci and axe (WCAG 2 AA)
```

## Rights

The texts, images, design and code belong to Josia Gisiger. The source is public so it can be read, not licensed for reuse. Tabler Icons (MIT) and the two fonts (SIL Open Font License 1.1) keep their own licences. The [imprint](https://josiagisiger.github.io/portfolio/imprint/) has the rest.
