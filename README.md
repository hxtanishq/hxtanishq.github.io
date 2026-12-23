# Tanishq Gupta: portfolio

The source for [hxtanishq.github.io](https://hxtanishq.github.io), my portfolio as an AI automation engineer and developer.

It is a fork of [Case](https://github.com/erlandv/case), an MIT-licensed, case-study-first portfolio theme for Astro by Erland. The theme's history is kept in this repository.

## What I changed from the theme

- **A new home page that visitors can play with.** Sweep loose papers onto swaying threads, sort messages by hand and then automate it, take a sample voice agent call, approve the work of an agent team, spot the bot, watch project scenes, pick tools and ask questions. It is plain JavaScript and Canvas 2D, with no libraries (`src/scripts/home.js`).
- **One colour theme on every page**, in place of the theme's light and dark modes (`src/styles/global.css`).
- **Projects told as a story.** The home page shows the case studies as chapters along a line, in order. Each case study page is a scroll story: its Markdown is split into parts at every heading, and a scene stays in view and changes as each part arrives (`src/scripts/scenes.js`).
- **Simpler case studies.** Each story is one Markdown file with a short header (`src/content/projects`).
- **About, Resume and Contact pages**, with a resume PDF printed from the resume page.
- **Self-hosted fonts**, so no visitor data goes to a font service.
- **Removed** the theme's sample content and the Decisions, Journey, Writing, Speaking and Uses pages.
- **A Services page with written answers**, for people and for AI assistants that read the site (`src/pages/services.astro`, `src/data/services.ts`).
- **Search and AI-answer basics.** One title and description per page, structured data that names one person and one site, a sitemap, `/llms.txt`, and a ping to IndexNow after each deploy.
- **A release check** that stops a publish if wording that is not cleared for publishing appears anywhere (`scripts/check-private.mjs`).

## How the home page stays light

- No framework runs in the browser. The page is static HTML with one script of about 9 kB gzipped.
- Every animation loop runs only while its section is on screen.
- With "reduce motion" switched on, each animation shows a still frame instead.
- Everything works with a mouse, touch or keyboard, and the text is in the HTML, so it reads without JavaScript.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run assets` regenerates the icons, the link preview image and the resume PDF after a build. It needs Google Chrome.

Pushing to `main` builds and publishes the site with GitHub Actions (`.github/workflows/deploy.yml`).

## Where things are

| Path | What it holds |
|---|---|
| `src/config.ts` | Name, links, navigation, the contact form key, the Google and Bing ownership codes and the visitor-count token |
| `src/data/services.ts` | What I build, and the common questions |
| `src/data/home.ts` | Everything the home page shows or plays with |
| `src/data/profile.ts` | Background, roles and skills for About and Resume |
| `src/content/projects/` | One Markdown file per case study |
| `src/scripts/home.js` | The home page interactions |
| `public/audio/` | Voice clips for the sample calls |

## Credits and license

- Theme: [Case](https://github.com/erlandv/case) by Erland, MIT. See `LICENSE`. My code changes in this fork are under the same license.
- Fonts: Special Gothic and Special Gothic Expanded One, SIL Open Font License, through Fontsource.
- Sample call voices: generated with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), an open-source voice model under Apache-2.0. The calls are scripted samples.
- The written content, case studies, resume and audio are mine and are not licensed for reuse.
