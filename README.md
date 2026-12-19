# Speedstar

Speedstar is a streaming website for movies, series and live football.

The project is built from scratch, one page at a time. Each step is a separate commit, so the Git history reads like a tutorial.

> **Content licensing:** Speedstar only streams content you hold the rights to. Live football and film catalogues are licensed through rights holders and distributors. The titles and matches in this repo are placeholders.

## Build progress

- [x] **Step 1:** Project setup, shared layout, Home page
- [x] **Step 2:** Live football page (`/live`)
- [ ] **Step 3:** Movies page (`/movies`)
- [ ] **Step 4:** Series page (`/series`)
- [ ] **Step 5:** Watch page with video player (`/watch/:id`)
- [ ] **Step 6:** Sign in and sign up (`/login`, `/signup`)
- [ ] **Step 7:** Account and My List (`/account`)
- [ ] **Step 8:** Plans and payments (`/plans`)
- [ ] **Step 9:** Search and polish
- [ ] **Step 10:** Accessibility pass and deployment

Pages that are not built yet show a "Coming soon" placeholder, so every link in the app already works.

## Tech stack

- [Vite](https://vitejs.dev/), [React](https://react.dev/) and TypeScript
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [React Router](https://reactrouter.com/) for pages
- Google Fonts: Bricolage Grotesque and Figtree

This is the stack [Lovable](https://lovable.dev/) previews, so the repo can be synced with a Lovable project.

## Project structure

```
speedstar/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts      Colours and fonts
├── src/
│   ├── main.tsx            App entry
│   ├── App.tsx             Routes
│   ├── index.css           Tailwind and base styles
│   ├── data/
│   │   └── catalogue.ts    Sample movies, series and matches
│   ├── components/
│   │   ├── Layout.tsx      Header, page area and footer
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx        Rotating featured-title banner on Home
│   │   ├── Rail.tsx        Full-width scrolling row with arrows
│   │   ├── TitleArt.tsx    Placeholder key art from a title's colour
│   │   ├── TitleCard.tsx   Landscape card for films and series
│   │   ├── TopTenCard.tsx  Ranked card for the Top 10 row
│   │   ├── TitleModal.tsx  Details panel (opened with ?title=<id>)
│   │   ├── PosterCard.tsx
│   │   ├── MatchCard.tsx   Compact match tile for rails
│   │   └── MatchRow.tsx    Match row with Watch or reminder
│   └── pages/
│       ├── Index.tsx       Home
│       ├── Live.tsx        Live football: player, filters, match list
│       ├── ComingSoon.tsx  Placeholder for unbuilt pages
│       └── NotFound.tsx
└── README.md
```

Each new page adds one file in `src/pages/` and one route in `src/App.tsx`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:8080.

Other commands:

```bash
npm run build       # production build in dist/
npm run typecheck   # TypeScript check
```

## Work with Lovable

1. Create a new project in Lovable.
2. In Lovable, connect GitHub and link the project to your `speedstar` repository.
3. Lovable and GitHub then sync both ways, so each commit shows up in the Lovable preview.
4. If the preview shows an error, copy the message into the chat with Claude to get a fix.

## Step 2 notes (Live football)

- `/live` shows a player area for the selected match, status and competition filters, and the match list.
- `/live?match=f2` opens a specific match, which is how the Home page links to it.
- The player area is a placeholder until Step 5.
- "Remind me" works in memory only. It is saved per account in Step 6.

## Put it on GitHub

```bash
cd speedstar
git init
git add .
git commit -m "Step 1: project setup, shared layout and Home page"
# After Step 2, commit again:
# git add . && git commit -m "Step 2: live football page"
git branch -M main
git remote add origin https://github.com/<your-username>/speedstar.git
git push -u origin main
```

## Design notes

- Night-indigo background, star-gold for actions, signal-red for anything live.
- Home is a single browse page for films, series and football: a rotating featured banner, then rows for new arrivals, the Top 10, recommendations, live matches and genres.
- Selecting any title opens a details panel with "More like this". `/?title=m1` links straight to it.
- Responsive from phone width up, visible keyboard focus, reduced motion respected.

## License

To be decided by the project owner.
