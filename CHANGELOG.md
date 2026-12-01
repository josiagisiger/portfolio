# Changelog

From 2.0.0 on, [release-please](https://github.com/googleapis/release-please) writes this file from the commit titles on `main`.

## [2.3.0](https://github.com/josiagisiger/portfolio/compare/v2.2.0...v2.3.0) (2026-12-01)


### Features

* **home:** add a free-time page about Cevi, the fire brigade and other hobbies ([#31](https://github.com/josiagisiger/portfolio/issues/31)) ([56afbcb](https://github.com/josiagisiger/portfolio/commit/56afbcb143a561826de5bdf1541c46dedea393c4))

## [2.2.0](https://github.com/josiagisiger/portfolio/compare/v2.1.1...v2.2.0) (2026-12-01)


### Features

* **design:** set headings in IBM Plex Mono instead of Source Serif 4 ([#26](https://github.com/josiagisiger/portfolio/issues/26)) ([0ae0ab9](https://github.com/josiagisiger/portfolio/commit/0ae0ab99f2fb9414b33e3a47eb870f94899ffd5f))


### Bug Fixes

* **design:** give the favicon a hashed address so browsers drop the old JG icon ([#25](https://github.com/josiagisiger/portfolio/issues/25)) ([73249b9](https://github.com/josiagisiger/portfolio/commit/73249b9f07b18b7b4b72c9b0ca04a60f8cabe8c6))
* **home:** leave the apprenticeship out of the overview ([#19](https://github.com/josiagisiger/portfolio/issues/19)) ([717b0dd](https://github.com/josiagisiger/portfolio/commit/717b0dd15fb53c7b3ace7a635cfab1c7b30ce592))


### Documentation

* drop the structure and local build sections from the README ([#27](https://github.com/josiagisiger/portfolio/issues/27)) ([2e8b1c1](https://github.com/josiagisiger/portfolio/commit/2e8b1c162a3026ad4167756a03d0d6afa68382d0))

## [2.1.1](https://github.com/josiagisiger/portfolio/compare/v2.1.0...v2.1.1) (2026-12-01)


### Documentation

* drop the screenshots and the apprenticeship from the README ([#20](https://github.com/josiagisiger/portfolio/issues/20)) ([185ce47](https://github.com/josiagisiger/portfolio/commit/185ce474e8e2f235f818e9775b2de02f725add00))


### Build and CI

* approve the held checks on the bot's pull requests instead of dispatching them ([#21](https://github.com/josiagisiger/portfolio/issues/21)) ([1ff20b2](https://github.com/josiagisiger/portfolio/commit/1ff20b23a548147d086253f494748460b89369e2))

## [2.1.0](https://github.com/josiagisiger/portfolio/compare/v2.0.0...v2.1.0) (2026-12-01)


### Features

* **legal:** add an imprint with disclaimer, copyright and privacy notes ([#9](https://github.com/josiagisiger/portfolio/issues/9)) ([2b2c158](https://github.com/josiagisiger/portfolio/commit/2b2c1583b61d4a1bef9ffc412a152137798c77af))


### Bug Fixes

* **a11y:** label the language switch as a group and let axe read the status badges ([#14](https://github.com/josiagisiger/portfolio/issues/14)) ([50e5cf1](https://github.com/josiagisiger/portfolio/commit/50e5cf145a56ad1a1b4651bb8c9004fdbae557c8))


### Documentation

* drop the plugins that need an MCP sign-in from CLAUDE.md ([#11](https://github.com/josiagisiger/portfolio/issues/11)) ([5edba51](https://github.com/josiagisiger/portfolio/commit/5edba51724f584111a0305289f74a9810ce3dcfe))
* rework the README into a project overview with screenshots and badges ([#16](https://github.com/josiagisiger/portfolio/issues/16)) ([847eb62](https://github.com/josiagisiger/portfolio/commit/847eb62c22e0622bf9f1cabfb374a9cfc5d5273a))


### Build and CI

* check every page for accessibility with pa11y-ci and axe ([#15](https://github.com/josiagisiger/portfolio/issues/15)) ([7dc0857](https://github.com/josiagisiger/portfolio/commit/7dc0857d6d17fa4dea4f0af9889b524f607781af))
* **deps:** bump the actions group with 4 updates ([#5](https://github.com/josiagisiger/portfolio/issues/5)) ([63a3556](https://github.com/josiagisiger/portfolio/commit/63a3556af72a39d55913cfef22ad521b269c5038))
* list every kind of change in the release notes and release in bundles ([#13](https://github.com/josiagisiger/portfolio/issues/13)) ([69092f5](https://github.com/josiagisiger/portfolio/commit/69092f555ea790300bf920889a027e8317eaa366))
* read the release pull request with jq so the release job no longer fails ([#7](https://github.com/josiagisiger/portfolio/issues/7)) ([02494ed](https://github.com/josiagisiger/portfolio/commit/02494ed8eac2058f144102c275413db3e77e0a19))

## [2.0.0](https://github.com/josiagisiger/portfolio/compare/v1.0.0...v2.0.0)

### Features

* rebuilt with Astro and TypeScript: project pages are MDX files in a typed content collection, the texts of both languages must fill one type, and fonts and icons are self-hosted
* GitHub Actions type-check, build and link-check every pull request and deploy `main` to GitHub Pages
* conventional pull request titles, releases with release-please and weekly dependency updates with Dependabot

## 1.0.0

The first published version: hand-written HTML and CSS in English and German, with work, projects, certificates, timeline and contact.
