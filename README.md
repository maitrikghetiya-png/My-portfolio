# Maitrik Ashokkumar Ghetiya — Interactive Portfolio

A tactile, scrapbook-inspired interactive portfolio for **Maitrik Ashokkumar Ghetiya** (`Quad AI School of Technology`, Bengaluru), built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Features & Sections

- **Two-Layer Showcase Shell**: Responsive profile sidebar (`Profile` & `Portfolio` tabs, bookmark persistence, instant portfolio search, and profile card overlay) paired with the interactive portfolio stage.
- **Tactile Torn-Paper Hero & 3D Flipping Lanyard**: Editorial hero typography, 3D-flipping hanging ID badge (`maitrik.jpg` front / `maitrik-back.png` pass back), and tilted lined-paper Programs & Partners sticker sheet.
- **Scroll-Opening Skills Notebook**: Two-page ruled notebook spread with clickable marker capsules that filter matching projects (`AI & Agents`, `Web Platforms`, `Games`).
- **Projects Catalog & Case-Study Modal**: Tilted physical artifacts over torn paper notes covering **KiranaAI**, **Castora Pro Studio**, **Board Quiz (CBSE Class XII)**, **TeamMatch AI**, **AI Chess**, and **Space Shooter Endless**.
- **Windows XP Bliss Certificate Gallery**: Overlapping desktop certificate windows over a classic Bliss backdrop with a full filterable gallery and keyboard-navigable lightbox across 9 hackathon & program credentials.
- **Interactive Contact CRT TVs & Paper Envelope Modal**: Rotating `"Let's [Chat / Build Together / Brainstorm / Connect]"` display and animated paper envelope dialog with one-click email copy (`maitrikghetiya@gmail.com`).

## Project Structure

```text
src/
  assets/          # Torn-paper SVG data URIs & public media asset paths
  components/
    profile/       # Top showcase bar, sticky left profile sidebar, profile modal
    portfolio/     # Hero, lanyard, skills notebook, projects, XP gallery, about desk, TVs, modals
    shared/        # MarkerCapsule, SafeImage, SearchModal
  data/            # Centralized TypeScript data (portfolio.ts, projects.ts, achievements.ts)
  hooks/           # useLocalStorage, useScrollInView
  pages/           # ProfilePage.tsx, PortfolioPage.tsx
  App.tsx
  main.tsx
  index.css
public/
  media/           # Organized profile, project, and certificate images
```

## Development

```bash
npm install
npm run dev
```

To verify types and build for production:

```bash
npm run lint
npm run build
```