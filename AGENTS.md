# JaM development instructions

## Scope and ownership

This repository, JaM-Quests/_Home, contains the homepage and shared project guidance. Read this file before development. When working in a separate game checkout, retrieve this file from _Home on main and read the game's own instructions too. These instructions are not automatically inherited by sibling repositories.

- GitHub organization: JaM-Quests. Git is the source of truth for code.
- Netlify team: Kathelix. Use Netlify for deployment state and production URLs.
- Production branch: main. Use Git integration for continuous deployment.
- Keep one repository and one Netlify project per game. Use lowercase kebab-case for new games. Reserve the leading underscore for meta repositories such as _Home.
- Preserve existing names, URLs, build settings and unrelated files. Do not assume Netlify slugs match GitHub names.
- Use authenticated integrations or a configured local Git checkout. Never request tokens in chat, commit credentials or expose secrets in public assets.
- Get approval before changing visibility, deleting resources, transferring ownership or adding paid services.

## Workflow

1. Discover repositories, branches and projects dynamically. Compare project IDs, deployment commit URLs and SHAs. Resolve ambiguity before writing. Never keep a game inventory in these instructions.
2. Fetch the latest branch and inspect local changes. Preserve other work. For a new game, check for existing resources first, then create or reuse the correct repository and site. Never create duplicates to recover from a failed operation.
3. Implement the requested change with minimal infrastructure. Include playable source, assets, controls, local run instructions, tests and deployment configuration. Prefer static HTML, CSS and JavaScript. For builds, commit the build configuration and dependency lockfile.
4. Test syntax, builds and affected behaviour. Check narrow phones, iPad portrait and landscape, desktop, keyboard and touch when possible. Clearly distinguish simulated viewports from physical-device testing.
5. For authorized releases, prefer a single atomic commit to main. Check the expected branch head, use a fast-forward push, and inspect concurrent changes before retrying. Never force-push.
6. Connect the existing Netlify project to the correct repository and main. For new static sites use dist/ with no build command in netlify.toml. Ignore .netlify/ in Git. Preserve existing project-specific exceptions. Never manually deploy over a Git-managed site.
7. Verify the current production deployment is ready, published on the expected site and branch, with the exact Git SHA. Investigate failed builds. A previous ready deployment does not verify a newer commit.
8. Report repository, version, commit SHA, production URL, changes, checks and limitations. Distinguish committed, building, published, failed and unverified. If a necessary operation is unavailable, ask only for the missing one-time step. Never claim an untested result.

## Game design and releases

- Prioritize iPhone and iPad Safari, desktop Chrome and Safari. Support responsive layouts, safe areas, accessible controls and simultaneous touches where needed.
- Limit selection and scrolling suppression to gameplay controls. Avoid accidental navigation without blocking ordinary page scrolling.
- Unlock optional sound on user interaction. Provide mute, pause and restart when applicable. Preserve saved progress.
- Use original or licensed assets. Keep personal information and private projects out of public content.
- Show a discreet semantic version. Increment major for incompatible redesigns, minor for features or levels, patch for fixes. Keep version references consistent. Documentation changes alone need no game version bump.

## Homepage and catalogue

- Keep the dashboard fast and usable without sign-in. Preserve search, favourites and direct links to the original production sites. Keep user preferences local.
- Include only explicitly selected public games with verified production URLs. Exclude personal projects, infrastructure and drafts. Never publish every repository by default.
- Maintain catalogue data separately from layout. Check title, artwork, genre, controls, player counts and version against the game before displaying them. Never invent popularity or ratings.
- When a game launches or changes, update relevant catalogue metadata and verify the homepage deployment separately. Do not duplicate game source in _Home.
- Future automation may read opt-in game.json metadata during a trusted build. Never expose a GitHub token in the browser. Always validate links and render external strings as text.
