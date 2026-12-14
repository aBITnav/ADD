# ADD — 100+ Unique Animated Dropdown Menus UI Inventory

An interactive, portfolio-grade showcase of **100 genuinely unique animated dropdown menus** built with pure HTML5, CSS3, and zero-dependency ES6 JavaScript—deployed live on GitHub Pages.

**Live Demo:** [https://abitnav.github.io/ADD/](https://abitnav.github.io/ADD/)

---

## Features

- **100 Unique Animated Dropdown Styles** (`.dd-001` – `.dd-100`) spanning **10 curated categories** (10 distinct designs each).
- **Interactive Gallery Studio:**
  - Sticky glassmorphic top bar with **Dark Mode (default) & Light Mode toggle** persisted in `localStorage`.
  - **Live Search** (`/` keyboard shortcut) across style names, IDs, motion types, and categories.
  - **Category Filter Pills** with live item counts.
  - **Open Mode Switch:** seamlessly toggle between **Click** and **Hover** interaction modes.
  - **Expand All / Close All** studio control for side-by-side comparison.
  - **Dynamic Z-Index Promotion:** opening any dropdown elevates its card cleanly above all neighboring cards so menus never clip.
  - **Live Selection Feedback Toast:** interactive notifications when selecting items, toggling multi-select checkboxes, picking swatches, switching workspaces, or triggering split actions.
  - **1-Click Copy Code Modal:** inspect and copy standalone **HTML**, **CSS**, or a **Full Snippet** for any of the 100 styles.
- **Zero Build Step:** Static HTML5 + CSS3 + ES6 JS served directly from `master` root (`/`) with zero external JS libraries.

---

## 10 Curated Categories (100 Styles)

| # | Category | Range | Highlights |
| :-: | :--- | :---: | :--- |
| 1 | **3D & Perspective** | `#001 – #010` | Origami Unfold, 3D Flip Down, Door Swing, Venetian Blinds, Cube Roll, Book Page Turn, Accordion Fold, Tilt Cascade, Card Deal, Ribbon Unroll |
| 2 | **Glass & Frosted** | `#011 – #020` | Frosted Glass Blur, Aurora Glass, Liquid Glass Pill, Acrylic Fluent, Ice Crystal, Smoked Dark Glass, Iridescent Border, Frosted Mega-Panel, Prism Glass, Mist Reveal |
| 3 | **Material & SaaS** | `#021 – #030` | Material 3 Tonal Elevation, Command Palette, Linear Action Menu, Notion Context Menu, Stripe Mega Card, Vercel Popover, GitHub Branch Picker, Figma Inspector, Slack Quick Switcher, Raycast List |
| 4 | **Spring & Physics** | `#031 – #040` | Elastic Bounce, Rubber Band Drop, Staggered Cascade, Jelly Pop, Slingshot Pull, Gravity Drop, Magnetic Lift, Swinging Sign, Spring Drawer, Whip Slide |
| 5 | **Morph & Clip-Path** | `#041 – #050` | Circle Iris Expand, Curtain Split, Diagonal Wipe, Liquid Pill Expand, Spotlight Reveal, Corner Unfurl, Diamond Expand, Shutter Slice, Horizontal Unroll, Ink Bleed |
| 6 | **Minimal & Editorial** | `#051 – #060` | Hairline Underline, Swiss Grid Menu, Typographic Shift, Monospace Brutalist, Paper Index Tab, Floating Pill Stack, Split Preview, Dot Indicator List, Ghost Border, Serif Magazine |
| 7 | **Neon & Cyber** | `#061 – #070` | Cyberpunk Glitch, Synthwave Glow, Terminal CLI Dropdown, Matrix Cascade, Laser Border Trace, Holographic Shift, LED Matrix, Vaporwave Gradient, Plasma Edge, Circuit Node |
| 8 | **Tactile & Retro** | `#071 – #080` | Neumorphic Soft UI, Claymorphic 3D Pill, Retro OS 95 Menu, Classic Aqua Pop, Mechanical Keycap, Brushed Metal, Sticky Note Stack, Embossed Card, Chalkboard Slate, Paper Ticket |
| 9 | **Rich Interactive** | `#081 – #090` | Searchable Filter Menu, Multi-Select Checkboxes, User Profile Card Menu, Notification Drawer, Theme Swatch Picker, Workspace Switcher, Status Dot Selector, Keyboard Shortcut Hints, Split Action Button, Nested Submenu |
| 10 | **Directional & Creative** | `#091 – #100` | Upward Pop-Up, Left Wing Slide, Right Wing Slide, Horizontal Ribbon Bar, Center Zoom Burst, Staircase Cascade, Pyramid Fan, Dual-Column Grid, Floating Dock Pop, Corner Radial |

---

## 2018 Origin Classics (Preserved Archive)

The original five pure-CSS staggered `@keyframes` demos that launched this repository in 2018 remain intact and accessible directly from the studio footer:

| Classic | Entry File | Animation Effect |
| :--- | :--- | :--- |
| **1. Slide Up** | [`dd1/animated dropdown.htm`](dd1/animated%20dropdown.htm) | Vertical slide (`translateY(60px)` → `0`) + fade |
| **2. Scale Pop** | [`dd2/dd2.htm`](dd2/dd2.htm) | Zoom-in (`scale(0)` → `scale(1)`) + fade |
| **3. Slide Left** | [`dd3/dd3.htm`](dd3/dd3.htm) | Horizontal slide (`translateX(70px)` → `0`) + fade |
| **4. Rotate & Slide** | [`dd4/dd4.htm`](dd4/dd4.htm) | Angled entry (`translateX(40px) rotate(45deg)`) + fade |
| **5. Zoom & Slide** | [`dd5/dd5.htm`](dd5/dd5.htm) | Zoom-out (`scale(3)` → `scale(0.6)`) + fade |

---

## Project Structure

```text
.
├── index.html          # Main 100+ Animated Dropdowns Interactive Studio
├── styles.css          # Material Design 3 + Glassmorphism studio theme (Dark/Light)
├── dropdowns.css       # 100 unique dropdown component styles (.dd-001 .. .dd-100)
├── dropdowns-data.js   # Structured metadata for all 10 categories × 10 styles
├── app.js              # Gallery filtering, search, rich interactions, z-index & code export
├── assets/
│   └── bg.jpg          # Shared 2018 classics backdrop
├── dd1/ .. dd5/        # Preserved 2018 pure-CSS origin classics
├── LICENSE
└── README.md
```

---

## Running Locally

Open [`index.html`](index.html) in any modern browser, or serve locally over HTTP:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## License

Licensed under the [MIT License](LICENSE).
