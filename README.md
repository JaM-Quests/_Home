# JaM Blocks

A small, touch-friendly launcher for games by Johnnie and Millie. Browse the covers, search in English or Russian, save favourites, and reopen games from Recent. Each game runs on its own production site. Use the browser Back button to return.

## Start in Codex

Open this repository at its root and read [AGENTS.md](AGENTS.md). To work on a game, open its own repository and bring the shared guidance into that session. A sibling checkout does not load this file automatically.

Run from the root with Python 3:

```sh
python3 -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000). No build, package installation, backend or account is required. Favourites and recently opened links are stored in this browser on this origin. They do not sync across devices or represent saved game progress.

## Where to make changes

- [dist/index.html](dist/index.html) contains the responsive layout and styles.
- [dist/games.js](dist/games.js) holds the curated catalogue. Check the original repository and its Netlify production deployment before adding a game. Use a unique stable ID, verified HTTPS URL, English and Russian names, and a genre.
- [dist/covers.js](dist/covers.js) draws the original pixel art. Add a matching case for each new ID.
- [dist/app.js](dist/app.js) handles search, launch history and favourites.

Keep private projects out of the catalogue. The public site must serve only dist/. Do not include tokens, credentials or private documentation there.

## Checks

Run `node --check` on each JavaScript file. [tests/dashboard.py](tests/dashboard.py) uses Python Playwright. Install it in a development environment with `python3 -m pip install playwright` and `python3 -m playwright install chromium webkit`. Run `python3 tests/dashboard.py` or `BROWSER=webkit python3 tests/dashboard.py`. Set BROWSER_PATH to override the selected browser executable.

Before releasing, check small phones, landscape phones, tablets and laptops. Test keyboard navigation, touch, search, favourites, recent links and returning from a game. Include physical iOS Safari and Android Chrome when available.

## Hosting

[netlify.toml](netlify.toml) sets the publish directory to dist. Connect the repository to the Kathelix team on Netlify using main and no build command. Verify the published SHA after each release. The GitHub repository name and Netlify site name are independent.

## Possible next steps

Use opt-in metadata in game repositories to automate catalogue updates, with a reviewed fallback if a game is unavailable. Keep the public brand independent of the GitHub organization name.
