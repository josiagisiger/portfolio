# Contributing

A personal site, run like a team project: every change goes through a pull request, and the history says what changed in a form that tools can read.

## Branches

- `main` is what is live. Every merge into it deploys the site to GitHub Pages.
- `dev` collects the changes for the next release.
- Work happens on short branches off `dev`, named after the change: `feat/code-move-page`, `fix/footer-link`, `docs/readme`.

Rulesets protect `main` and `dev` alike: no direct pushes, no force pushes, no deleting, and a pull request merges only when `Check and build`, `Accessibility` and `Conventional PR title` are green.

## Pull request titles

Every pull request title is a [conventional commit](https://www.conventionalcommits.org/), `type(scope): summary`, in plain language:

```
feat(projects): add the code move evaluation
fix(i18n): German dates in the timeline
chore(deps): bump astro from 7.4.13 to 7.5.0
```

| Type | For | Release |
| --- | --- | --- |
| `feat` | something new on the site: a project, a section, an interaction | minor |
| `fix` | something that was wrong: a typo, a broken link, a layout bug | patch |
| `perf` | the same site, faster | patch |
| `revert` | undoing an earlier change | patch |
| `chore(deps)` | dependency updates, usually from Dependabot | patch |
| `docs`, `ci`, `build`, `refactor`, `style`, `test` | documentation, tooling and code that visitors do not see | patch, listed in the release notes |
| `chore` | housekeeping, such as release and merge-back commits | none, not listed |

A `!` after the type or scope, as in `feat!:`, marks a breaking change and raises the major version. Scopes in use: `home`, `projects`, `i18n`, `design`, `deps`.

The `PR title` workflow checks every title and fails the pull request if it does not fit.

## Merging

- A pull request into `dev` is squash-merged, so its title becomes the one commit on `dev`.
- A release merges `dev` into `main` with a merge commit, never squashed, under the title `chore: release dev into main`. Into `main`, the title check accepts nothing but `chore`, and the ruleset allows nothing but merge commits.

## Releases

A release bundles several changes. `dev` collects pull requests, and it goes to `main` as `chore: release dev into main` once it holds a set worth shipping together, never after each pull request on its own.

[release-please](https://github.com/googleapis/release-please) keeps one release pull request open against `main`, titled `chore(main): release x.y.z`. It takes the version from the titles since the last release and writes [CHANGELOG.md](CHANGELOG.md). Every merge into `main` adds to that same pull request, so a version gathers everything since the last one. Merging it tags the release and publishes it on GitHub, with all of those changes in the notes. A pull request then merges `main` back into `dev` on its own, so `dev` carries the new version too.

Never change the version in `package.json` by hand.

## Dependencies

Dependabot opens pull requests against `dev` once a week: `chore(deps)` for npm packages, `ci(deps)` for the GitHub Actions.
