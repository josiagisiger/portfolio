# Working on this repository

Josia Gisiger's portfolio: Astro and TypeScript, deployed to GitHub Pages. [README.md](README.md) describes the stack and the commands, [CONTRIBUTING.md](CONTRIBUTING.md) the branches, the pull request titles and how releases are made. This file is the order of work, and which plugin or skill belongs to which step.

## Steps

1. **Branch** off a freshly pulled `dev`, named after the change: `feat/…`, `fix/…`, `docs/…`, `ci/…`, `chore/…`. Never commit to `dev` or `main` directly; their rulesets refuse it anyway.
2. **Build the change.**
   - A larger feature, such as a new section or page type: `/feature-dev` (explore the code, design, then build).
   - Layout, styling and motion: the `frontend-design` skill. For contrast, focus order and labels, the design plugin's `accessibility-review`; for wording on buttons and headings, its `ux-copy`. To try out variants before choosing one, `playground`.
   - Text on the site: always both languages in the same change (`src/data/en.ts` and `src/data/de.ts`, the MDX files under `en/` and `de/`). Run new text through `humanizer` before committing.
   - Facts about Microsoft products or certificates: check them with `microsoft-docs`.
3. **Check**: `npm run check`, `npm run build` and `npm run test:links`, then look at the changed pages in English and German.
4. **Tidy** the changed code with the `code-simplifier` agent.
5. **Commit** with conventional titles, `type(scope): summary` in plain language. `/commit` from commit-commands writes them.
6. **Review** before opening the pull request: `/review-pr` from pr-review-toolkit, or `/code-review`. Changes to workflows, dependencies or anything near a token also get `/security-review` or the claude-security plugin.
7. **Pull request into `dev`** with the same kind of title, for example with `/commit-push-pr`. Squash-merge it once `Check and build` and `Conventional PR title` are green, then remove merged local branches with `/clean_gone`.
8. **Release only when Josia asks**: a pull request from `dev` into `main` titled `chore: release dev into main`, merged with a merge commit. release-please then keeps a `chore(main): release x.y.z` pull request open; merge it when Josia wants the version cut.

Never change the version in `package.json` or edit released entries in `CHANGELOG.md`; release-please writes both.

## Not tied to a step

- `claude-code-setup` suggests hooks, skills and other automations for this repository. Run it again when the workflow changes.
- `github` (the GitHub MCP server) and `gh` both work for pull requests, checks and releases.
- `legal-builder-hub` only becomes relevant if the site ever gets an imprint or a privacy notice.
