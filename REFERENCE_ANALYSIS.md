# Reference Analysis & Implementation Specification — Maitrik Ghetiya Portfolio Recreation

This document records the direct technical and visual inspection of both reference URLs:

1. **Reference 1 (Wrapper / Profile Shell)**: `https://www.wallofportfolios.in/portfolios/aditi-monga/`
2. **Reference 2 (Embedded Portfolio Site)**: `https://adimonga.pages.dev/` (plus `/projects/`, `/gallery/`, `/about/`, and `/work/<slug>/`)

Both URLs returned HTTP `200` and were inspected via live DOM/CSS/JS extraction and headless Chromium renders at Desktop (`1440×900`) and Mobile (`390×844`).

> **Note on Uninspected / Gated Flows**: Authenticated-only flows on Reference 1 (Bookmark persistence `/api/bookmarks/toggle/`, Inbox messaging `/inbox/?start_chat=58112`, and `/accounts/login/`) redirect or prompt login when `data-auth="0"` and were not submitted as authenticated requests. All public UI, layout, CSS, and client-side interactions were fully inspected.

---

## 1. Main Profile Page Inspection (Reference 1 — Wall of Portfolios Shell)

Reference 1 acts as an outer **portfolio directory shell** wrapping Reference 2 inside an `<iframe>`:

- **Fixed Top Platform Bar (`.primary-nav`, `57px` height, `#FFFFFF` background, bottom hairline border)**:
  - **Left**: `Wall of Portfolios` brand logo (`/`).
  - **Center (Desktop)**: Search pill trigger (`.search-trigger`) opening `#designer-search-modal` (search input + trending companies/roles/skills).
  - **Right**: `Submit Portfolio` dark pill CTA + `Log in/Signup` secondary pill button (`.secondary_btn`). On mobile (`<= 767px`), `Submit Portfolio` hides and a search icon appears next to `Log in/Signup`.
- **Two-Column Split Container (`.profile_section` / `.col-container`)**:
  - **Left Sidebar (`.side_nav_default`, `~234px` / `24%` width on desktop, `#FFFFFF` background)**:
    - Circular avatar (`120×120`, `.dp80x`).
    - `Open to Work` status row (`.otw`, briefcase icon + blue text overlapping bottom of avatar).
    - Display Name (`h1.dm`, `Aditi Monga`), Role (`h2.lm`, `Game Designer`), Location pin + country (`United Arab Emirates`).
    - Experience Summary (`.wrk-exp`): `"5 years Experience Includes:"` + circular company marks (`34×34`, `.dp24sm`).
    - CTA Row (`.ctawrapper`): Full-width pill `Message` button (`#1A1A1A`, rounded `100px`) + circular `Bookmark` toggle button (`.bookmark-toggle`).
    - **Vertical Tab Switcher (`.profile_tabs`)**:
      - `Profile` tab (`.profile_tab`)
      - `Portfolio` tab (`.profile-active-tab` active state with white pill highlight and dark icon/text)
  - **Right Content Stage (`.body_content`, `1205px` width on `1440px` viewport, left border)**:
    - Hosts `<iframe src="https://adimonga.pages.dev/" width="100%" height="100%" class="styled-iframe">` filling the remaining viewport height (`842px`).

---

## 2. Embedded Portfolio Website Inspection (Reference 2 — `adimonga.pages.dev`)

Reference 2 is an **Astro-based tactile paper-craft & digital-collage portfolio** featuring torn-paper edges, crumpled paper textures, marker-drawn capsules, a 3D interactive lanyard, an animated open/close notebook, a Windows XP desktop gallery, and retro CRT televisions.

### Sticky Torn-Paper Site Header (`.site-header`, `76px` height)
- **Background**: Semi-opaque warm paper (`#faf7efeb`) over `crumpled-paper.webp`, clipped at the bottom edge with a torn-paper SVG mask (`paper-edge.svg`) + fibre texture (`paper-edge-fibres.svg`) and subtle drop shadow (`0 5px 5px #25190e3d`).
- **Left Brand Mark (`.site-brand`)**: Handwritten marker/brush wordmark (`ADITI MONGA` in `Caveat`, rotated `-2deg` / SVG wordmark).
- **Right Navigation (`nav#site-nav`)**: Four links — `Projects`, `Gallery`, `About Me`, `Contact`:
  - Hovering reveals a marker highlight stroke (`.site-nav__highlight`) + animated squiggle/sparkle doodle (`.site-nav__doodle`).
  - Active page link receives a persistent yellow marker highlight (`#f1e85b`).
  - On mobile (`<= 760px`), links collapse into a hamburger toggle button (`.menu-toggle`).

---

## 3. Complete Section Order (Home Page)

From top to bottom inside `<main id="main" class="home-page">`:

1. **Sticky Torn-Paper Header (`.site-header`)** — Brand wordmark + 4 navigation links (`Projects`, `Gallery`, `About Me`, `Contact`).
2. **Hero / Opening Pin Wrapper (`.home-opening` -> `.home-intro`)**:
   - **Two-Tone Split Background**: Upper half warm cream paper (`#f4f0e6`), lower half cool slate-grey paper (`~#e1e2e4`), split dynamically at `--intro-tone-boundary` aligned near the bottom of the hero title artwork.
   - **3-Column Desktop Grid (`.home-intro__layout`, `32% 36% 32%`)**:
     - *Column 1 (`.home-intro__copy`)*: Decorative multi-font display lockup (`h1`: *"Multimedia & Game Designer"*) + 2 concise bio paragraphs (`max-width: 440px`).
     - *Column 2 (`.home-intro__lanyard`)*: Hanging ID lanyard badge (WebGL 3D physics canvas with DOM button fallback), followed by `Explore my work` teal marker-capsule button + hand-drawn downward arrow SVG.
     - *Column 3 (`.home-intro__companies`)*: Tilted (`rotate(15deg)`) lined-notebook sheet (`"Companies I've worked with"` / for Maitrik: Institutions, Programs & Hackathons) containing rotated white-outlined die-cut sticker logos.
3. **Interactive Skills Notebook Section (`#skills.home-skills`)**:
   - Angled crumpled-paper backdrop with subtle iridescent canvas atmosphere (`skills-atmosphere`).
   - Sticky yellow Post-it note (`"Skills"` with outlined/filled hand lettering + curved arrow pointing to the notebook).
   - **3D Opening Notebook (`.skills-notebook`)**:
     - Starts closed (`data-book-state="closed"`) showing dark navy cover (`#13314f`) with `"SKILLS"` brush lettering.
     - Opens automatically on scroll into viewport (`data-book-state="open"`) into a two-page ruled spread with 3 circled category headers (`Game Design`, `Multimedia Design`, `Writing` — adapted to Maitrik's domains) and 10 floating marker-capsule skill chips that tilt with mouse parallax.
4. **Diagonal Caution/Hazard Tape Divider (`.featured-projects-divider`)**:
   - Rotated (`-3.2deg`) bright yellow & black repeating banner (`★ FEATURED PROJECTS ★`) overlapping the torn-paper diagonal transition into `.home-content`, plus a floating `"ALL PROJECTS →"` torn note badge in the top-right (`all-projects-note`).
5. **Featured Projects Showcase (`#projects.projects-section`)**:
   - **3-Column Grid (`.project-grid`)** of tactile 3D project artifacts above crumpled-paper note cards (`.featured-note` with jagged SVG paper-tear masks):
     - Each project has a top **tilted interactive artifact** (sleeved game card / foil snack pouch / 3D hardcover book, hovering triggers 3D tilt + looping video preview) and a bottom **torn paper note card** containing issuer sticker logo, date, title, description, and color-coded marker-capsule skill tags.
6. **Windows XP Desktop Gallery (`#gallery.gallery-section`)**:
   - Blends from `#f4f0e6` into the classic green hills & blue sky XP Bliss wallpaper (`xp-wallpaper.jpg`).
   - **Ransom-Note Cutout Title**: `"GALLERY"` rendered as mismatched colorful magazine-cutout letter tiles.
   - **7 Floating Classic Windows (`article.home-gallery-window`)**: Teal window titlebars (`#008b8b`-style XP/98 chrome) with filename (`Blue Moon.jpg`, `Technical Drawings.png`, etc.) + minimize/maximize/close ornaments, arranged organically across the canvas, plus a desktop shortcut icon (`View All Gallery`) in the bottom-right and a Windows XP taskbar (`.home-xp-taskbar`) along the bottom edge.
7. **Social Contact TVs Section (`#contact.home-contact`)**:
   - Animated rotating headline: `"Let's"` + morphing teal pill (`Chat` → `Work Together` → `Brainstorm` → `Connect`).
   - Stacked cluster of **4 retro CRT televisions** (`contact-tvs` SVG with masked glass reflections & brand colors inside each screen: Instagram, YouTube, LinkedIn, X/GitHub) — hovering tilts/pulses the logo inside the screen.
   - `"Featured on Wall of Portfolios"` stamp badge (`home-contact__feature`) in bottom-right.
8. **Torn-Paper Footer (`.paper-footer`)**:
   - Inverted torn-paper top edge, left copyright (`© 2026 ...`), right pixel-icon shortcut (`Download CV` / Resume).

### Supporting Sub-Views / Routes in Reference 2
- `/projects/`: Ransom-tile `"ALL PROJECTS"` heading, expandable `"Filter projects +"` skill-tree diagram (grouped into 3 parent categories with curly bracket connectors and clickable marker-capsule filters), and 3-column grid of all project cards.
- `/gallery/`: Ransom-tile `"GALLERY"` heading, horizontal row of marker-capsule category filter chips, masonry/column media grid, and `.art-dialog` modal lightbox on click (`?artwork=...`).
- `/about/`: Top-down wooden desk workspace hero (newspaper `"PORTFOLIO BY ..."`, holographic sticker card, laptop, folder, paint window), followed by Experience timeline, Education & Recognition milestones, and a circular gallery of hobbies.

---

## 4. Desktop (`1440px`) and Mobile (`390px`) Layouts

### Desktop (`1440px`)
- **Reference 1 Shell**: Fixed `57px` top bar + `234px` left sidebar + `1206px` right main iframe area (`100vh` locked shell).
- **Reference 2 Home**:
  - Header: `76px` height, `48px` horizontal gutter, 1-row brand + 4 inline nav links.
  - Hero: 3-column grid (`32% 36% 32%`) within `max-width: 1600px`, sticky pinning while `.home-skills` scrolls up over it (`data-intro-pin`).
  - Featured Projects: 3 equal columns (`repeat(3, minmax(0, 1fr))`, `gap: 40px`, `max-width: 1680px`).
  - Gallery Windows: Absolute/positioned overlapping collage over full-bleed XP wallpaper (`max-width: 1248px` stage).
  - Contact TVs: Centered SVG composite below rotating headline.

### Mobile (`<= 760px` / `<= 700px` / `390px`)
- **Reference 1 Shell**:
  - Top bar simplifies to Logo + `Log in/Signup` + Search icon.
  - Left sidebar un-docks into a centered top profile header above the content (`avatar`, `Open to Work`, name, title, location, experience, full-width `Message` + `Bookmark` icon), followed by a **horizontal 2-tab bar** (`Profile` | `Portfolio`) with bottom border, then the embedded portfolio below.
- **Reference 2 Home (`<= 700px`)**:
  - Header switches to compact stacked/small brand logo + hamburger menu button (`data-menu-toggle`).
  - Hero converts to 2-column top row (`1.1fr 1fr`: Title left, Lanyard badge right), followed full-width by Bio paragraphs (`grid-area: 2/1/auto/-1`), Tilted Lined Company Sheet (`rotate(4deg)` with `2×2` logo grid), and `Explore my work` CTA at bottom.
  - Skills Notebook: Uses `--readable-book-width` reflow layout with flattened cover/spread so all chips remain legible on narrow viewports.
  - Featured Projects: Collapses to single-column stack (`grid-template-columns: 1fr`, `max-width: 640px`), `"All Projects"` note moves inline right-aligned above the first card.
  - Gallery Windows: Stacks each XP window vertically (`100%` width cards) above the XP taskbar.
  - Contact TVs & Footer: Scales proportionally within `16px` (`<=480px: 12px`) gutter.

---

## 5. Typography, Colors, Backgrounds, and Spacing

- **Color Tokens (`:root` in `BaseLayout`)**:
  - `--paper`: `#f4f0e6` (warm cream paper canvas)
  - `--header-paper`: `#faf7ef` (header & footer crumpled paper)
  - `--ink`: `#171717` (primary ink), `#172e50` (hero navy ink), `#28231e` (header/envelope sepia-charcoal ink)
  - `--muted`: `color-mix(in srgb, #171717 72%, #f4f0e6)`
  - `--line`: `color-mix(in srgb, #171717 18%, #f4f0e6)`
  - `--accent` / `--intro-turquoise`: `#00b8b0` / `#008a83` / `#075e61` (teal marker accent)
  - `--highlight`: `#f4d84a` / `#f1e85b` (yellow highlighter)
  - **Marker Capsule Tones**:
    - Tone `0` (Teal): ink `#075e61`, fill `#9edbd3`, text `#194d4e`
    - Tone `1` (Plum): ink `#563167`, fill `#d8c1e6`, text `#563167`
    - Tone `2` (Ochre/Yellow): ink `#857017`, fill `#eee17d`, text `#615113`
    - Tone `3` (Cobalt): ink `#213e89`, fill `#b7c9ee`, text `#213e89`
  - **Wall of Portfolios Shell**: `#FFFFFF` white nav & sidebar, `#E7E8E9` hairline borders & page canvas, `#1A1A1A` primary CTA pills.
- **Typography**:
  - `--font-ui`: `Inter, sans-serif` (WoP shell) / `Arial, Helvetica, sans-serif` (`1rem`, `1.5` line-height in portfolio body).
  - `--font-display`: `Georgia, "Times New Roman", serif` (modal/section display headings).
  - Handwritten / Brand Accent: `Caveat` (`weight 600`, `2rem`) for brand signature & notebook handwriting (`Portfolio Hand`).
  - Condensed Newspaper Date: `Roboto Condensed` (`weight 900`).
  - Artifact / Pixel Monospace: `"Courier New", monospace` / XP pixel style (`12px`) for desktop shortcut & CV link.
- **Backgrounds & Textures**:
  - Crumpled paper texture (`crumpled-paper.webp`) blended over `#f4f0e6` / `#faf7ef` on header, footer, project notes, and contact envelope.
  - SVG torn-paper edges (`paper-edge.svg` + `paper-edge-fibres.svg`).
  - Hero split: cream upper (`#f4f0e6`) + neutral slate lower (`#e1e2e4`).
  - Lined notebook CSS gradient (`1px` red vertical margin rule at `47px` + `2px` blue horizontal ruled lines every `30px`).
  - Windows XP Bliss green hills wallpaper (`xp-wallpaper.jpg`) for Gallery section.
- **Spacing & Radii**:
  - `--gutter`: `48px` desktop → `32px` → `24px` (`<=1050px`) → `16px` (`<=700px`) → `12px` (`<=480px`).
  - `--radius-card`: `8px`, `--radius-media`: `4px`, `--radius-pill`: `999px` (marker capsules), Lanyard card `12px`, WoP avatar `200px` circle, WoP profile modal `16px`.

---

## 6. Interactive Elements Inventory

1. **WoP Header Search Trigger & Modal** (`#designer-search-modal`): Opens search overlay with live filtering / quick suggestions; ESC or `✕` closes.
2. **WoP `Message` & `Bookmark` Buttons**: Bookmark toggles filled/empty state + toast notification (`.statusbar-nuetral`); Message opens contact/chat modal.
3. **WoP `Profile` / `Portfolio` Tabs**: Switches between full Profile overlay/view and embedded Portfolio view.
4. **Portfolio Header Nav & Mobile Drawer**: Hover marker highlight + animated underline/dots; mobile hamburger toggles full drawer.
5. **Interactive Portrait Lanyard**: Drag/tilt physics + click/keyboard flip between portrait front and "Open to Work!" back.
6. **`Explore my work` CTA**: Smooth-scrolls to `#projects`.
7. **Company / Organization Sticker Links**: Tactile peel-style hover drop-shadow & slight rotation; links to organization or credential detail.
8. **Scroll-Triggered 3D Skills Notebook**: Closed cover opens smoothly when scrolled into view (`IntersectionObserver`), reveals interactive skill capsules with mouse parallax tilt, clicking a skill routes/filters Projects or Gallery.
9. **Featured Project Artifacts & Notes**: Hovering tilts the 3D card/device frame (`perspective(1100px)` + `rotateX/rotateY`) and previews media; clicking opens the project case study / detail view; clicking a skill capsule filters projects by that skill.
10. **`All Projects` Note & Filter Drawer (`/projects/`)**: Expands/collapses the multi-branch skill-tree filter diagram with multi-select toggles & `"Clear selection"`.
11. **XP Gallery Windows & Lightbox (`/gallery/`)**: Clicking any XP window or gallery tile opens `.art-dialog` lightbox with title, year, description, and close (`✕` / `ESC` / backdrop).
12. **Rotating Contact Headline + Interactive CRT TVs**: Headline cycles `Chat` → `Work Together` → `Brainstorm` → `Connect` every `2s`; hovering each CRT TV scales/animates the brand mark inside the curved screen; links open external profiles.
13. **Contact Envelope Modal (`dialog.contact-envelope`)**: Triggered by `[data-contact-open]` (`Contact` nav link). Opens envelope backdrop, rotates open the top flap (`rotateX`), and slides the paper letter upward out of the pocket revealing contact actions & circular teal social buttons.
14. **CV / Resume Download Shortcut**: Bottom-right pixel icon link in footer.

---

## 7. Profile and Portfolio Tab Behavior

- **Desktop**: The left sidebar remains persistent (`height: 100%`). By default, **Portfolio** is active (`.profile-active-tab` white pill with dark briefcase icon & bold label), displaying the embedded portfolio in `.body_content`. Clicking **Profile** (`a.profile_tab`) opens `.ptm_modal` (`display: block`, centered `.profile_card` `width: 50%` over `#000c` dark backdrop) showing:
  - Large `120×120` circular avatar
  - Name, `@handle`, location
  - `About` bio paragraph
  - Experience summary + company/institution logos
  - Clicking outside `.profile_card` or switching back to **Portfolio** closes `.ptm_modal` and restores the Portfolio view.
- **Mobile (`<= 991px` / `<= 767px`)**: The sidebar stacks above `.body_content` and `.profile_tabs` switches from vertical column to a horizontal 2-tab bar with a bottom border (`border-bottom: 1px solid #e7e7e9`), allowing seamless switching between **Profile** details and **Portfolio** showcase.

---

## 8. Portrait Flip Interaction

- Implemented with two coordinated layers in Reference 2:
  1. **Interactive WebGL / 3D Canvas (`[data-contact-lanyard]`)**: Renders a hanging ribbed lanyard strap (`#202b2e` / `#293539`), metallic clip, and double-sided rounded ID badge (`1.6 : 2.25` aspect ratio) with spring-pendulum physics (`data-portrait` on front, `data-card-back` on back). Users can **grab and drag** the card to swing it or **click/tap** (`lanyardflip` event) to spin it 180° (`rotateY`) to reveal the `"Open to Work!"` holographic back card.
  2. **Accessible DOM Fallback & Keyboard Trigger (`button.intro-lanyard__fallback` + `.intro-lanyard__keyboard`)**: Toggles `aria-pressed="true" | "false"`, swapping `.intro-lanyard__front` and `.intro-lanyard__back` cleanly when WebGL is unavailable or `prefers-reduced-motion: reduce` is enabled.
- **Maitrik Asset Mapping**:
  - Front portrait: `/media/profile/maitrik.jpg` (respecting EXIF orientation `image-orientation: from-image`, cropped upright in the `1.6 : 2.25` badge).
  - Back card: `/media/profile/maitrik-back.png` (already features Maitrik's holographic `"Open to Work!"` lanyard pass design!).

---

## 9. Project Presentation & Gallery Behavior

- **Home Featured Projects (`#projects`)**:
  - Displays 3–6 featured items in a 3-column grid (`grid-template-columns: repeat(3, minmax(0, 1fr))`), each pairing an angled 3D visual stage above a torn-edge crumpled paper note (`.featured-note`).
  - Hovering the visual stage tracks cursor position (`pointermove`) to apply smooth 3D `rotateX`/`rotateY` tilt and subtle glare/preview motion (`transition: transform .45s cubic-bezier(.16,1,.3,1)`).
  - Clicking either the visual stage or the paper note title opens the dedicated Project Detail view (with hero banner, Context / Role / Period strip, detailed overview, screenshots, and tech/skill tags).
- **All Projects + Filtering (`/projects/` view)**:
  - Toggleable skill-tree filter bar (`Filter projects +`) displaying grouped category chips (e.g., `AI & Agents`, `Full-Stack Web`, `Games & Simulation` for Maitrik) with multi-select filtering and `Clear selection`.
- **XP Desktop Gallery & Certificates (`/gallery/` & `#gallery`)**:
  - On the Home page, 7–9 items appear inside classic teal-titlebar Windows frames (`.home-gallery-window`) floating over the green-hills XP wallpaper, with a bottom-right `View All Gallery` shortcut and bottom XP taskbar.
  - Clicking any window or item in the Gallery opens an interactive **Lightbox Dialog (`.art-dialog`)** displaying the high-resolution image (e.g., Maitrik's 9 hackathon & program certificates + project screenshots), title, issuer/year, description, category tags, and `Prev` / `Next` / `Close` (`ESC`) controls.

---

## 10. Component-by-Component Implementation Specification (for Maitrik Ghetiya)

When implementation begins (after approval of this research), the application will be structured as modular React + TypeScript components preserving both Reference 1's **Wall of Portfolios shell** and Reference 2's **complete embedded portfolio experience**, populated 100% with Maitrik Ghetiya's real data and repository assets:

| Component | Purpose & Reference Mapping | Maitrik Ghetiya Content Mapping |
|---|---|---|
| `WoPShellHeader` | Reference 1 top bar (`Wall of Portfolios` brand, search modal trigger, action buttons) | Search filters Maitrik's projects, skills & certificates; action links to Contact/Resume |
| `ProfileSidebar` | Reference 1 left sidebar (`.side_nav_default`) + mobile stacked header + `Profile` / `Portfolio` tabs | Avatar (`/media/profile/maitrik.jpg`), `Open to Work`, `Maitrik Ashokkumar Ghetiya`, `AI & Full-Stack Builder`, `Bengaluru, India`, `Quad AI School of Technology`, `Message` & `Bookmark` buttons |
| `ProfileModal` | Reference 1 `.ptm_modal` triggered by `Profile` tab | Full bio, `@maitrikghetiya`, Quad AI School of Technology & hackathon badges (Manus, Google, Neo4j, AWS/WeMakeDevs) |
| `PortfolioTopNav` | Reference 2 sticky torn-paper `.site-header` | Handwritten `MAITRIK GHETIYA` brand mark + `Projects`, `Certificates & Gallery`, `About Me`, `Contact` links + mobile drawer |
| `HeroIntroSection` | Reference 2 `.home-intro` 3-column split (`#f4f0e6` / `#e1e2e4` two-tone background) | Display title (`AI Systems & Full-Stack Builder`), Maitrik bio (`Quad AI School of Technology, Bengaluru`), interactive flipping `LanyardCard` (`maitrik.jpg` ↔ `maitrik-back.png`), `Explore my work` CTA, tilted lined notebook of featured organizations (`Manus`, `Google`, `Neo4j`, `AWS × WeMakeDevs`) |
| `LanyardCard` | Reference 2 `.home-intro__lanyard` | Interactive 3D tilt + drag swing + smooth 180° CSS/3D flip between portrait front & holographic `"Open to Work!"` back + keyboard `Flip portrait card` button |
| `SkillsNotebookSection` | Reference 2 `#skills` scroll-opening 3D notebook + sticky note + iridescent backdrop | Closed cover `"SKILLS"` opens on scroll into ruled spread with 3 domains (`AI & Agents`, `Full-Stack Web`, `Games & Interactive`) and clickable marker-capsule skills (`Bedrock & LLMs`, `GraphRAG / Neo4j`, `React & TypeScript`, `DynamoDB`, `WebRTC / Casting`, `Game Loops`, etc.) |
| `HazardTapeDivider` | Reference 2 `.featured-projects-divider` + `.all-projects-note` | Diagonal yellow/black `★ FEATURED PROJECTS ★` tape + `ALL PROJECTS →` sticker |
| `ProjectsSection` & `ProjectDetailModal` | Reference 2 `#projects` 3-column artifact + torn-paper note cards + `/projects/` tree filter | Maitrik's 6 real projects: **Castora Pro Studio**, **KiranaAI (किराना मुनीम)**, **Board Quiz (CBSE Class XII)**, **TeamMatch AI**, **AI Chess**, **Space Shooter Endless** (with Start + Gameplay toggle) |
| `XpGallerySection` & `LightboxDialog` | Reference 2 `#gallery` XP Bliss wallpaper + floating XP windows + XP taskbar + `/gallery/` filter + `.art-dialog` | Displays Maitrik's **9 verified certificates** (Manus, Google GSA, Neo4j Build Sprint, Neo4j GraphRAG, Agenthon 2026, Bharat Builds AWS, RevHack 2026, TinyFish, Vedam Alexa) + project media in interactive XP windows with full lightbox viewer |
| `AboutDeskSection` | Reference 2 `/about/` view (`About Me` nav target) | Wooden desk collage featuring Maitrik's `"PORTFOLIO BY MAITRIK GHETIYA"` newspaper sheet, Quad AI & hackathon timeline, and credentials |
| `ContactTvSection` & `ContactEnvelopeModal` | Reference 2 `#contact` rotating headline + 4 CRT TVs + `.contact-envelope` dialog | Rotating `Let's [Chat / Build / Collaborate / Connect]`, 4 interactive CRT screens (`Email`, `GitHub`, `LinkedIn / Hackathon`, `Resume`), plus animated torn-paper envelope letter modal with `maitrikghetiya@gmail.com` copy & `mailto:` |
| `PaperFooter` | Reference 2 `.paper-footer` with torn top edge | `© 2026 Maitrik Ashokkumar Ghetiya` + pixel-icon `Download CV / Contact` shortcut |

---

*Research complete. No application UI components have been implemented yet; awaiting confirmation to proceed with building.*
