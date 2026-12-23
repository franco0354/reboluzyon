# REBOLUZYON

Official site for **REBOLUZYON** (v0.1.23) — a Unity 6 TPP/FPP zombie survival & online multiplayer game set in Lungsod ng Silangan (Republic of Luzania, 2036) and Flooded Village. Fight Blood Moon hordes and mutant bosses across Wave Survival, AI Battle Royale, Online Multiplayer (Solo/Duo/Alliance), and Practice Range.

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** — theme tokens in `app/globals.css`
- **AOS** — scroll-reveal animations (`components/aos-init.tsx`)
- **Lenis** — smooth scrolling (`components/smooth-scroll.tsx`)

## Sections

Hero · Story (classified dossier) · Game Modes · Features · Survivors · The World · Under the Hood · Roadmap · Download (with minimum requirements)

## Downloads

`/api/download?file=exe|zip` resolves the real itch.io file URL server-side (fetches the game page for a CSRF token, POSTs to itch.io's file endpoint) and 307-redirects to it — so downloads start instantly with no itch.io redirect. Falls back to the itch.io page on any error.

- `exe` — ReboluZyonSetup.exe (installer, ~231 MB, with built-in signed auto-updater)
- `zip` — zombiegame-windows.zip (portable Windows archive)

Game page: https://franco0354.itch.io/reboluzyon

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint
```

## Project Structure

```
app/
  page.tsx          # all sections + content data
  layout.tsx        # fonts + metadata
  globals.css       # theme tokens, .card / .btn hover effects
  api/download/     # itch.io download redirect
components/
  aos-init.tsx      # AOS init (client)
  site-nav.tsx      # top navigation
  smooth-scroll.tsx # Lenis smooth scroll
public/             # key art, portraits, map, logo
```
