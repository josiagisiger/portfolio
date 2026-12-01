<img src=".github/assets/icon.svg" width="64" height="64" alt="">

# portfolio

Personal website of Josia Gisiger, hosted with GitHub Pages:

- English: https://josiagisiger.github.io/portfolio/
- German: https://josiagisiger.github.io/portfolio/de/

## Stack

- [Astro](https://astro.build) with TypeScript in strict mode. The output is plain static HTML and CSS, plus one small script.
- Project pages are MDX files in a content collection; their frontmatter is checked against a schema (`src/content.config.ts`).
- All other text lives in typed data files (`src/data/en.ts`, `src/data/de.ts`). Both must fill the same `SiteContent` type, so a missing translation fails the type check.
- Fonts are self-hosted through Fontsource, icons come from [Tabler Icons](https://tabler.io/icons) (MIT License) as a sprite in `public/assets/icons.svg`.
- A GitHub Actions workflow (`.github/workflows/deploy.yml`) type-checks, builds, link-checks and accessibility-checks every pull request, and deploys `main` to GitHub Pages.
- Pull request titles are [conventional commits](https://www.conventionalcommits.org/). [release-please](https://github.com/googleapis/release-please) turns them into versions, [release notes](CHANGELOG.md) and GitHub releases. Dependabot keeps the dependencies current.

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
```

## Working on it

```sh
npm install
npm run dev          # local server at http://localhost:4321/portfolio/
npm run check        # TypeScript and Astro diagnostics
npm run build        # static site in dist/
npm run test:links   # every internal link and anchor in dist/
npm run test:a11y    # every page through pa11y-ci and axe (WCAG 2 AA)
```

Changes go through pull requests into `dev`, titled like `feat(projects): add the code move page`. A release merges `dev` into `main` as `chore: release dev into main`, and only that changes the live site.
[CONTRIBUTING.md](CONTRIBUTING.md) explains the branches, the title types and how releases are made.
