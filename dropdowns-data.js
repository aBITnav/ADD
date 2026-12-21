/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   ADD — 100+ Unique Animated Dropdown Menus UI Inventory
   Structured metadata for all 100 dropdowns across 10 curated categories
   ========================================================================== */

(function (global) {
  'use strict';

  const DROPDOWN_CATEGORIES = [
    {
      id: '3d-perspective',
      name: '3D & Perspective',
      shortName: '3D & Perspective',
      accent: '#818cf8',
      description: 'Hardware-accelerated rotateX/rotateY transforms, perspective hinges, and volumetric unfolds.'
    },
    {
      id: 'glass-frosted',
      name: 'Glass & Frosted',
      shortName: 'Glass & Frosted',
      accent: '#38bdf8',
      description: 'Translucent backdrop-filter panels, aurora refractions, liquid pills, and prism borders.'
    },
    {
      id: 'material-saas',
      name: 'Material & SaaS',
      shortName: 'Material & SaaS',
      accent: '#a78bfa',
      description: 'Production-grade enterprise menus inspired by Material 3, Linear, Notion, Stripe, Vercel & Figma.'
    },
    {
      id: 'spring-physics',
      name: 'Spring & Physics',
      shortName: 'Spring & Physics',
      accent: '#fb923c',
      description: 'Overshoot bezier curves, elastic squash-and-stretch, pendulum swings, and gravity physics.'
    },
    {
      id: 'morph-clip',
      name: 'Morph & Clip-Path',
      shortName: 'Morph & Clip-Path',
      accent: '#2dd4bf',
      description: 'Geometric mask reveals using polygon(), circle(), inset(), and fluid shape morphing.'
    },
    {
      id: 'minimal-editorial',
      name: 'Minimal & Editorial',
      shortName: 'Minimal & Editorial',
      accent: '#e2e8f0',
      description: 'Swiss typography, razor hairlines, brutalist mono grids, and refined print-inspired layouts.'
    },
    {
      id: 'neon-cyber',
      name: 'Neon & Cyber',
      shortName: 'Neon & Cyber',
      accent: '#f43f5e',
      description: 'CRT glitches, laser border sweeps, synthwave glows, terminal CLIs, and holographic shimmers.'
    },
    {
      id: 'tactile-retro',
      name: 'Tactile & Retro',
      shortName: 'Tactile & Retro',
      accent: '#facc15',
      description: 'Neumorphic depth, claymorphic softness, OS 95 bevels, mechanical keycaps, and physical stationery.'
    },
    {
      id: 'rich-interactive',
      name: 'Rich Interactive',
      shortName: 'Rich Interactive',
      accent: '#34d399',
      description: 'Stateful interactive patterns: live search, multi-select, swatches, split actions, and submenus.'
    },
    {
      id: 'directional-creative',
      name: 'Directional & Creative',
      shortName: 'Directional & Creative',
      accent: '#c084fc',
      description: 'Non-standard open vectors: upward pop-ups, side wings, horizontal ribbons, docks, and radial fans.'
    }
  ];

  const DROPDOWN_ITEMS = [
    /* ========================================================================
       1. 3D & Perspective (#001 – #010)
       ======================================================================== */
    {
      id: 1,
      code: '001',
      cls: 'dd-001',
      name: 'Origami Unfold',
      category: '3d-perspective',
      triggerLabel: 'Origami Menu',
      motion: 'rotateX · Hinge',
      desc: 'Menu items unfold downward sequentially like creased paper panels with realistic depth shadows.',
      stageTheme: 'default',
      items: [
        { label: 'Crease Layout', icon: '◇', meta: 'Fold' },
        { label: 'Paper Weight', icon: '▤', meta: '240g' },
        { label: 'Vertex Snap', icon: '❖', meta: '3D' },
        { label: 'Export Mesh', icon: '↗', meta: 'OBJ' }
      ]
    },
    {
      id: 2,
      code: '002',
      cls: 'dd-002',
      name: '3D Flip Down',
      category: '3d-perspective',
      triggerLabel: 'Flip Surface',
      motion: 'perspective · 90deg',
      desc: 'Whole menu flips down from the trigger bottom edge along the X-axis with crisp spring damping.',
      stageTheme: 'default',
      items: [
        { label: 'Overview', icon: '◈', meta: '01' },
        { label: 'Analytics', icon: '◩', meta: '02' },
        { label: 'Telemetry', icon: '◎', meta: '03' },
        { label: 'Settings', icon: '⚙', meta: '04' }
      ]
    },
    {
      id: 3,
      code: '003',
      cls: 'dd-003',
      name: 'Door Swing',
      category: '3d-perspective',
      triggerLabel: 'Open Hatch',
      motion: 'rotateY · Left Hinge',
      desc: 'Pivots open from the left vertical edge like a precision architectural glass-and-steel door.',
      stageTheme: 'default',
      items: [
        { label: 'Entrance Hall', icon: '▸', meta: 'F1' },
        { label: 'Studio Loft', icon: '▸', meta: 'F2' },
        { label: 'Gallery Wing', icon: '▸', meta: 'F3' },
        { label: 'Vault Access', icon: '▸', meta: 'F4' }
      ]
    },
    {
      id: 4,
      code: '004',
      cls: 'dd-004',
      name: 'Venetian Blinds',
      category: '3d-perspective',
      triggerLabel: 'Tilt Slats',
      motion: 'stagger · rotateX',
      desc: 'Individual slatted rows rotate open in rapid succession like motorized Venetian blinds.',
      stageTheme: 'default',
      items: [
        { label: 'Morning Light', icon: '☀', meta: '25%' },
        { label: 'Studio Glare', icon: '◐', meta: '50%' },
        { label: 'Cinema Dim', icon: '◑', meta: '75%' },
        { label: 'Blackout Mode', icon: '●', meta: '100%' }
      ]
    },
    {
      id: 5,
      code: '005',
      cls: 'dd-005',
      name: 'Cube Roll',
      category: '3d-perspective',
      triggerLabel: 'Roll Face',
      motion: 'translateZ · Cube',
      desc: 'Rotates into view across a 3D cubic depth axis with backface culling and specular sheen.',
      stageTheme: 'default',
      items: [
        { label: 'Front Face', icon: '▣', meta: '+Z' },
        { label: 'Top Plane', icon: '⬒', meta: '+Y' },
        { label: 'Right Wall', icon: '◧', meta: '+X' },
        { label: 'Isometric', icon: '⬢', meta: 'ISO' }
      ]
    },
    {
      id: 6,
      code: '006',
      cls: 'dd-006',
      name: 'Book Page Turn',
      category: '3d-perspective',
      triggerLabel: 'Chapters',
      motion: 'rotateY · Spine',
      desc: 'Sweeps out smoothly around a bound spine with warm page-edge shading and staggered lines.',
      stageTheme: 'default',
      items: [
        { label: 'Prologue', icon: '§', meta: 'p. 01' },
        { label: 'Typography', icon: '§', meta: 'p. 24' },
        { label: 'Grid Systems', icon: '§', meta: 'p. 68' },
        { label: 'Colophon', icon: '§', meta: 'p. 112' }
      ]
    },
    {
      id: 7,
      code: '007',
      cls: 'dd-007',
      name: 'Accordion Fold',
      category: '3d-perspective',
      triggerLabel: 'Unfold Stack',
      motion: 'alternating · Z-fold',
      desc: 'Odd and even items fold from opposite top/bottom hinges to create a crisp zig-zag bellows reveal.',
      stageTheme: 'default',
      items: [
        { label: 'Fold Alpha', icon: '⟁', meta: '+X' },
        { label: 'Fold Beta', icon: '⟀', meta: '-X' },
        { label: 'Fold Gamma', icon: '⟁', meta: '+X' },
        { label: 'Fold Delta', icon: '⟀', meta: '-X' }
      ]
    },
    {
      id: 8,
      code: '008',
      cls: 'dd-008',
      name: 'Tilt Cascade',
      category: '3d-perspective',
      triggerLabel: 'Cascade 3D',
      motion: 'rotate3d · Stagger',
      desc: 'Each row pitches diagonally in 3D space before snapping flush into a crisp floating card.',
      stageTheme: 'default',
      items: [
        { label: 'Layer 01', icon: '◰', meta: '40ms' },
        { label: 'Layer 02', icon: '◱', meta: '90ms' },
        { label: 'Layer 03', icon: '◲', meta: '140ms' },
        { label: 'Layer 04', icon: '◳', meta: '190ms' }
      ]
    },
    {
      id: 9,
      code: '009',
      cls: 'dd-009',
      name: 'Card Deal',
      category: '3d-perspective',
      triggerLabel: 'Deal Hand',
      motion: 'rotateZ · Pitch',
      desc: 'Menu items fan out from the trigger deck like freshly dealt playing cards settling into alignment.',
      stageTheme: 'default',
      items: [
        { label: 'Ace of Speed', icon: '♠', meta: 'A' },
        { label: 'Royal Flush', icon: '♥', meta: 'K' },
        { label: 'Diamond Cut', icon: '♦', meta: 'Q' },
        { label: 'Club Stack', icon: '♣', meta: 'J' }
      ]
    },
    {
      id: 10,
      code: '010',
      cls: 'dd-010',
      name: 'Ribbon Unroll',
      category: '3d-perspective',
      triggerLabel: 'Unroll Ribbon',
      motion: 'scaleY · Perspective',
      desc: 'Unfurls vertically like a silk scroll with curled specular edge highlights and gentle wave settle.',
      stageTheme: 'default',
      items: [
        { label: 'Silk Header', icon: '≈', meta: 'Top' },
        { label: 'Body Scroll', icon: '≈', meta: 'Mid' },
        { label: 'Embossed Seal', icon: '✦', meta: 'Sign' },
        { label: 'Archive Copy', icon: '↓', meta: 'PDF' }
      ]
    },

    /* ========================================================================
       2. Glass & Frosted (#011 – #020)
       ======================================================================== */
    {
      id: 11,
      code: '011',
      cls: 'dd-011',
      name: 'Frosted Glass Blur',
      category: 'glass-frosted',
      triggerLabel: 'Frosted Menu',
      motion: 'blur · Fade Lift',
      desc: 'Heavy backdrop blur with frosted hairline edge lighting and satin hover highlights.',
      stageTheme: 'glass',
      items: [
        { label: 'Glass Surface', icon: '◌', meta: '20px' },
        { label: 'Light Diffuse', icon: '☼', meta: 'Soft' },
        { label: 'Refract Layer', icon: '◈', meta: '1.4x' },
        { label: 'Export Token', icon: '↗', meta: 'CSS' }
      ]
    },
    {
      id: 12,
      code: '012',
      cls: 'dd-012',
      name: 'Aurora Glass',
      category: 'glass-frosted',
      triggerLabel: 'Aurora Panel',
      motion: 'shimmer · Float',
      desc: 'Translucent glass infused with slowly drifting northern-lights cyan, emerald, and violet mesh.',
      stageTheme: 'glass',
      items: [
        { label: 'Borealis Cyan', icon: '✦', meta: '#38bdf8' },
        { label: 'Polar Emerald', icon: '✦', meta: '#34d399' },
        { label: 'Nebula Violet', icon: '✦', meta: '#a78bfa' },
        { label: 'Zenith Glow', icon: '✦', meta: 'Live' }
      ]
    },
    {
      id: 13,
      code: '013',
      cls: 'dd-013',
      name: 'Liquid Glass Pill',
      category: 'glass-frosted',
      triggerLabel: 'Liquid Pill',
      motion: 'morph · Capsule',
      desc: 'High-gloss capsule geometry with inner specular rim light and organic fluid expansion.',
      stageTheme: 'glass',
      items: [
        { label: 'AirDrop Share', icon: '◎', meta: 'Near' },
        { label: 'Focus Mode', icon: '☾', meta: 'On' },
        { label: 'Spatial Audio', icon: '◈', meta: '3D' },
        { label: 'Display Sync', icon: '▢', meta: 'HDR' }
      ]
    },
    {
      id: 14,
      code: '014',
      cls: 'dd-014',
      name: 'Acrylic Fluent',
      category: 'glass-frosted',
      triggerLabel: 'Fluent Acrylic',
      motion: 'slide · Reveal',
      desc: 'Inspired by Fluent Design acrylic material with fine luminance texture and accent left indicator.',
      stageTheme: 'glass',
      items: [
        { label: 'Pin to Start', icon: '⊞', meta: '' },
        { label: 'Open Terminal', icon: '>_', meta: 'Ctrl+`' },
        { label: 'Snap Layout', icon: '◫', meta: 'Win+Z' },
        { label: 'Properties', icon: 'ⓘ', meta: 'Alt+↵' }
      ]
    },
    {
      id: 15,
      code: '015',
      cls: 'dd-015',
      name: 'Ice Crystal',
      category: 'glass-frosted',
      triggerLabel: 'Crystallize',
      motion: 'facet · Scale',
      desc: 'Crystalline frost border with razor-crisp glacial highlights and sharp diagonal shimmer sweep.',
      stageTheme: 'glass',
      items: [
        { label: 'Glacier Point', icon: '❄', meta: '-4°C' },
        { label: 'Frost Vector', icon: '❖', meta: '0.8' },
        { label: 'Zero Kelvin', icon: '✧', meta: 'Ice' },
        { label: 'Refract Beam', icon: '◇', meta: '45°' }
      ]
    },
    {
      id: 16,
      code: '016',
      cls: 'dd-016',
      name: 'Smoked Dark Glass',
      category: 'glass-frosted',
      triggerLabel: 'Obsidian Glass',
      motion: 'depth · Drop',
      desc: 'Deep tinted obsidian glass with ultra-subtle top bevel specular and quiet luxury micro-hover.',
      stageTheme: 'glass',
      items: [
        { label: 'Stealth Mode', icon: '●', meta: 'Pro' },
        { label: 'Private Vault', icon: '⛨', meta: 'AES' },
        { label: 'Audit Trail', icon: '≡', meta: 'Log' },
        { label: 'Lock Session', icon: '⏻', meta: '⌘L' }
      ]
    },
    {
      id: 17,
      code: '017',
      cls: 'dd-017',
      name: 'Iridescent Border',
      category: 'glass-frosted',
      triggerLabel: 'Iridescent',
      motion: 'conic · Glow',
      desc: 'Frosted interior framed by an animated rainbow-chromatic gradient rim that shifts smoothly.',
      stageTheme: 'glass',
      items: [
        { label: 'Chroma Engine', icon: '◈', meta: 'P3' },
        { label: 'Spectral Mesh', icon: '◉', meta: '16-bit' },
        { label: 'Hue Pipeline', icon: '◐', meta: 'OKLCH' },
        { label: 'Export Shader', icon: '↗', meta: 'GLSL' }
      ]
    },
    {
      id: 18,
      code: '018',
      cls: 'dd-018',
      name: 'Frosted Mega-Panel',
      category: 'glass-frosted',
      triggerLabel: 'Solutions',
      motion: 'expand · 2-Col',
      desc: 'Wide frosted glass mega-dropdown displaying structured two-column tiles with subtitles.',
      stageTheme: 'glass',
      wide: true,
      items: [
        { label: 'Cloud Edge', icon: '☁', sub: 'Global 35ms routing' },
        { label: 'Vector DB', icon: '◈', sub: 'Sub-ms embeddings' },
        { label: 'Auth Shield', icon: '⛨', sub: 'Passkeys & SSO' },
        { label: 'Realtime', icon: '⚡', sub: 'WebSocket rooms' }
      ]
    },
    {
      id: 19,
      code: '019',
      cls: 'dd-019',
      name: 'Prism Glass',
      category: 'glass-frosted',
      triggerLabel: 'Prism Split',
      motion: 'skew · Refract',
      desc: 'Menu enters through a subtle chromatic refraction shift with angled prism glare bands.',
      stageTheme: 'glass',
      items: [
        { label: 'Red Channel', icon: '◢', meta: '650nm' },
        { label: 'Green Channel', icon: '◢', meta: '532nm' },
        { label: 'Blue Channel', icon: '◢', meta: '450nm' },
        { label: 'White Light', icon: '◇', meta: 'Full' }
      ]
    },
    {
      id: 20,
      code: '020',
      cls: 'dd-020',
      name: 'Mist Reveal',
      category: 'glass-frosted',
      triggerLabel: 'Reveal Mist',
      motion: 'filter · Blur-Out',
      desc: 'Rows emerge from atmospheric Gaussian mist, snapping into razor focus in soft staggered waves.',
      stageTheme: 'glass',
      items: [
        { label: 'Morning Fog', icon: '≈', meta: '0.2s' },
        { label: 'Cloud Layer', icon: '☁', meta: '0.3s' },
        { label: 'Clear Horizon', icon: '◌', meta: '0.4s' },
        { label: 'Alpine Peak', icon: '▲', meta: '0.5s' }
      ]
    },

    /* ========================================================================
       3. Material & SaaS (#021 – #030)
       ======================================================================== */
    {
      id: 21,
      code: '021',
      cls: 'dd-021',
      name: 'Material 3 Tonal Elevation',
      category: 'material-saas',
      triggerLabel: 'M3 Actions',
      motion: 'emphasized · M3',
      desc: 'Material Design 3 tonal surface container with emphasized decelerate easing and pill state layers.',
      stageTheme: 'default',
      items: [
        { label: 'Edit document', icon: '✎', meta: 'E' },
        { label: 'Duplicate copy', icon: '❐', meta: 'D' },
        { label: 'Share access', icon: '↗', meta: 'S' },
        { label: 'Move to trash', icon: '✕', meta: 'Del', danger: true }
      ]
    },
    {
      id: 22,
      code: '022',
      cls: 'dd-022',
      name: 'Command Palette',
      category: 'material-saas',
      triggerLabel: '⌘K Commands',
      motion: 'scale · Crisp',
      desc: 'Developer-grade command menu with header bar, grouped actions, and crisp keyboard badges.',
      stageTheme: 'default',
      items: [
        { label: 'Jump to File', icon: '⌕', meta: '⌘P' },
        { label: 'Run Build Task', icon: '▶', meta: '⌘B' },
        { label: 'Toggle Theme', icon: '◐', meta: '⌘T' },
        { label: 'Deploy Preview', icon: '▲', meta: '⌘⇧D' }
      ]
    },
    {
      id: 23,
      code: '023',
      cls: 'dd-023',
      name: 'Linear Action Menu',
      category: 'material-saas',
      triggerLabel: 'Issue Status',
      motion: 'micro · Tight',
      desc: 'Ultra-crisp monochrome SaaS menu with subtle border elevation, status glyphs, and single-key hints.',
      stageTheme: 'default',
      items: [
        { label: 'Backlog', icon: '◌', meta: '1' },
        { label: 'In Progress', icon: '◑', meta: '2' },
        { label: 'In Review', icon: '◎', meta: '3' },
        { label: 'Completed', icon: '●', meta: '4' }
      ]
    },
    {
      id: 24,
      code: '024',
      cls: 'dd-024',
      name: 'Notion Context Menu',
      category: 'material-saas',
      triggerLabel: 'Block Options',
      motion: 'soft · Float',
      desc: 'Clean editorial workspace menu with gentle rounded hover blocks, dividers, and muted captions.',
      stageTheme: 'default',
      items: [
        { label: 'Turn into Heading', icon: 'H1', meta: '⌘⌥1' },
        { label: 'Copy block link', icon: '∞', meta: '⌥⇧L' },
        { label: 'Add comment', icon: '💬', meta: '⌘⇧M' },
        { label: 'Delete block', icon: '⌫', meta: 'Del', danger: true }
      ]
    },
    {
      id: 25,
      code: '025',
      cls: 'dd-025',
      name: 'Stripe Mega Card',
      category: 'material-saas',
      triggerLabel: 'Products',
      motion: 'arrow · Tilt Pop',
      desc: 'Iconic top-caret floating card with vibrant icon badges, two-line descriptions, and smooth elevation.',
      stageTheme: 'default',
      wide: true,
      items: [
        { label: 'Payments', icon: '💳', sub: 'Global checkout APIs' },
        { label: 'Billing', icon: '↻', sub: 'Usage & subscriptions' },
        { label: 'Connect', icon: '⇄', sub: 'Marketplace payouts' },
        { label: 'Radar', icon: '◎', sub: 'ML fraud prevention' }
      ]
    },
    {
      id: 26,
      code: '026',
      cls: 'dd-026',
      name: 'Vercel Popover',
      category: 'material-saas',
      triggerLabel: 'Deployment',
      motion: 'minimal · Snap',
      desc: 'High-contrast monochrome popover with razor 1px borders, crisp typography, and zero visual clutter.',
      stageTheme: 'default',
      items: [
        { label: 'Inspect Build', icon: '▲', meta: 'Ready' },
        { label: 'Runtime Logs', icon: '≡', meta: 'Live' },
        { label: 'Promote to Prod', icon: '↑', meta: 'Main' },
        { label: 'Instant Rollback', icon: '↺', meta: 'v2.4' }
      ]
    },
    {
      id: 27,
      code: '027',
      cls: 'dd-027',
      name: 'GitHub Branch Picker',
      category: 'material-saas',
      triggerLabel: '⎇ main',
      motion: 'panel · Slide',
      desc: 'Familiar VCS branch selector with monospace branch names, active checkmark, and default pill.',
      stageTheme: 'default',
      items: [
        { label: 'main', icon: '✓', meta: 'default' },
        { label: 'feat/dropdowns', icon: '⎇', meta: 'ahead 4' },
        { label: 'fix/z-index', icon: '⎇', meta: 'merged' },
        { label: 'release/v2.0', icon: '⚑', meta: 'tag' }
      ]
    },
    {
      id: 28,
      code: '028',
      cls: 'dd-028',
      name: 'Figma Inspector',
      category: 'material-saas',
      triggerLabel: 'Blend Mode',
      motion: 'compact · Precision',
      desc: 'Dense dark canvas tool menu with cobalt blue selection bar and compact design-tool ergonomics.',
      stageTheme: 'default',
      items: [
        { label: 'Pass Through', icon: '✓', meta: '100%' },
        { label: 'Multiply', icon: '×', meta: 'Dark' },
        { label: 'Screen', icon: '☼', meta: 'Light' },
        { label: 'Overlay', icon: '◐', meta: 'Mix' }
      ]
    },
    {
      id: 29,
      code: '029',
      cls: 'dd-029',
      name: 'Slack Quick Switcher',
      category: 'material-saas',
      triggerLabel: '# channels',
      motion: 'pop · Smooth',
      desc: 'Channel jump menu featuring crisp unread indicators, workspace pills, and friendly rounded rows.',
      stageTheme: 'default',
      items: [
        { label: '# design-systems', icon: '●', meta: '3 new' },
        { label: '# frontend-eng', icon: '#', meta: '12 online' },
        { label: '# launches', icon: '★', meta: 'pinned' },
        { label: '@ abhinav', icon: '◉', meta: 'DM' }
      ]
    },
    {
      id: 30,
      code: '030',
      cls: 'dd-030',
      name: 'Raycast List',
      category: 'material-saas',
      triggerLabel: 'Extensions',
      motion: 'glow · Glide',
      desc: 'Sleek launcher dropdown with coral accent selection glow, sleek icon tiles, and footer hint bar.',
      stageTheme: 'default',
      items: [
        { label: 'Clipboard History', icon: '📋', meta: 'App' },
        { label: 'Window Manager', icon: '◫', meta: 'Grid' },
        { label: 'Color Picker', icon: '◉', meta: 'HEX' },
        { label: 'Snippets Vault', icon: '{}', meta: 'Sync' }
      ]
    },

    /* ========================================================================
       4. Spring & Physics (#031 – #040)
       ======================================================================== */
    {
      id: 31,
      code: '031',
      cls: 'dd-031',
      name: 'Elastic Bounce',
      category: 'spring-physics',
      triggerLabel: 'Elastic Pop',
      motion: 'spring · Overshoot',
      desc: 'Keyframed spring overshoot that stretches past target scale before settling into crisp equilibrium.',
      stageTheme: 'default',
      items: [
        { label: 'Stiffness 320', icon: '◉', meta: 'k' },
        { label: 'Damping 18', icon: '◎', meta: 'ζ' },
        { label: 'Mass 1.0', icon: '●', meta: 'm' },
        { label: 'Velocity 14', icon: '→', meta: 'v₀' }
      ]
    },
    {
      id: 32,
      code: '032',
      cls: 'dd-032',
      name: 'Rubber Band Drop',
      category: 'spring-physics',
      triggerLabel: 'Snap Band',
      motion: 'squash · Stretch',
      desc: 'Volume-preserving horizontal/vertical squash-and-stretch animation on every open transition.',
      stageTheme: 'default',
      items: [
        { label: 'Tension High', icon: '↕', meta: '1.14x' },
        { label: 'Recoil Fast', icon: '↔', meta: '0.92x' },
        { label: 'Flex Polymer', icon: '∿', meta: 'Soft' },
        { label: 'Rest State', icon: '●', meta: '1.00x' }
      ]
    },
    {
      id: 33,
      code: '033',
      cls: 'dd-033',
      name: 'Staggered Cascade',
      category: 'spring-physics',
      triggerLabel: 'Cascade List',
      motion: 'stagger · Wave',
      desc: 'Each row leaps in with progressive spring delay, creating a fluid waterfall ripple down the menu.',
      stageTheme: 'default',
      items: [
        { label: 'Wave One', icon: '①', meta: '0ms' },
        { label: 'Wave Two', icon: '②', meta: '65ms' },
        { label: 'Wave Three', icon: '③', meta: '130ms' },
        { label: 'Wave Four', icon: '④', meta: '195ms' }
      ]
    },
    {
      id: 34,
      code: '034',
      cls: 'dd-034',
      name: 'Jelly Pop',
      category: 'spring-physics',
      triggerLabel: 'Jelly Menu',
      motion: 'wobble · Skew',
      desc: 'Playful gelatinous wobble combining slight skew oscillation and plump tactile rounded geometry.',
      stageTheme: 'default',
      items: [
        { label: 'Citrus Gel', icon: '●', meta: 'Soft' },
        { label: 'Berry Bounce', icon: '●', meta: 'Plump' },
        { label: 'Mint Spring', icon: '●', meta: 'Cool' },
        { label: 'Mango Pop', icon: '●', meta: 'Zest' }
      ]
    },
    {
      id: 35,
      code: '035',
      cls: 'dd-035',
      name: 'Slingshot Pull',
      category: 'spring-physics',
      triggerLabel: 'Launch Menu',
      motion: 'anticipation · Snap',
      desc: 'Pulls slightly upward in anticipation before slingshotting downward into its anchored rest position.',
      stageTheme: 'default',
      items: [
        { label: 'Pull Back', icon: '↑', meta: '-12px' },
        { label: 'Release', icon: '↓', meta: 'Fast' },
        { label: 'Apex Surge', icon: '⚡', meta: 'Peak' },
        { label: 'Lock Target', icon: '◎', meta: 'Done' }
      ]
    },
    {
      id: 36,
      code: '036',
      cls: 'dd-036',
      name: 'Gravity Drop',
      category: 'spring-physics',
      triggerLabel: 'Drop Weight',
      motion: 'bounce · Floor',
      desc: 'Accelerates under simulated gravity and bounces twice off an invisible floor before coming to rest.',
      stageTheme: 'default',
      items: [
        { label: 'Earth 9.81', icon: '↓', meta: 'm/s²' },
        { label: 'Moon 1.62', icon: '☾', meta: 'm/s²' },
        { label: 'Mars 3.72', icon: '♂', meta: 'm/s²' },
        { label: 'Zero-G Float', icon: '◌', meta: '0.00' }
      ]
    },
    {
      id: 37,
      code: '037',
      cls: 'dd-037',
      name: 'Magnetic Lift',
      category: 'spring-physics',
      triggerLabel: 'Magnetize',
      motion: 'hover · Levitate',
      desc: 'Items snap into formation magnetically and levitate smoothly toward the pointer on hover.',
      stageTheme: 'default',
      items: [
        { label: 'North Pole', icon: '⊕', meta: '+4T' },
        { label: 'South Pole', icon: '⊖', meta: '-4T' },
        { label: 'Flux Field', icon: '◈', meta: 'Loop' },
        { label: 'Snap Detent', icon: '◎', meta: 'Lock' }
      ]
    },
    {
      id: 38,
      code: '038',
      cls: 'dd-038',
      name: 'Swinging Sign',
      category: 'spring-physics',
      triggerLabel: 'Hanging Sign',
      motion: 'pendulum · rotateZ',
      desc: 'Dangles from a top-center pivot pin and oscillates left-to-right like a shopfront sign in the breeze.',
      stageTheme: 'default',
      items: [
        { label: 'Open Studio', icon: '✦', meta: 'Now' },
        { label: 'Daily Menu', icon: '≡', meta: 'Fresh' },
        { label: 'Workshop', icon: '⚙', meta: '2PM' },
        { label: 'Contact Desk', icon: '✉', meta: 'Info' }
      ]
    },
    {
      id: 39,
      code: '039',
      cls: 'dd-039',
      name: 'Spring Drawer',
      category: 'spring-physics',
      triggerLabel: 'Pull Drawer',
      motion: 'slideY · Overshoot',
      desc: 'Slides smoothly out from beneath the trigger lip like a precision soft-close cabinet drawer.',
      stageTheme: 'default',
      items: [
        { label: 'Top Tray', icon: '▭', meta: 'Slot 1' },
        { label: 'Components', icon: '▭', meta: 'Slot 2' },
        { label: 'Templates', icon: '▭', meta: 'Slot 3' },
        { label: 'Archive Bin', icon: '▭', meta: 'Slot 4' }
      ]
    },
    {
      id: 40,
      code: '040',
      cls: 'dd-040',
      name: 'Whip Slide',
      category: 'spring-physics',
      triggerLabel: 'Whip Action',
      motion: 'skewX · Velocity',
      desc: 'Items streak in laterally with speed-induced skew shear and snap upright with crisp inertial braking.',
      stageTheme: 'default',
      items: [
        { label: 'Sprint Start', icon: '»', meta: '0.1s' },
        { label: 'Turbo Boost', icon: '»', meta: '0.2s' },
        { label: 'Drift Corner', icon: '»', meta: '0.3s' },
        { label: 'Photo Finish', icon: '⚑', meta: '0.4s' }
      ]
    },

    /* ========================================================================
       5. Morph & Clip-Path (#041 – #050)
       ======================================================================== */
    {
      id: 41,
      code: '041',
      cls: 'dd-041',
      name: 'Circle Iris Expand',
      category: 'morph-clip',
      triggerLabel: 'Iris Reveal',
      motion: 'clip · circle()',
      desc: 'Expands radially outward from the trigger point using a smooth circular clip-path aperture.',
      stageTheme: 'default',
      items: [
        { label: 'Aperture f/1.4', icon: '◎', meta: 'Wide' },
        { label: 'Focal 50mm', icon: '◉', meta: 'Prime' },
        { label: 'Shutter 1/500', icon: '◐', meta: 'Fast' },
        { label: 'RAW Capture', icon: '▣', meta: 'DNG' }
      ]
    },
    {
      id: 42,
      code: '042',
      cls: 'dd-042',
      name: 'Curtain Split',
      category: 'morph-clip',
      triggerLabel: 'Part Curtain',
      motion: 'clip · inset() X',
      desc: 'Unveils from the vertical center line outward like velvet stage curtains parting on opening night.',
      stageTheme: 'default',
      items: [
        { label: 'Act I: Overture', icon: '◈', meta: '08:00' },
        { label: 'Act II: Rising', icon: '◈', meta: '08:45' },
        { label: 'Intermission', icon: '◇', meta: '09:30' },
        { label: 'Grand Finale', icon: '✦', meta: '10:00' }
      ]
    },
    {
      id: 43,
      code: '043',
      cls: 'dd-043',
      name: 'Diagonal Wipe',
      category: 'morph-clip',
      triggerLabel: 'Diagonal Sweep',
      motion: 'clip · polygon()',
      desc: 'Slices open cleanly along a crisp 45-degree diagonal polygon vector from top-left to bottom-right.',
      stageTheme: 'default',
      items: [
        { label: 'Vector Cut', icon: '⟋', meta: '45°' },
        { label: 'Mask Layer', icon: '◩', meta: 'SVG' },
        { label: 'Edge Anti-Alias', icon: '◈', meta: 'On' },
        { label: 'Export Path', icon: '↗', meta: 'Clip' }
      ]
    },
    {
      id: 44,
      code: '044',
      cls: 'dd-044',
      name: 'Liquid Pill Expand',
      category: 'morph-clip',
      triggerLabel: 'Morph Pill',
      motion: 'radius · Fluid',
      desc: 'Smoothly morphs from a tight rounded capsule into an airy contoured menu card with aqua border.',
      stageTheme: 'default',
      items: [
        { label: 'Surface Flow', icon: '●', meta: 'Fluid' },
        { label: 'Radius Blend', icon: '◯', meta: '24px' },
        { label: 'Cohesion', icon: '◎', meta: 'High' },
        { label: 'Settle Mesh', icon: '◈', meta: 'Auto' }
      ]
    },
    {
      id: 45,
      code: '045',
      cls: 'dd-045',
      name: 'Spotlight Reveal',
      category: 'morph-clip',
      triggerLabel: 'Spotlight',
      motion: 'ellipse · Beam',
      desc: 'Sweeps open through an elliptical beam mask accompanied by a subtle overhead radial spotlight glow.',
      stageTheme: 'default',
      items: [
        { label: 'Key Light', icon: '☀', meta: '100%' },
        { label: 'Fill Beam', icon: '☼', meta: '60%' },
        { label: 'Rim Accent', icon: '◐', meta: '40%' },
        { label: 'Stage Dim', icon: '☾', meta: '15%' }
      ]
    },
    {
      id: 46,
      code: '046',
      cls: 'dd-046',
      name: 'Corner Unfurl',
      category: 'morph-clip',
      triggerLabel: 'Unfurl Corner',
      motion: 'clip · Origin TL',
      desc: 'Unfurls organically from the top-left anchor corner with rounded inset clipping and item glide.',
      stageTheme: 'default',
      items: [
        { label: 'Anchor Top-Left', icon: '⌜', meta: '0,0' },
        { label: 'Expand Width', icon: '→', meta: '220px' },
        { label: 'Expand Height', icon: '↓', meta: 'Auto' },
        { label: 'Seal Corners', icon: '⌟', meta: '14px' }
      ]
    },
    {
      id: 47,
      code: '047',
      cls: 'dd-047',
      name: 'Diamond Expand',
      category: 'morph-clip',
      triggerLabel: 'Diamond Mask',
      motion: 'clip · Rhombus',
      desc: 'Blossoms outward from a center diamond polygon until the full rectangular container locks in.',
      stageTheme: 'default',
      items: [
        { label: 'Facet North', icon: '◆', meta: '0°' },
        { label: 'Facet East', icon: '◆', meta: '90°' },
        { label: 'Facet South', icon: '◆', meta: '180°' },
        { label: 'Facet West', icon: '◆', meta: '270°' }
      ]
    },
    {
      id: 48,
      code: '048',
      cls: 'dd-048',
      name: 'Shutter Slice',
      category: 'morph-clip',
      triggerLabel: 'Snap Shutter',
      motion: 'clip · Blade',
      desc: 'Each row slices open horizontally via alternating left-and-right inset clips like a camera shutter.',
      stageTheme: 'default',
      items: [
        { label: 'Blade 01', icon: '▬', meta: 'L→R' },
        { label: 'Blade 02', icon: '▬', meta: 'R→L' },
        { label: 'Blade 03', icon: '▬', meta: 'L→R' },
        { label: 'Blade 04', icon: '▬', meta: 'R→L' }
      ]
    },
    {
      id: 49,
      code: '049',
      cls: 'dd-049',
      name: 'Horizontal Unroll',
      category: 'morph-clip',
      triggerLabel: 'Unroll Sheet',
      motion: 'clip · inset() R',
      desc: 'Unrolls smoothly from left to right like an architectural blueprint unspooling across a drafting desk.',
      stageTheme: 'default',
      items: [
        { label: 'Floorplan A', icon: '⊞', meta: '1:50' },
        { label: 'Elevation B', icon: '⊟', meta: '1:100' },
        { label: 'Section Cut', icon: '◫', meta: 'CAD' },
        { label: 'Plot Sheet', icon: '↗', meta: 'A1' }
      ]
    },
    {
      id: 50,
      code: '050',
      cls: 'dd-050',
      name: 'Ink Bleed',
      category: 'morph-clip',
      triggerLabel: 'Ink Drop',
      motion: 'circle · Saturate',
      desc: 'Spreads organically from top center like fountain pen ink diffusing cleanly onto archival cotton stock.',
      stageTheme: 'default',
      items: [
        { label: 'Sumi Black', icon: '●', meta: 'Ink' },
        { label: 'Indigo Wash', icon: '●', meta: 'Dip' },
        { label: 'Sepia Nib', icon: '●', meta: '0.5mm' },
        { label: 'Blot Dry', icon: '◌', meta: 'Matte' }
      ]
    },

    /* ========================================================================
       6. Minimal & Editorial (#051 – #060)
       ======================================================================== */
    {
      id: 51,
      code: '051',
      cls: 'dd-051',
      name: 'Hairline Underline',
      category: 'minimal-editorial',
      triggerLabel: 'Navigation',
      motion: 'line · Draw',
      desc: 'Zero-fill ultra-minimal trigger with a drawing bottom hairline and quiet razor-bordered dropdown.',
      stageTheme: 'default',
      items: [
        { label: 'Manifesto', icon: '', meta: '01' },
        { label: 'Monograph', icon: '', meta: '02' },
        { label: 'Exhibitions', icon: '', meta: '03' },
        { label: 'Inquiries', icon: '', meta: '04' }
      ]
    },
    {
      id: 52,
      code: '052',
      cls: 'dd-052',
      name: 'Swiss Grid Menu',
      category: 'minimal-editorial',
      triggerLabel: 'INDEX / 04',
      motion: 'grid · Sharp',
      desc: 'International Typographic Style menu with stark rules, red Swiss index numbers, and crisp alignment.',
      stageTheme: 'default',
      items: [
        { label: 'ZÜRICH', icon: '01', meta: 'CH' },
        { label: 'BASEL', icon: '02', meta: 'CH' },
        { label: 'BERLIN', icon: '03', meta: 'DE' },
        { label: 'TOKYO', icon: '04', meta: 'JP' }
      ]
    },
    {
      id: 53,
      code: '053',
      cls: 'dd-053',
      name: 'Typographic Shift',
      category: 'minimal-editorial',
      triggerLabel: 'Editorial',
      motion: 'tracking · Slide',
      desc: 'Items slide in softly and expand their letter-spacing and rightward indent smoothly on hover.',
      stageTheme: 'default',
      items: [
        { label: 'Architecture', icon: '—', meta: '12' },
        { label: 'Industrial', icon: '—', meta: '08' },
        { label: 'Photography', icon: '—', meta: '19' },
        { label: 'Typography', icon: '—', meta: '24' }
      ]
    },
    {
      id: 54,
      code: '054',
      cls: 'dd-054',
      name: 'Monospace Brutalist',
      category: 'minimal-editorial',
      triggerLabel: '[ MENU ]',
      motion: 'hard · Offset',
      desc: 'Raw neo-brutalist slab with solid hard-offset drop shadow, thick 2px borders, and crisp instant snap.',
      stageTheme: 'default',
      items: [
        { label: 'RAW_INDEX', icon: '>', meta: '00' },
        { label: 'BUILD_LOG', icon: '>', meta: '01' },
        { label: 'SPEC_DOC', icon: '>', meta: '02' },
        { label: 'EXIT_SYS', icon: '>', meta: '99' }
      ]
    },
    {
      id: 55,
      code: '055',
      cls: 'dd-055',
      name: 'Paper Index Tab',
      category: 'minimal-editorial',
      triggerLabel: 'Archive Tab',
      motion: 'folder · Lift',
      desc: 'Archival manila-and-ink file folder tab that seamlessly connects with its slotted dossier card below.',
      stageTheme: 'default',
      items: [
        { label: 'Folder A-12', icon: '▤', meta: '1998' },
        { label: 'Folder B-07', icon: '▤', meta: '2004' },
        { label: 'Folder C-19', icon: '▤', meta: '2018' },
        { label: 'Folder D-26', icon: '▤', meta: '2026' }
      ]
    },
    {
      id: 56,
      code: '056',
      cls: 'dd-056',
      name: 'Floating Pill Stack',
      category: 'minimal-editorial',
      triggerLabel: 'Quick Pills',
      motion: 'detach · Float',
      desc: 'Ditches the outer box completely—renders individual floating capsule pills that cascade apart.',
      stageTheme: 'default',
      items: [
        { label: 'Minimalism', icon: '○', meta: '' },
        { label: 'Whitespace', icon: '○', meta: '' },
        { label: 'Proportion', icon: '○', meta: '' },
        { label: 'Balance', icon: '○', meta: '' }
      ]
    },
    {
      id: 57,
      code: '057',
      cls: 'dd-057',
      name: 'Split Preview',
      category: 'minimal-editorial',
      triggerLabel: 'Catalogue',
      motion: 'split · Editorial',
      desc: 'Two-zone editorial sheet pairing a clean numbered menu with an inline typographic feature sidebar.',
      stageTheme: 'default',
      wide: true,
      items: [
        { label: 'Issue 01', icon: 'I', sub: 'Form & Function' },
        { label: 'Issue 02', icon: 'II', sub: 'Light & Shadow' },
        { label: 'Issue 03', icon: 'III', sub: 'Motion Craft' },
        { label: 'Issue 04', icon: 'IV', sub: 'Color Theory' }
      ]
    },
    {
      id: 58,
      code: '058',
      cls: 'dd-058',
      name: 'Dot Indicator List',
      category: 'minimal-editorial',
      triggerLabel: 'Sections',
      motion: 'dot · Scale',
      desc: 'Minimal typographic list where a crisp accent dot scales smoothly into focus beside the active row.',
      stageTheme: 'default',
      items: [
        { label: 'Introduction', icon: '•', meta: '01' },
        { label: 'Methodology', icon: '•', meta: '02' },
        { label: 'Case Studies', icon: '•', meta: '03' },
        { label: 'References', icon: '•', meta: '04' }
      ]
    },
    {
      id: 59,
      code: '059',
      cls: 'dd-059',
      name: 'Ghost Border',
      category: 'minimal-editorial',
      triggerLabel: 'Ghost Menu',
      motion: 'wire · Fade',
      desc: 'Transparent outline-only wireframe aesthetic with delicate dashed interior dividers and whisper fade.',
      stageTheme: 'default',
      items: [
        { label: 'Wireframe', icon: '□', meta: '1px' },
        { label: 'Blueprint', icon: '◇', meta: 'SVG' },
        { label: 'Skeleton', icon: '▭', meta: 'UI' },
        { label: 'Outline', icon: '○', meta: 'CSS' }
      ]
    },
    {
      id: 60,
      code: '060',
      cls: 'dd-060',
      name: 'Serif Magazine',
      category: 'minimal-editorial',
      triggerLabel: 'The Edition',
      motion: 'grace · Reveal',
      desc: 'High-fashion editorial serif aesthetic with italic hover transformations and warm hairline rules.',
      stageTheme: 'default',
      items: [
        { label: 'Autumn Collection', icon: '№1', meta: 'Look' },
        { label: 'Atelier Notes', icon: '№2', meta: 'Read' },
        { label: 'Curated Objects', icon: '№3', meta: 'Shop' },
        { label: 'Private Salon', icon: '№4', meta: 'RSVP' }
      ]
    },

    /* ========================================================================
       7. Neon & Cyber (#061 – #070)
       ======================================================================== */
    {
      id: 61,
      code: '061',
      cls: 'dd-061',
      name: 'Cyberpunk Glitch',
      category: 'neon-cyber',
      triggerLabel: 'NETRUNNER //',
      motion: 'glitch · RGB',
      desc: 'Angled chamfered corners with cyan/magenta chromatic glitch jitter on open and neon scan hover.',
      stageTheme: 'cyber',
      items: [
        { label: 'BREACH_PROTOCOL', icon: '⚡', meta: '0x1A' },
        { label: 'NEURAL_LINK', icon: '◈', meta: '0x2F' },
        { label: 'ICE_BREAKER', icon: '▲', meta: '0x8C' },
        { label: 'JACK_OUT', icon: '✕', meta: '0xFF' }
      ]
    },
    {
      id: 62,
      code: '062',
      cls: 'dd-062',
      name: 'Synthwave Glow',
      category: 'neon-cyber',
      triggerLabel: 'OUTRUN 84',
      motion: 'neon · Bloom',
      desc: 'Retro-futuristic hot-pink and cyan neon tubing with luminous outer box-shadow bloom and sunset gradient.',
      stageTheme: 'cyber',
      items: [
        { label: 'Midnight Drive', icon: '▲', meta: 'BPM' },
        { label: 'Laser Horizon', icon: '◎', meta: '1984' },
        { label: 'Turbo Cassette', icon: '▶', meta: 'Side A' },
        { label: 'Chrome Sunset', icon: '☀', meta: 'VHS' }
      ]
    },
    {
      id: 63,
      code: '063',
      cls: 'dd-063',
      name: 'Terminal CLI Dropdown',
      category: 'neon-cyber',
      triggerLabel: '$ ./select',
      motion: 'scanline · Step',
      desc: 'Phosphor green CRT terminal shell with blinking cursor prompt and stepped command execution reveal.',
      stageTheme: 'cyber',
      items: [
        { label: 'git status', icon: '$', meta: '0ms' },
        { label: 'npm run build', icon: '$', meta: 'ok' },
        { label: 'ssh prod-01', icon: '$', meta: '22' },
        { label: 'tail -f logs', icon: '$', meta: 'tty' }
      ]
    },
    {
      id: 64,
      code: '064',
      cls: 'dd-064',
      name: 'Matrix Cascade',
      category: 'neon-cyber',
      triggerLabel: 'SIGNAL_IN',
      motion: 'rain · Drop',
      desc: 'Emerald digital rain aesthetic where rows drop cleanly from above with phosphor text-shadow trails.',
      stageTheme: 'cyber',
      items: [
        { label: 'CONSTRUCT_01', icon: '01', meta: 'SYNC' },
        { label: 'MAINFRAME', icon: '10', meta: 'LIVE' },
        { label: 'ORACLE_NODE', icon: '11', meta: 'OPEN' },
        { label: 'RED_PILL', icon: '00', meta: 'WAKE' }
      ]
    },
    {
      id: 65,
      code: '065',
      cls: 'dd-065',
      name: 'Laser Border Trace',
      category: 'neon-cyber',
      triggerLabel: 'LASER LOCK',
      motion: 'trace · Beam',
      desc: 'A high-energy cyan laser pulse sweeps cleanly across the perimeter as the menu materializes.',
      stageTheme: 'cyber',
      items: [
        { label: 'Optic Calibrate', icon: '⌖', meta: '1.0' },
        { label: 'Beam Focus', icon: '◎', meta: '488nm' },
        { label: 'Target Lock', icon: '⊕', meta: 'ON' },
        { label: 'Pulse Emit', icon: '⚡', meta: 'MAX' }
      ]
    },
    {
      id: 66,
      code: '066',
      cls: 'dd-066',
      name: 'Holographic Shift',
      category: 'neon-cyber',
      triggerLabel: 'HOLO_UI',
      motion: 'holo · Shimmer',
      desc: 'Prismatic foil surface that shifts continuously across cyan, violet, and gold holographic bands.',
      stageTheme: 'cyber',
      items: [
        { label: 'Holo Projection', icon: '❖', meta: '3D' },
        { label: 'Foil Shader', icon: '✦', meta: 'RGB' },
        { label: 'Wave Optics', icon: '∿', meta: 'HD' },
        { label: 'Sync Emitter', icon: '◈', meta: '90Hz' }
      ]
    },
    {
      id: 67,
      code: '067',
      cls: 'dd-067',
      name: 'LED Matrix',
      category: 'neon-cyber',
      triggerLabel: 'DOT_MATRIX',
      motion: 'pixel · Flicker',
      desc: 'Dotted LED display board backdrop with amber/red illuminated dot indicators and crisp hardware cadence.',
      stageTheme: 'cyber',
      items: [
        { label: 'SIGNAL_HIGH', icon: '▪', meta: '98%' },
        { label: 'BUS_CLOCK', icon: '▪', meta: '4GHz' },
        { label: 'TEMP_CORE', icon: '▪', meta: '42°C' },
        { label: 'OVERDRIVE', icon: '▪', meta: 'ARM' }
      ]
    },
    {
      id: 68,
      code: '068',
      cls: 'dd-068',
      name: 'Vaporwave Gradient',
      category: 'neon-cyber',
      triggerLabel: 'ＡＥＳＴＨＥＴＩＣ',
      motion: 'glide · Dream',
      desc: 'Dreamy pastel-cyan to electric-magenta gradient panel with subtle retro grid lines and soft lift.',
      stageTheme: 'cyber',
      items: [
        { label: 'Palm Plaza', icon: '✧', meta: '95' },
        { label: 'Marble Bust', icon: '◈', meta: '3D' },
        { label: 'Lo-Fi Radio', icon: '♫', meta: 'FM' },
        { label: 'Sunset Mall', icon: '◐', meta: 'PM' }
      ]
    },
    {
      id: 69,
      code: '069',
      cls: 'dd-069',
      name: 'Plasma Edge',
      category: 'neon-cyber',
      triggerLabel: 'PLASMA CORE',
      motion: 'pulse · Energy',
      desc: 'Electric violet and electric-blue plasma aura pulsating around a dark carbon-fiber core.',
      stageTheme: 'cyber',
      items: [
        { label: 'Ion Thruster', icon: '⚡', meta: '12kV' },
        { label: 'Arc Reactor', icon: '◉', meta: '99%' },
        { label: 'Field Shield', icon: '⛨', meta: 'ACT' },
        { label: 'Vent Plasma', icon: '▲', meta: 'SAFE' }
      ]
    },
    {
      id: 70,
      code: '070',
      cls: 'dd-070',
      name: 'Circuit Node',
      category: 'neon-cyber',
      triggerLabel: 'PCB_ROUTE',
      motion: 'trace · Nodes',
      desc: 'Copper-and-teal PCB circuit aesthetic with solder-pad circular nodes connecting each menu branch.',
      stageTheme: 'cyber',
      items: [
        { label: 'GPIO_PIN_01', icon: '○', meta: '3.3V' },
        { label: 'I2C_DATA', icon: '○', meta: 'SDA' },
        { label: 'SPI_CLOCK', icon: '○', meta: 'SCK' },
        { label: 'GND_PLANE', icon: '○', meta: '0.0V' }
      ]
    },

    /* ========================================================================
       8. Tactile & Retro (#071 – #080)
       ======================================================================== */
    {
      id: 71,
      code: '071',
      cls: 'dd-071',
      name: 'Neumorphic Soft UI',
      category: 'tactile-retro',
      triggerLabel: 'Soft Control',
      motion: 'extrude · Plush',
      desc: 'Dual-source extruded soft shadows that press gently inward on hover for sculpted tactile depth.',
      stageTheme: 'tactile',
      items: [
        { label: 'Thermostat', icon: '◎', meta: '21°' },
        { label: 'Ambient Lux', icon: '☼', meta: '70%' },
        { label: 'Audio Gain', icon: '◈', meta: '-6dB' },
        { label: 'Sleep Timer', icon: '☾', meta: '30m' }
      ]
    },
    {
      id: 72,
      code: '072',
      cls: 'dd-072',
      name: 'Claymorphic 3D Pill',
      category: 'tactile-retro',
      triggerLabel: 'Clay Menu',
      motion: 'puff · Bounce',
      desc: 'Fluffy, puffed-up 3D clay surfaces with inner top-left highlight and soft tinted drop shadow.',
      stageTheme: 'tactile',
      items: [
        { label: 'Sculpt Brush', icon: '●', meta: '3D' },
        { label: 'Soft Pastel', icon: '●', meta: 'Mat' },
        { label: 'Inflate Mesh', icon: '●', meta: '+12' },
        { label: 'Render Toy', icon: '✦', meta: 'PNG' }
      ]
    },
    {
      id: 73,
      code: '073',
      cls: 'dd-073',
      name: 'Retro OS 95 Menu',
      category: 'tactile-retro',
      triggerLabel: 'Start 95',
      motion: 'instant · Bevel',
      desc: 'Authentic classic 1995 beveled grey window chrome with crisp 3D inset edges and navy selection bar.',
      stageTheme: 'tactile',
      items: [
        { label: 'Programs', icon: '▸', meta: '' },
        { label: 'Documents', icon: '▤', meta: '' },
        { label: 'Control Panel', icon: '⚙', meta: '' },
        { label: 'Shut Down...', icon: '⏻', meta: '' }
      ]
    },
    {
      id: 74,
      code: '074',
      cls: 'dd-074',
      name: 'Classic Aqua Pop',
      category: 'tactile-retro',
      triggerLabel: 'Aqua Gel',
      motion: 'gloss · Scale',
      desc: 'Nostalgic glossy cerulean candy pill button with pinstripe sheen and translucent gel highlight.',
      stageTheme: 'tactile',
      items: [
        { label: 'About This Mac', icon: '', meta: '' },
        { label: 'Software Update', icon: '↻', meta: '' },
        { label: 'Dock Settings', icon: '▭', meta: '' },
        { label: 'Force Quit', icon: '⌥', meta: '⌘⎋' }
      ]
    },
    {
      id: 75,
      code: '075',
      cls: 'dd-075',
      name: 'Mechanical Keycap',
      category: 'tactile-retro',
      triggerLabel: 'KEYCAP ▾',
      motion: 'press · Clack',
      desc: 'Sculpted PBT keycap bevels with deep bottom skirt shadow that physically depresses on click.',
      stageTheme: 'tactile',
      items: [
        { label: 'Tactile Brown', icon: '⌨', meta: '55g' },
        { label: 'Linear Red', icon: '⌨', meta: '45g' },
        { label: 'Clicky Blue', icon: '⌨', meta: '60g' },
        { label: 'Topre 45g', icon: '⌨', meta: 'EC' }
      ]
    },
    {
      id: 76,
      code: '076',
      cls: 'dd-076',
      name: 'Brushed Metal',
      category: 'tactile-retro',
      triggerLabel: 'Titanium UI',
      motion: 'machined · Slide',
      desc: 'CNC-machined anodized aluminum finish with subtle linear brushed grain and engraved accent bevels.',
      stageTheme: 'tactile',
      items: [
        { label: 'Audio Input', icon: '◎', meta: 'XLR' },
        { label: 'Preamp Gain', icon: '◈', meta: '+12dB' },
        { label: 'Phantom 48V', icon: '⚡', meta: 'ON' },
        { label: 'Direct Monitor', icon: '●', meta: '0ms' }
      ]
    },
    {
      id: 77,
      code: '077',
      cls: 'dd-077',
      name: 'Sticky Note Stack',
      category: 'tactile-retro',
      triggerLabel: 'Pinned Notes',
      motion: 'peel · Tilt',
      desc: 'Warm canary sticky-note stack that peels open with subtle organic rotation and realistic paper curl.',
      stageTheme: 'tactile',
      items: [
        { label: 'Ship v2.0 UI', icon: '✓', meta: 'Today' },
        { label: 'Polish springs', icon: '★', meta: 'UX' },
        { label: 'Write docs', icon: '✎', meta: 'MD' },
        { label: 'Buy espresso', icon: '☕', meta: 'ASAP' }
      ]
    },
    {
      id: 78,
      code: '078',
      cls: 'dd-078',
      name: 'Embossed Card',
      category: 'tactile-retro',
      triggerLabel: 'Letterpress',
      motion: 'press · Deboss',
      desc: 'Thick cotton letterpress stock with debossed inner frames, warm gold-foil highlights, and calm glide.',
      stageTheme: 'tactile',
      items: [
        { label: 'Gold Foil Seal', icon: '✦', meta: '300g' },
        { label: 'Blind Deboss', icon: '◇', meta: 'Deep' },
        { label: 'Deckle Edge', icon: '▤', meta: 'Hand' },
        { label: 'Wax Stamp', icon: '◉', meta: 'Red' }
      ]
    },
    {
      id: 79,
      code: '079',
      cls: 'dd-079',
      name: 'Chalkboard Slate',
      category: 'tactile-retro',
      triggerLabel: 'Daily Board',
      motion: 'sketch · Fade',
      desc: 'Matte forest-slate blackboard framed in warm oak trim with dashed chalk underlines and dusty texture.',
      stageTheme: 'tactile',
      items: [
        { label: 'Pour-Over V60', icon: '☕', meta: '$5' },
        { label: 'Matcha Latte', icon: '✦', meta: '$6' },
        { label: 'Cardamom Bun', icon: '◎', meta: '$4' },
        { label: 'Cold Brew', icon: '❄', meta: '$5' }
      ]
    },
    {
      id: 80,
      code: '080',
      cls: 'dd-080',
      name: 'Paper Ticket',
      category: 'tactile-retro',
      triggerLabel: 'Boarding Pass',
      motion: 'tear · Unfold',
      desc: 'Perforated vintage transit ticket with notched side cutouts, monospace seat codes, and crisp stamp.',
      stageTheme: 'tactile',
      items: [
        { label: 'GATE A14', icon: '✈', meta: '09:40' },
        { label: 'SEAT 04A', icon: '▣', meta: 'WIN' },
        { label: 'LOUNGE PASS', icon: '★', meta: 'VIP' },
        { label: 'TRACK BAG', icon: '◎', meta: 'OK' }
      ]
    },

    /* ========================================================================
       9. Rich Interactive (#081 – #090)
       ======================================================================== */
    {
      id: 81,
      code: '081',
      cls: 'dd-081',
      name: 'Searchable Filter Menu',
      category: 'rich-interactive',
      triggerLabel: 'Filter Stack',
      motion: 'live · Search',
      desc: 'Built-in live search input inside the dropdown dynamically filters technologies as you type.',
      stageTheme: 'default',
      interactive: 'search',
      items: [
        { label: 'TypeScript', icon: 'TS', meta: 'Lang' },
        { label: 'Rust', icon: 'RS', meta: 'Sys' },
        { label: 'Tailwind CSS', icon: 'TW', meta: 'UI' },
        { label: 'WebGPU', icon: 'WG', meta: '3D' },
        { label: 'PostgreSQL', icon: 'PG', meta: 'DB' }
      ]
    },
    {
      id: 82,
      code: '082',
      cls: 'dd-082',
      name: 'Multi-Select Checkboxes',
      category: 'rich-interactive',
      triggerLabel: 'Labels (2)',
      motion: 'state · Multi',
      desc: 'Interactive checkbox items stay open while toggling and live-update the selected count badge.',
      stageTheme: 'default',
      interactive: 'multiselect',
      items: [
        { label: 'UI Design', icon: '', meta: 'tag', checked: true },
        { label: 'Animation', icon: '', meta: 'tag', checked: true },
        { label: 'Accessibility', icon: '', meta: 'tag', checked: false },
        { label: 'Performance', icon: '', meta: 'tag', checked: false }
      ]
    },
    {
      id: 83,
      code: '083',
      cls: 'dd-083',
      name: 'User Profile Card Menu',
      category: 'rich-interactive',
      triggerLabel: 'Abhinav Jha',
      motion: 'card · Identity',
      desc: 'Account header with monogram avatar, Pro badge, quick settings links, and destructive sign-out row.',
      stageTheme: 'default',
      interactive: 'profile',
      items: [
        { label: 'View Profile', icon: '◉', meta: '⌘P' },
        { label: 'Billing & Plan', icon: '◈', meta: 'Pro' },
        { label: 'API Keys', icon: '⚿', meta: '4' },
        { label: 'Sign Out', icon: '⏻', meta: '', danger: true }
      ]
    },
    {
      id: 84,
      code: '084',
      cls: 'dd-084',
      name: 'Notification Drawer',
      category: 'rich-interactive',
      triggerLabel: 'Inbox',
      motion: 'badge · Feed',
      desc: 'Live unread counter with interactive "Mark all read" button and timestamped activity rows.',
      stageTheme: 'default',
      interactive: 'notifications',
      wide: true,
      items: [
        { label: 'PR #42 merged into main', icon: '●', sub: '2m ago · CI passed', unread: true },
        { label: 'Design tokens updated', icon: '●', sub: '18m ago · Figma sync', unread: true },
        { label: 'Pages build deployed', icon: '○', sub: '1h ago · Live', unread: false }
      ]
    },
    {
      id: 85,
      code: '085',
      cls: 'dd-085',
      name: 'Theme Swatch Picker',
      category: 'rich-interactive',
      triggerLabel: 'Accent Color',
      motion: 'swatch · Live',
      desc: 'Select any color swatch to immediately update the active accent chip inside the trigger button.',
      stageTheme: 'default',
      interactive: 'swatch',
      items: [
        { label: 'Indigo Pulse', color: '#6366f1', meta: '#6366F1' },
        { label: 'Cyan Electric', color: '#06b6d4', meta: '#06B6D4' },
        { label: 'Emerald Mint', color: '#10b981', meta: '#10B981' },
        { label: 'Amber Gold', color: '#f59e0b', meta: '#F59E0B' },
        { label: 'Rose Coral', color: '#f43f5e', meta: '#F43F5E' },
        { label: 'Violet Glow', color: '#a855f7', meta: '#A855F7' }
      ]
    },
    {
      id: 86,
      code: '086',
      cls: 'dd-086',
      name: 'Workspace Switcher',
      category: 'rich-interactive',
      triggerLabel: 'Antigravity HQ',
      motion: 'org · Switch',
      desc: 'Multi-tenant organization switcher with color-coded workspace badges and active selection state.',
      stageTheme: 'default',
      interactive: 'workspace',
      items: [
        { label: 'Antigravity HQ', icon: 'A', sub: 'Enterprise · 24 members', active: true },
        { label: 'Design Lab', icon: 'D', sub: 'Pro · 8 members', active: false },
        { label: 'Open Source', icon: 'O', sub: 'Free · 112 members', active: false }
      ]
    },
    {
      id: 87,
      code: '087',
      cls: 'dd-087',
      name: 'Status Dot Selector',
      category: 'rich-interactive',
      triggerLabel: 'Online',
      motion: 'presence · Live',
      desc: 'Live presence indicator that updates the glowing status LED and label right on the trigger pill.',
      stageTheme: 'default',
      interactive: 'status',
      items: [
        { label: 'Online', color: '#22c55e', meta: 'Active' },
        { label: 'Focus Mode', color: '#a855f7', meta: 'Deep work' },
        { label: 'Away', color: '#f59e0b', meta: 'Idle' },
        { label: 'Do Not Disturb', color: '#ef4444', meta: 'Muted' }
      ]
    },
    {
      id: 88,
      code: '088',
      cls: 'dd-088',
      name: 'Keyboard Shortcut Hints',
      category: 'rich-interactive',
      triggerLabel: 'Edit Menu',
      motion: 'kbd · Tactile',
      desc: 'Precision command list featuring sculpted `<kbd>` keycaps, visual section dividers, and fast hover.',
      stageTheme: 'default',
      interactive: 'shortcuts',
      items: [
        { label: 'Undo Change', icon: '↶', keys: ['⌘', 'Z'] },
        { label: 'Redo Change', icon: '↷', keys: ['⇧', '⌘', 'Z'] },
        { label: 'Duplicate', icon: '❐', keys: ['⌘', 'D'] },
        { label: 'Quick Export', icon: '↗', keys: ['⌘', 'E'] }
      ]
    },
    {
      id: 89,
      code: '089',
      cls: 'dd-089',
      name: 'Split Action Button',
      category: 'rich-interactive',
      triggerLabel: 'Deploy Now',
      motion: 'split · Dual',
      desc: 'Dual-zone CTA button: clicking the primary half fires instantly while the chevron opens alternate actions.',
      stageTheme: 'default',
      interactive: 'split',
      items: [
        { label: 'Deploy to Staging', icon: '◈', meta: 'Preview' },
        { label: 'Schedule Release', icon: '◷', meta: 'Cron' },
        { label: 'Dry Run Check', icon: '✓', meta: 'Safe' },
        { label: 'Export Bundle', icon: '↓', meta: 'ZIP' }
      ]
    },
    {
      id: 90,
      code: '090',
      cls: 'dd-090',
      name: 'Nested Submenu',
      category: 'rich-interactive',
      triggerLabel: 'Export As',
      motion: 'flyout · 2-Level',
      desc: 'Multi-level dropdown with an expandable flyout submenu panel triggered cleanly on hover or click.',
      stageTheme: 'default',
      interactive: 'nested',
      items: [
        { label: 'Quick PNG', icon: '▣', meta: '2x' },
        {
          label: 'Vector Formats',
          icon: '◈',
          submenu: [
            { label: 'Clean SVG', meta: 'Min' },
            { label: 'Print PDF', meta: 'CMYK' },
            { label: 'EPS Curve', meta: 'Pro' }
          ]
        },
        { label: 'Copy CSS', icon: '{}', meta: 'Clip' },
        { label: 'Share Link', icon: '↗', meta: 'URL' }
      ]
    },

    /* ========================================================================
       10. Directional & Creative (#091 – #100)
       ======================================================================== */
    {
      id: 91,
      code: '091',
      cls: 'dd-091',
      name: 'Upward Pop-Up',
      category: 'directional-creative',
      triggerLabel: 'Pop Up ▲',
      motion: 'vector · Top',
      desc: 'Launches smoothly upward above the trigger anchor—ideal for bottom bars, footers, and docks.',
      stageTheme: 'default',
      items: [
        { label: 'Ascend Layer', icon: '↑', meta: 'Top' },
        { label: 'Float Toolbar', icon: '▭', meta: 'Dock' },
        { label: 'Jump to Start', icon: '⤒', meta: '0%' },
        { label: 'Compact Mode', icon: '◎', meta: 'UI' }
      ]
    },
    {
      id: 92,
      code: '092',
      cls: 'dd-092',
      name: 'Left Wing Slide',
      category: 'directional-creative',
      triggerLabel: '◀ Left Wing',
      motion: 'slide · Left',
      desc: 'Glides outward horizontally along the left wing with directional motion blur and staggered trailing items.',
      stageTheme: 'default',
      items: [
        { label: 'West Wing', icon: '←', meta: 'L1' },
        { label: 'Back History', icon: '↶', meta: 'L2' },
        { label: 'Sidebar Pin', icon: '◧', meta: 'L3' },
        { label: 'Collapse All', icon: '⇥', meta: 'L4' }
      ]
    },
    {
      id: 93,
      code: '093',
      cls: 'dd-093',
      name: 'Right Wing Slide',
      category: 'directional-creative',
      triggerLabel: 'Right Wing ▶',
      motion: 'slide · Right',
      desc: 'Sweeps outward toward the right edge with an accelerating horizontal glide and leading-edge accent bar.',
      stageTheme: 'default',
      items: [
        { label: 'East Wing', icon: '→', meta: 'R1' },
        { label: 'Forward Step', icon: '↷', meta: 'R2' },
        { label: 'Inspector', icon: '◨', meta: 'R3' },
        { label: 'Next Slide', icon: '↦', meta: 'R4' }
      ]
    },
    {
      id: 94,
      code: '094',
      cls: 'dd-094',
      name: 'Horizontal Ribbon Bar',
      category: 'directional-creative',
      triggerLabel: 'Ribbon Tools',
      motion: 'bar · Horizontal',
      desc: 'Transforms into a sleek single-row horizontal action toolbar expanding outward from the center.',
      stageTheme: 'default',
      items: [
        { label: 'Cut', icon: '✂', meta: '' },
        { label: 'Copy', icon: '❐', meta: '' },
        { label: 'Style', icon: '✦', meta: '' },
        { label: 'Share', icon: '↗', meta: '' }
      ]
    },
    {
      id: 95,
      code: '095',
      cls: 'dd-095',
      name: 'Center Zoom Burst',
      category: 'directional-creative',
      triggerLabel: 'Zoom Burst',
      motion: 'scale · 0.3→1',
      desc: 'Bursts outward from dead center with rapid kinetic scale expansion and luminous halo flash.',
      stageTheme: 'default',
      items: [
        { label: 'Supernova', icon: '✴', meta: '10x' },
        { label: 'Shockwave', icon: '◎', meta: 'Ring' },
        { label: 'Core Ignition', icon: '✦', meta: 'Peak' },
        { label: 'Stabilize', icon: '●', meta: '1.0x' }
      ]
    },
    {
      id: 96,
      code: '096',
      cls: 'dd-096',
      name: 'Staircase Cascade',
      category: 'directional-creative',
      triggerLabel: 'Staircase',
      motion: 'step · Diagonal',
      desc: 'Each successive menu item steps diagonally outward like architectural cantilevered stairs.',
      stageTheme: 'default',
      items: [
        { label: 'Step 01 · Base', icon: '└', meta: '+0px' },
        { label: 'Step 02 · Rise', icon: '└', meta: '+12px' },
        { label: 'Step 03 · Loft', icon: '└', meta: '+24px' },
        { label: 'Step 04 · Peak', icon: '└', meta: '+36px' }
      ]
    },
    {
      id: 97,
      code: '097',
      cls: 'dd-097',
      name: 'Pyramid Fan',
      category: 'directional-creative',
      triggerLabel: 'Pyramid Menu',
      motion: 'width · Taper',
      desc: 'Tapered rows widen progressively from apex to base, fanning downward in a balanced geometric pyramid.',
      stageTheme: 'default',
      items: [
        { label: 'Apex', icon: '▲', meta: '' },
        { label: 'Upper Tier', icon: '◈', meta: '' },
        { label: 'Middle Foundation', icon: '▤', meta: '' },
        { label: 'Broad Base Layer', icon: '▬', meta: '' }
      ]
    },
    {
      id: 98,
      code: '098',
      cls: 'dd-098',
      name: 'Dual-Column Grid',
      category: 'directional-creative',
      triggerLabel: 'App Grid ⊞',
      motion: 'grid · 2×2 Pop',
      desc: 'Compact 2×2 square tile grid launcher where each quadrant pops in with playful diagonal stagger.',
      stageTheme: 'default',
      items: [
        { label: 'Canvas', icon: '❖', meta: '' },
        { label: 'Motion', icon: '⚡', meta: '' },
        { label: 'Tokens', icon: '◉', meta: '' },
        { label: 'Deploy', icon: '▲', meta: '' }
      ]
    },
    {
      id: 99,
      code: '099',
      cls: 'dd-099',
      name: 'Floating Dock Pop',
      category: 'directional-creative',
      triggerLabel: 'Dock Shelf',
      motion: 'dock · Magnify',
      desc: 'Floating macOS-inspired translucent dock shelf where individual icon pills magnify smoothly on hover.',
      stageTheme: 'default',
      items: [
        { label: 'Finder', icon: '◈', meta: '' },
        { label: 'Code', icon: '{}', meta: '' },
        { label: 'Music', icon: '♫', meta: '' },
        { label: 'Launch', icon: '✦', meta: '' }
      ]
    },
    {
      id: 100,
      code: '100',
      cls: 'dd-100',
      name: 'Corner Radial',
      category: 'directional-creative',
      triggerLabel: '✦ Radial',
      motion: 'polar · Arc',
      desc: 'Orbital radial fan that launches four floating pill satellites along a smooth 150° polar arc.',
      stageTheme: 'default',
      items: [
        { label: 'Create', icon: '+', meta: '' },
        { label: 'Spark', icon: '✦', meta: '' },
        { label: 'Share', icon: '↗', meta: '' },
        { label: 'Pin', icon: '◎', meta: '' }
      ]
    }
  ];

  global.DROPDOWN_CATEGORIES = DROPDOWN_CATEGORIES;
  global.DROPDOWN_ITEMS = DROPDOWN_ITEMS;
})(typeof window !== 'undefined' ? window : globalThis);
