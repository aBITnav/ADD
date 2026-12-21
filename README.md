# ADD — 1,000+ Animated Dropdown Menus & Agentic Selectors Studio

An interactive, zero-dependency studio of **1,000 genuinely unique animated dropdown menus & agentic selectors** built with pure HTML5, CSS3, and ES6 JavaScript—combining **100 handcrafted motion archetypes × 10 design system aesthetic skins × 10 real-world use-case domains** (including **AI & Agentic**), complete with a live **Drag & Drop Studio Canvas**, **4-Format Export**, `catalog.json`, and `llms.txt`.

**Live Studio:** [https://eabhisoft.github.io/ADD/](https://eabhisoft.github.io/ADD/)  
**Agent Discovery (`llms.txt`):** [https://eabhisoft.github.io/ADD/llms.txt](https://eabhisoft.github.io/ADD/llms.txt)  
**Machine-Readable Catalog (`catalog.json`):** [https://eabhisoft.github.io/ADD/catalog.json](https://eabhisoft.github.io/ADD/catalog.json)

---

## Key Studio Features

- **1,000 Uniquely Named, Domain-Ready Dropdowns (`dd-0001` – `dd-1000`):**
  - Built on an orthogonal **100 × 10 × 10 matrix**: every single `(Animation Category, Design Skin, Use Case)` combination maps cleanly to a unique, live-rendered component with zero dead filters.
  - **100 Handcrafted Motion Archetypes** (`.dd-001` – `.dd-100`) preserved intact in [`dropdowns.css`](dropdowns.css).
  - **10 Design System Aesthetic Skins** (`.skin-material3`, `.skin-glass`, `.skin-neumorph`, `.skin-brutalist`, `.skin-cyber`, `.skin-minimal`, `.skin-clay`, `.skin-terminal`, `.skin-aurora`, `.skin-editorial`) in [`skins.css`](skins.css) supporting both Dark Mode and Light Mode.
  - **10 Real-World Use Cases** (100 tailored scenarios), led by **AI & Agentic** (*Model Router, Reasoning Effort, MCP Tool Picker, Swarm Role Assigner, Prompt Template, Context Scope, Autonomy Policy, Memory Tier, Eval Harness, Live Multimodal*).
- **60fps Performance at 1,000+ Scale:**
  - Smooth **36 cards per page** pagination + `"Load +36 More"` + live result counter (`Showing 1–36 of 1,000 styles`).
  - Automatic `IntersectionObserver` pausing offscreen CSS animations via `data-offscreen="true"`.
  - Dynamic `z-index` promotion on active dropdowns so menus never clip behind neighbors.
- **Interactive Drag & Drop Studio Canvas:**
  - Every gallery card is HTML5 `draggable="true"` (drop straight onto the sticky bottom **Drop Dock**) AND includes a 1-click **`+ Canvas`** button for mobile/touch users.
  - Switch between **6 live target App Frames**: *AI Agent Toolbar*, *SaaS Topbar*, *IDE Command Bar*, *E-Commerce Bar*, *Mobile Screen*, and *Blank Glass Stage*.
  - Test opening dropped dropdowns live, **drag-to-reorder**, and tweak **Trigger Label**, **Design Skin override**, **Accent Color**, **Size Scale**, **Animation Speed**, and **Custom Menu Items** in real time.
- **Multi-Format & Agentic Plug-and-Play Export (Every Card + Full Canvas):**
  1. **HTML + CSS** — zero-dependency standalone snippet (base primitives + archetype + skin CSS + toggle JS).
  2. **React / JSX** — clean functional component with state, keyboard `Escape`, and props.
  3. **Web Component** — self-contained Shadow DOM Custom Element (`<eabhi-dd-0001>` / `<eabhi-dropdown-studio>`).
  4. **Agentic JSON + AI Prompt** — structured component spec + 1-click prompt ready for Antigravity, Claude Code, or Cursor.
- **Seamless Dark Mode (Default) & Light Mode** persisted in `localStorage` across the Gallery, Drag & Drop Canvas, Inspector, Agentic API view, and Export Modal.

---

## Architecture Matrix (100 × 10 × 10 = 1,000)

### 10 Motion Categories (100 Archetypes)

| # | Category | Archetypes | Highlights |
| :-: | :--- | :---: | :--- |
| 1 | **3D & Perspective** | `.dd-001 – .dd-010` | Origami Unfold, 3D Flip Down, Door Swing, Venetian Blinds, Cube Roll, Book Page Turn, Accordion Fold, Tilt Cascade, Card Deal, Ribbon Unroll |
| 2 | **Glass & Frosted** | `.dd-011 – .dd-020` | Frosted Glass Blur, Aurora Glass, Liquid Glass Pill, Acrylic Fluent, Ice Crystal, Smoked Dark Glass, Iridescent Border, Frosted Mega-Panel, Prism Glass, Mist Reveal |
| 3 | **Material & SaaS** | `.dd-021 – .dd-030` | Material 3 Tonal Elevation, Command Palette, Linear Action Menu, Notion Context Menu, Stripe Mega Card, Vercel Popover, GitHub Branch Picker, Figma Inspector, Slack Quick Switcher, Raycast List |
| 4 | **Spring & Physics** | `.dd-031 – .dd-040` | Elastic Bounce, Rubber Band Drop, Staggered Cascade, Jelly Pop, Slingshot Pull, Gravity Drop, Magnetic Lift, Swinging Sign, Spring Drawer, Whip Slide |
| 5 | **Morph & Clip-Path** | `.dd-041 – .dd-050` | Circle Iris Expand, Curtain Split, Diagonal Wipe, Liquid Pill Expand, Spotlight Reveal, Corner Unfurl, Diamond Expand, Shutter Slice, Horizontal Unroll, Ink Bleed |
| 6 | **Minimal & Editorial** | `.dd-051 – .dd-060` | Hairline Underline, Swiss Grid Menu, Typographic Shift, Monospace Brutalist, Paper Index Tab, Floating Pill Stack, Split Preview, Dot Indicator List, Ghost Border, Serif Magazine |
| 7 | **Neon & Cyber** | `.dd-061 – .dd-070` | Cyberpunk Glitch, Synthwave Glow, Terminal CLI Dropdown, Matrix Cascade, Laser Border Trace, Holographic Shift, LED Matrix, Vaporwave Gradient, Plasma Edge, Circuit Node |
| 8 | **Tactile & Retro** | `.dd-071 – .dd-080` | Neumorphic Soft UI, Claymorphic 3D Pill, Retro OS 95 Menu, Classic Aqua Pop, Mechanical Keycap, Brushed Metal, Sticky Note Stack, Embossed Card, Chalkboard Slate, Paper Ticket |
| 9 | **Rich Interactive** | `.dd-081 – .dd-090` | Searchable Filter Menu, Multi-Select Checkboxes, User Profile Card Menu, Notification Drawer, Theme Swatch Picker, Workspace Switcher, Status Dot Selector, Keyboard Shortcut Hints, Split Action Button, Nested Submenu |
| 10 | **Directional & Creative** | `.dd-091 – .dd-100` | Upward Pop-Up, Left Wing Slide, Right Wing Slide, Horizontal Ribbon Bar, Center Zoom Burst, Staircase Cascade, Pyramid Fan, Dual-Column Grid, Floating Dock Pop, Corner Radial |

### 10 Design System Skins (`skins.css`) & 10 Use-Case Domains

| Design Skins (`100` each) | Use-Case Domains (`100` each) |
| :--- | :--- |
| `.skin-material3` — Material 3 Tonal | **AI & Agentic** (Model Router, Reasoning Effort, MCP Tools, Swarm Roles) |
| `.skin-glass` — Frosted Glass | **SaaS & Cloud** (Workspaces, Regions, RBAC, Feature Rollouts) |
| `.skin-neumorph` — Neumorphic Soft | **Fintech & Banking** (Multi-Currency, FX Rails, Order Execution) |
| `.skin-brutalist` — Neo-Brutalist | **Developer & IDE** (Git Branch, Runtime, Shell, Debugger, Diff) |
| `.skin-cyber` — Cyber Neon | **E-Commerce** (Sort, Size/Fit, Shipping Speed, Storefront Currency) |
| `.skin-minimal` — Swiss Minimal | **Media & Audio** (4K HDR Quality, Speed, Spatial EQ, Color LUTs) |
| `.skin-clay` — Claymorphic 3D | **Analytics & Data** (Time Window, SQL Engine, P95 Metrics, Cohorts) |
| `.skin-terminal` — Terminal CLI | **Gaming & 3D** (Ray Tracing, Matchmaking Server, WebGPU Shaders) |
| `.skin-aurora` — Aurora Prism | **Mobile & OS** (Focus Mode, ProMotion 120Hz, Power, Privacy) |
| `.skin-editorial` — Editorial Serif | **Editorial & Brand** (Editions, Type Scale, Citations, Print Proof) |

---

## Agentic Plug-and-Play (`llms.txt` & `catalog.json`)

AI coding agents (Antigravity, Claude Code, Cursor, Windsurf) can discover and drop any of the 1,000 components directly from GitHub Pages:

```text
Drop component dd-0001 from https://eabhisoft.github.io/ADD/catalog.json into my React app
following https://eabhisoft.github.io/ADD/llms.txt
```

Direct CDN-style static stylesheet links:

```html
<link rel="stylesheet" href="https://eabhisoft.github.io/ADD/dropdowns.css">
<link rel="stylesheet" href="https://eabhisoft.github.io/ADD/skins.css">
```

---

## 2018 Origin Classics (Preserved Archive)

The original five pure-CSS staggered `@keyframes` demos from 2018 remain preserved intact and accessible from the studio footer:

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
├── index.html          # 1,000+ Animated Dropdowns Studio (Gallery + Drag & Drop Canvas + Agentic API)
├── styles.css          # Studio design system (Dark/Light Mode, Workbench, Dock, Modal)
├── dropdowns.css       # 100 handcrafted dropdown archetypes (.dd-001 .. .dd-100)
├── skins.css           # 10 composable design system aesthetic skins (.skin-*) + IO offscreen pause
├── dropdowns-data.js   # 10 categories & 100 base archetype definitions
├── catalog-engine.js   # Orthogonal 100 × 10 × 10 expansion engine (1,000 unique components)
├── app.js              # 36-per-page pagination, IO observer, Drag & Drop Canvas & 4-format Exporter
├── catalog.json        # Machine-readable index of all 1,000 components (<= 600 KB)
├── llms.txt            # AI agent discovery & plug-and-play integration guide
├── assets/
│   └── bg.jpg          # Shared 2018 classics backdrop
├── dd1/ .. dd5/        # Preserved 2018 pure-CSS origin classics
├── LICENSE
└── README.md
```

---

## Running Locally

Open [`index.html`](index.html) directly or serve over local HTTP:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## License & Copyright

[![License: eAbhiSoft EASL-1.0](https://img.shields.io/badge/License-eAbhiSoft_EASL--1.0-6366f1?style=flat-square)](https://eabhisoft.github.io/eAbhiSoft/license.html)

**Copyright © 2018–2026 [eAbhiSoft](https://eabhisoft.github.io/eAbhiSoft/) — Founded by [Abhinav Jha (`aBITnav`)](https://github.com/aBITnav)**

This project is an official artifact under the **eAbhiSoft** umbrella, licensed under the **[eAbhiSoft Public License v1.0 (`EASL-1.0`)](LICENSE)** (`LicenseRef-EASL-1.0`) — see [COPYRIGHT.md](COPYRIGHT.md), [NOTICE](NOTICE), and the [Interactive License Portal](https://eabhisoft.github.io/eAbhiSoft/license.html).
