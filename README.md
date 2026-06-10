# Laika

A question becomes a seminar. You type something you want to understand; Laika writes you a structured class — short answer, explanation, a check, real further reading, follow-ups — and (later) remembers where you left off.

This repo is **Phase 1** of the build plan: *make one seminar real*. The clickable prototype is now wired to a live brain. Everything else in the plan builds on this skeleton.

```
laika-app/
├─ public/                 ← the app itself (plain HTML + React, no build step)
│  ├─ index.html
│  ├─ data.jsx             ← themes + two fully-written sample seminars (also the offline fallback)
│  └─ ui.jsx               ← the interface, wired to call /api/seminar
├─ functions/
│  └─ api/
│     └─ seminar.js        ← the "Worker": hides your key, calls OpenRouter, returns a seminar
├─ wrangler.toml           ← Cloudflare config (no build step; D1 stub for Phase 2)
├─ package.json
├─ .dev.vars.example       ← copy to .dev.vars and paste your key (git-ignored)
└─ .gitignore
```

**A note on the "Worker."** Your build plan talks about a Worker sitting in front of OpenRouter. A Cloudflare **Pages Function** *is* a Worker — it just lives inside your site's repo and deploys with it, so there's one thing to manage instead of two. That's the file in `functions/api/seminar.js`, and the browser reaches it at `/api/seminar`.

---

## Your first sitting (about an afternoon)

You need free accounts at **GitHub**, **Cloudflare**, and **OpenRouter**, plus **VSCode** and **Node.js** installed. Nothing else to buy.

### 1 — Get the code onto your machine
Put this `laika-app` folder somewhere sensible and open it in VSCode. Then, in VSCode's built-in terminal (`` Ctrl+` ``):

```bash
npm install        # installs wrangler, Cloudflare's command-line tool
```

### 2 — Get an OpenRouter key
1. Sign in at **openrouter.ai**, add a few dollars of credit, and create an API key.
2. Copy `.dev.vars.example` to a new file named exactly **`.dev.vars`**.
3. Paste your key in:
   ```
   OPENROUTER_API_KEY=sk-or-v1-...your real key...
   ```
   `.dev.vars` is git-ignored — your key never leaves your machine or gets committed.

### 3 — Run it locally and feel the magic moment
```bash
npm run dev
```
Wrangler serves the site **and** the function together at `http://localhost:8788`. Open it, type *"how do tides work?"*, and read a real seminar Laika just wrote. **That's Phase 1 working.**

> Seeing the fallback sample instead of a live seminar? It means the function couldn't reach OpenRouter — check that `.dev.vars` exists, the key is valid, and you have OpenRouter credit. The error appears on the loading screen.

### 4 — Put it on the internet
1. Make a new **GitHub** repo and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Laika — phase 1"
   git remote add origin https://github.com/YOU/laika.git
   git push -u origin main
   ```
2. In the **Cloudflare dashboard** → *Workers & Pages* → *Create* → *Pages* → *Connect to Git*, pick the repo.
   - **Build command:** leave empty
   - **Build output directory:** `public`
3. After the first deploy, go to the project's **Settings → Variables and Secrets** and add a secret named `OPENROUTER_API_KEY` with your key. (Or from the terminal: `npx wrangler pages secret put OPENROUTER_API_KEY`.) Redeploy so it takes effect.
4. It's live at **`laika.pages.dev`**. Open it on your iPad to prove the loop works.

From now on, every `git push` redeploys automatically. That's the whole loop your build plan promised — the hard plumbing is in place.

---

## How it works (the one-line shape)

```
Your browser  →  /api/seminar (your Worker)  →  OpenRouter  →  back to the browser
```

- **`functions/api/seminar.js`** holds the prompt and the seminar's JSON shape. It's the one non-negotiable piece: the OpenRouter key lives here, on the server, where only you can spend it. Never put that key in `public/`.
- **`public/ui.jsx`** calls `/api/seminar`, shows a composing animation, then renders the result through the same components that draw the samples.

## Where to tinker first
- **Model / cost:** `WRITER_MODEL` at the top of `functions/api/seminar.js`. Browse `openrouter.ai/models` and swap the slug — this is your main cost lever.
- **Voice & structure:** the `SYSTEM_PROMPT` in the same file. This is where Laika's personality and the shape of a seminar live.
- **Look:** the design tokens at the top of `public/index.html` (`--paper`, `--ink`, `--astro`, …). Stay within them.

## What's next (from the build plan)
- **Phase 2 — Memory:** save each seminar to Cloudflare **D1**, load your history on open, auto-assign a theme with a cheap classify call. The stub is marked in `seminar.js`; the binding is commented in `wrangler.toml`.
- **Phase 3 — Depth & branching:** on-demand deep dives; promote a follow-up into its own session.
- **Phase 4 — The iPad coding lab:** a real *Run* button via an execution service (e.g. Judge0).

---
*Personal project. Costs are honest ballparks — the only real bill is your own OpenRouter usage; Cloudflare, GitHub and VSCode stay inside free tiers.*
