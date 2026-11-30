<img src="assets/icon.svg" width="64" height="64" alt="">

# portfolio

Personal website of Josia Gisiger, hosted with GitHub Pages:

- English: https://josiagisiger.github.io/portfolio/
- German: https://josiagisiger.github.io/portfolio/de/

Plain HTML and CSS, no build step. `index.html` is the English page and `de/index.html` the German one; both share `style.css`.
`assets/site.js` adds the small interactions (folding sections, timeline filter, scroll effects); the pages also work without it.
Each project has its own page: `projects/<name>/index.html` in English and `de/projekte/<name>/index.html` in German.
Keep both languages in sync when changing content, bump the `?v=` on the `style.css` links after changing the CSS, commit to the `dev` branch and open a pull request into `main`.
`main` is protected, so the live site only changes when a pull request is merged.

Icons are from [Tabler Icons](https://tabler.io/icons) (MIT License), bundled as a sprite in `assets/icons.svg`.
