# Rushikesh Mekale — Portfolio

A React + Vite portfolio, styled around a trading-terminal aesthetic (ties into
the trading/investing interest and the fintech-adjacent projects it showcases).

## Run locally

```bash
npm install
npm run dev
```

## Deploy (Vercel — same flow as your other projects)

```bash
npm i -g vercel   # if not already installed
vercel
```

Or push this folder to a GitHub repo and import it in the Vercel dashboard —
it auto-detects Vite, no config needed.

## Things to fill in before you publish

- **Resume**: add a `resume.pdf` file to the `public/` folder and wire up a
  download button in `src/App.jsx` if you want a CV download (there isn't
  one right now — better to omit the button than link to a dead file).
- **LBS Library System**: it currently links to your GitHub profile since no
  live URL was on hand — swap in the actual repo/live link in the `PROJECTS`
  array in `src/App.jsx`.
- **X/Twitter**: not included since the old site had a placeholder link —
  add it back into the socials row in `App.jsx` if you want it.
