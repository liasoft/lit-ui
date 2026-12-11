# lit-ui

Read `README.md` for the project architecture and usage. This is a TypeScript/Lit
Bootstrap 5 component library; components render into light DOM and use global
styles. Prefer the existing data descriptors and `lia-*` event contracts.

Before component or demo work, read
`plugins/lit-ui/skills/overview/SKILL.md`, then the relevant family skill under
`plugins/lit-ui/skills/<family>/SKILL.md`. Families are primitives, layout,
feedback, table, form, dashboard, settings, auth, and editors. These plugin files
are the shared knowledge source. Repository skills under
`.agents/skills/lit-ui-<family>/` (including `lit-ui-overview`) are thin adapters;
update the shared sources when component guidance changes. Resolve references
relative to the source document, not its adapter.

Library code lives in `src/`, demo pages and data in `demo/`, and styles in
`src/styles/`. Keep public exports in `src/index.ts` and the component-family
barrels consistent with API changes. Follow `tsconfig.json`'s strict TypeScript
and existing decorator conventions.

Use Node.js 22 as in CI and install dependencies with `npm ci`. For code changes,
run `npm run typecheck`, `npm run build:lib`, and `npm run build:demo` as CI does.
For UI changes, also inspect affected demo routes with `npm run dev` (port 5180).
`npm test` runs the unit tests of the core (Vitest, happy-dom); components have no automated tests. Documentation-only changes need path and
format validation rather than application builds.

`CHANGELOG.md` is for consumers and is written by release-please from the
squash-merged PR title, so make that title a Conventional Commit that describes
the change as a consumer sees it (`feat:` new components or options, `fix:`
behaviour and skill corrections, `fix(deps):` runtime dependencies; `chore:`,
`ci:` and `docs:` stay out of the changelog). When one PR carries several
consumer-visible changes, list each as its own Conventional Commit between
`BEGIN_COMMIT_OVERRIDE` and `END_COMMIT_OVERRIDE` in the PR body. If an upgrade
needs action from consumers, add an "Upgrading" note to the release PR's
`CHANGELOG.md` entry before merging it.

Every change to `main`, including release-please's release PR, goes through a
pull request with a green `build` check and one approval; there is no bypass,
not even for admins. Post `/review` in the ready PR to get the approval from
`liasoft-review[bot]`, then squash-merge. The bot reviews only branches in this
repository requested by the Liasoft team, never PRs from forks.
