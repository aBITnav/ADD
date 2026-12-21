/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   ADD — 1,000+ Animated Dropdowns Matrix Engine (catalog-engine.js)
   Combines 100 handcrafted base archetypes (.dd-001..dd-100) × 10 Design System
   Skins (.skin-*) × 10 Real-World Use Cases (100 domain scenarios) into 1,000
   uniquely named, uniquely styled, domain-ready animated dropdown components.
   ========================================================================== */

(function (global) {
  'use strict';

  const BASE_CATEGORIES = global.DROPDOWN_CATEGORIES || [];
  const BASE_ARCHETYPES = global.DROPDOWN_ITEMS || [];

  const DESIGN_SKINS = [
    {
      id: 'material3',
      cls: 'skin-material3',
      name: 'Material 3 Tonal',
      shortLabel: 'Tonal',
      accent: '#818cf8',
      swatch: 'linear-gradient(135deg, #4f46e5, #a5b4fc)',
      stageTheme: 'default',
      tagline: 'Tonal pill surfaces, expressive M3 elevation & standard easing'
    },
    {
      id: 'glass',
      cls: 'skin-glass',
      name: 'Frosted Glass',
      shortLabel: 'Glass',
      accent: '#38bdf8',
      swatch: 'linear-gradient(135deg, rgba(56,189,248,0.85), rgba(168,85,247,0.85))',
      stageTheme: 'glass',
      tagline: 'Backdrop blur refraction, specular edge highlights & translucent depth'
    },
    {
      id: 'neumorph',
      cls: 'skin-neumorph',
      name: 'Neumorphic Soft',
      shortLabel: 'Soft',
      accent: '#94a3b8',
      swatch: 'linear-gradient(135deg, #334155, #1e293b)',
      stageTheme: 'tactile',
      tagline: 'Extruded dual-shadow relief with inset tactile active press'
    },
    {
      id: 'brutalist',
      cls: 'skin-brutalist',
      name: 'Neo-Brutalist',
      shortLabel: 'Brutalist',
      accent: '#facc15',
      swatch: 'linear-gradient(135deg, #facc15 50%, #f43f5e 50%)',
      stageTheme: 'default',
      tagline: 'Zero-radius high-contrast ink borders & hard offset shadows'
    },
    {
      id: 'cyber',
      cls: 'skin-cyber',
      name: 'Cyber Neon',
      shortLabel: 'Cyber',
      accent: '#22d3ee',
      swatch: 'linear-gradient(135deg, #06b6d4, #f43f5e)',
      stageTheme: 'cyber',
      tagline: 'Obsidian telemetry hull with electric cyan/magenta plasma edges'
    },
    {
      id: 'minimal',
      cls: 'skin-minimal',
      name: 'Swiss Minimal',
      shortLabel: 'Swiss',
      accent: '#e2e8f0',
      swatch: 'linear-gradient(135deg, #f8fafc, #64748b)',
      stageTheme: 'default',
      tagline: 'Razor 1px hairlines, tight grotesk tracking & ultra-clean contrast'
    },
    {
      id: 'clay',
      cls: 'skin-clay',
      name: 'Claymorphic 3D',
      shortLabel: 'Clay',
      accent: '#a855f7',
      swatch: 'linear-gradient(135deg, #c084fc, #7c3aed)',
      stageTheme: 'tactile',
      tagline: 'Inflated 3D pill geometry, inner clay specular & spring rebound'
    },
    {
      id: 'terminal',
      cls: 'skin-terminal',
      name: 'Terminal CLI',
      shortLabel: 'CLI',
      accent: '#22c55e',
      swatch: 'linear-gradient(135deg, #052e16, #22c55e)',
      stageTheme: 'cyber',
      tagline: 'Phosphor green monospace prompt with razor 4px shell corners'
    },
    {
      id: 'aurora',
      cls: 'skin-aurora',
      name: 'Aurora Prism',
      shortLabel: 'Aurora',
      accent: '#c084fc',
      swatch: 'linear-gradient(135deg, #38bdf8, #a855f7, #ec4899)',
      stageTheme: 'glass',
      tagline: 'Iridescent multi-stop gradient borders & luminous ambient halo'
    },
    {
      id: 'editorial',
      cls: 'skin-editorial',
      name: 'Editorial Serif',
      shortLabel: 'Editorial',
      accent: '#eab308',
      swatch: 'linear-gradient(135deg, #faf7f2, #78716c)',
      stageTheme: 'default',
      tagline: 'Refined serif typography, warm ink/parchment tones & thin rules'
    }
  ];

  const USE_CASES = [
    {
      id: 'ai-agentic',
      name: 'AI & Agentic',
      shortName: 'AI & Agentic',
      accent: '#a855f7',
      icon: '✦',
      featured: true,
      description: 'LLM model routers, reasoning effort controls, MCP tool pickers, agent swarm roles & prompt packs.',
      scenarios: [
        {
          roleTitle: 'Model Router',
          triggerLabel: 'Gemini 2.5 Pro',
          compactTrigger: 'Model',
          items: [
            { label: 'Gemini 2.5 Pro', icon: '✦', meta: '2M ctx', sub: 'Deep reasoning & code' },
            { label: 'Claude 4 Sonnet', icon: '◈', meta: '200K', sub: 'Fast architectural edits' },
            { label: 'GPT-5 Codex', icon: '⚡', meta: '256K', sub: 'Autonomous tool use' },
            { label: 'Gemini 2.5 Flash', icon: '◎', meta: 'Low ms', sub: 'High-speed routing' }
          ]
        },
        {
          roleTitle: 'Reasoning Effort',
          triggerLabel: 'Effort: High',
          compactTrigger: 'Effort',
          items: [
            { label: 'Instant (Low)', icon: '◦', meta: '0.4s', sub: 'Quick inline replies' },
            { label: 'Balanced (Med)', icon: '◐', meta: '1.8s', sub: 'Everyday engineering' },
            { label: 'Deep Think (High)', icon: '●', meta: '6.2s', sub: 'Multi-step planning' },
            { label: 'Max Verification', icon: '✦', meta: '14s', sub: 'Formal proof & audit' }
          ]
        },
        {
          roleTitle: 'MCP Tool Picker',
          triggerLabel: 'MCP Tools (4)',
          compactTrigger: 'MCP',
          items: [
            { label: 'GitHub MCP', icon: '⎇', meta: 'Active', sub: 'PRs, issues & actions' },
            { label: 'Postgres Read-Only', icon: '⛁', meta: 'SQL', sub: 'Schema & query inspect' },
            { label: 'Playwright Browser', icon: '◎', meta: 'Live', sub: 'Visual DOM verify' },
            { label: 'Figma Design Sync', icon: '❖', meta: 'Tokens', sub: 'Components & styles' }
          ]
        },
        {
          roleTitle: 'Swarm Role Assigner',
          triggerLabel: 'Swarm Role',
          compactTrigger: 'Swarm',
          items: [
            { label: 'Lead Architect', icon: '▲', meta: 'Plan', sub: 'Specs & API contracts' },
            { label: 'UI Builder', icon: '▣', meta: 'Code', sub: 'Components & motion' },
            { label: 'QA Verifier', icon: '✓', meta: 'Test', sub: 'Assertions & traces' },
            { label: 'Security Auditor', icon: '⚑', meta: 'Scan', sub: 'Auth & sandbox rules' }
          ]
        },
        {
          roleTitle: 'Prompt Template',
          triggerLabel: 'Prompt Pack',
          compactTrigger: 'Prompts',
          items: [
            { label: 'Codebase Review', icon: '⌕', meta: '/rev', sub: 'Diff risks & edge cases' },
            { label: 'System Spec Draft', icon: '▤', meta: '/spec', sub: 'RFC & data schema' },
            { label: 'Bug Root Cause', icon: '⚡', meta: '/fix', sub: 'Trace stack & patch' },
            { label: 'Perf Benchmark', icon: '◷', meta: '/perf', sub: '60fps & bundle audit' }
          ]
        },
        {
          roleTitle: 'Context Scope',
          triggerLabel: 'Context: Repo',
          compactTrigger: 'Context',
          items: [
            { label: 'Current File Only', icon: '▫', meta: '4K tok', sub: 'Focused local edits' },
            { label: 'Open Tabs Graph', icon: '◫', meta: '32K tok', sub: 'Imported modules' },
            { label: 'Full Repository', icon: '◈', meta: '240K', sub: 'Indexed AST + git' },
            { label: 'Docs + Web RAG', icon: '↗', meta: 'Live', sub: 'External API citations' }
          ]
        },
        {
          roleTitle: 'Autonomy Policy',
          triggerLabel: 'Agent Mode',
          compactTrigger: 'Autonomy',
          items: [
            { label: 'Ask Before Run', icon: '◎', meta: 'Safe', sub: 'Approve every tool' },
            { label: 'Auto-Edit Only', icon: '✎', meta: 'Fast', sub: 'Confirm shell writes' },
            { label: 'Sandboxed Auto', icon: '⚡', meta: 'YOLO', sub: 'Isolated container' },
            { label: 'Read-Only Plan', icon: '▤', meta: 'Plan', sub: 'Zero mutations' }
          ]
        },
        {
          roleTitle: 'Memory Tier',
          triggerLabel: 'Memory: Team',
          compactTrigger: 'Memory',
          items: [
            { label: 'Session Ephemeral', icon: '○', meta: 'Temp', sub: 'Cleared on close' },
            { label: 'Workspace Rules', icon: '◈', meta: 'Repo', sub: 'AGENTS.md + skills' },
            { label: 'Personal Profile', icon: '●', meta: 'User', sub: 'Cross-repo habits' },
            { label: 'Team Knowledge', icon: '✦', meta: 'Org', sub: 'Shared architecture' }
          ]
        },
        {
          roleTitle: 'Eval Harness',
          triggerLabel: 'Run Eval Suite',
          compactTrigger: 'Evals',
          items: [
            { label: 'SWE-Bench Lite', icon: '✓', meta: '300', sub: 'Patch pass@1 check' },
            { label: 'Tool-Call F1', icon: '◎', meta: '98.4%', sub: 'Schema fidelity' },
            { label: 'Hallucination Guard', icon: '⚑', meta: 'Strict', sub: 'Grounded citations' },
            { label: 'Latency P95 Trace', icon: '◷', meta: '420ms', sub: 'TTFT & tok/sec' }
          ]
        },
        {
          roleTitle: 'Live Multimodal',
          triggerLabel: 'Live Session',
          compactTrigger: 'Live AI',
          items: [
            { label: 'Voice Pair Coder', icon: '♫', meta: 'Audio', sub: 'Low-latency duplex' },
            { label: 'Screen Vision UI', icon: '◉', meta: '2fps', sub: 'Live layout critique' },
            { label: 'Diagram Sketch', icon: '❖', meta: 'SVG', sub: 'Whiteboard to code' },
            { label: 'Silent Text Chat', icon: '▤', meta: 'Std', sub: 'Markdown + diffs' }
          ]
        }
      ]
    },
    {
      id: 'saas-cloud',
      name: 'SaaS & Cloud',
      shortName: 'SaaS & Cloud',
      accent: '#6366f1',
      icon: '☁',
      description: 'Multi-tenant workspaces, cloud regions, RBAC roles, feature rollouts & observability controls.',
      scenarios: [
        {
          roleTitle: 'Workspace Switch',
          triggerLabel: 'Acme Cloud HQ',
          compactTrigger: 'Org',
          items: [
            { label: 'Acme Cloud HQ', icon: 'A', meta: 'Ent', sub: '48 seats · SSO' },
            { label: 'Design Systems', icon: 'D', meta: 'Pro', sub: '12 seats · Staging' },
            { label: 'Partner Sandbox', icon: 'P', meta: 'Dev', sub: '6 seats · Isolated' },
            { label: 'Create Workspace', icon: '+', meta: 'New', sub: 'Provision org' }
          ]
        },
        {
          roleTitle: 'Cloud Region',
          triggerLabel: 'us-east-1',
          compactTrigger: 'Region',
          items: [
            { label: 'US East (Virginia)', icon: '●', meta: '14ms', sub: 'us-east-1 · Primary' },
            { label: 'EU West (Frankfurt)', icon: '●', meta: '38ms', sub: 'eu-central-1 · GDPR' },
            { label: 'AP South (Mumbai)', icon: '●', meta: '46ms', sub: 'ap-south-1 · Edge' },
            { label: 'AP East (Tokyo)', icon: '●', meta: '62ms', sub: 'ap-northeast-1' }
          ]
        },
        {
          roleTitle: 'RBAC Permission',
          triggerLabel: 'Role: Maintainer',
          compactTrigger: 'Role',
          items: [
            { label: 'Org Owner', icon: '★', meta: 'Full', sub: 'Billing & SSO lock' },
            { label: 'Maintainer', icon: '◈', meta: 'Write', sub: 'Deploy & secrets' },
            { label: 'Contributor', icon: '✎', meta: 'PR', sub: 'Branch & preview' },
            { label: 'Read-Only Viewer', icon: '◎', meta: 'View', sub: 'Dashboards & logs' }
          ]
        },
        {
          roleTitle: 'Feature Flag Rollout',
          triggerLabel: 'Rollout: 25%',
          compactTrigger: 'Flag',
          items: [
            { label: 'Internal Dogfood', icon: '◎', meta: '1%', sub: 'Staff accounts only' },
            { label: 'Canary Cohort', icon: '◐', meta: '10%', sub: 'Early adopters' },
            { label: 'Staged Ramp', icon: '◕', meta: '25%', sub: 'US + EU traffic' },
            { label: 'General Availability', icon: '●', meta: '100%', sub: 'All production orgs' }
          ]
        },
        {
          roleTitle: 'Deploy Target',
          triggerLabel: 'Production',
          compactTrigger: 'Env',
          items: [
            { label: 'Production Cluster', icon: '▲', meta: 'Live', sub: 'Zero-downtime blue/green' },
            { label: 'Staging Preview', icon: '◈', meta: 'QA', sub: 'Mirrors prod schema' },
            { label: 'PR Ephemeral', icon: '⎇', meta: '#412', sub: 'Auto-teardown 24h' },
            { label: 'Rollback v2.14', icon: '↶', meta: 'Safe', sub: 'Instant snapshot' }
          ]
        },
        {
          roleTitle: 'Billing Plan Tier',
          triggerLabel: 'Plan: Enterprise',
          compactTrigger: 'Plan',
          items: [
            { label: 'Starter Free', icon: '◦', meta: '$0', sub: '3 projects · 100GB' },
            { label: 'Pro Studio', icon: '◈', meta: '$29', sub: 'Unlimited previews' },
            { label: 'Scale Team', icon: '✦', meta: '$99', sub: 'SAML + audit logs' },
            { label: 'Enterprise SLA', icon: '★', meta: 'Custom', sub: '99.99% uptime' }
          ]
        },
        {
          roleTitle: 'Incident Severity',
          triggerLabel: 'SEV-2 Major',
          compactTrigger: 'Severity',
          items: [
            { label: 'SEV-1 Critical', icon: '⚑', meta: 'Page', sub: 'Full outage response' },
            { label: 'SEV-2 Major', icon: '▲', meta: '15m', sub: 'Degraded checkout' },
            { label: 'SEV-3 Minor', icon: '◐', meta: '4h', sub: 'Non-blocking bug' },
            { label: 'SEV-4 Advisory', icon: '○', meta: 'Next', sub: 'Scheduled triage' }
          ]
        },
        {
          roleTitle: 'Webhook Filter',
          triggerLabel: 'Events: 6 Active',
          compactTrigger: 'Webhooks',
          items: [
            { label: 'deploy.succeeded', icon: '✓', meta: '200', sub: 'Signed HMAC-SHA256' },
            { label: 'invoice.paid', icon: '◈', meta: '200', sub: 'Billing ledger sync' },
            { label: 'member.invited', icon: '+', meta: '202', sub: 'SCIM directory hook' },
            { label: 'alert.triggered', icon: '⚡', meta: 'High', sub: 'PagerDuty bridge' }
          ]
        },
        {
          roleTitle: 'SSO Provider',
          triggerLabel: 'Okta SAML 2.0',
          compactTrigger: 'SSO',
          items: [
            { label: 'Okta Workforce', icon: '◈', meta: 'SAML', sub: 'Auto-provision SCIM' },
            { label: 'Google Workspace', icon: '◎', meta: 'OIDC', sub: 'Domain verified' },
            { label: 'Entra ID (Azure)', icon: '▣', meta: 'SAML', sub: 'Conditional access' },
            { label: 'Passkey WebAuthn', icon: '✦', meta: 'FIDO2', sub: 'Hardware keys' }
          ]
        },
        {
          roleTitle: 'Audit Retention',
          triggerLabel: 'Logs: 90 Days',
          compactTrigger: 'Audit',
          items: [
            { label: 'Last 7 Days', icon: '◷', meta: 'Hot', sub: 'Instant SQL search' },
            { label: 'Last 30 Days', icon: '◷', meta: 'Std', sub: 'SOC2 export ready' },
            { label: '90-Day Compliance', icon: '▤', meta: 'Pro', sub: 'Immutable S3 vault' },
            { label: '7-Year Archive', icon: '▣', meta: 'HIPAA', sub: 'Glacier legal hold' }
          ]
        }
      ]
    },
    {
      id: 'fintech-banking',
      name: 'Fintech & Banking',
      shortName: 'Fintech',
      accent: '#10b981',
      icon: '◈',
      description: 'Multi-currency accounts, FX rails, trade execution types, portfolio risk & treasury approvals.',
      scenarios: [
        {
          roleTitle: 'Currency Account',
          triggerLabel: 'USD Treasury',
          compactTrigger: 'Currency',
          items: [
            { label: 'USD Operating', icon: '$', meta: '$482K', sub: 'Fedwire · ACH' },
            { label: 'EUR SEPA Vault', icon: '€', meta: '€194K', sub: 'Instant SEPA' },
            { label: 'GBP Clearing', icon: '£', meta: '£88.4K', sub: 'Faster Payments' },
            { label: 'INR Nodal', icon: '₹', meta: '₹64.2L', sub: 'UPI · IMPS · NEFT' }
          ]
        },
        {
          roleTitle: 'Order Execution',
          triggerLabel: 'Limit Order',
          compactTrigger: 'Order',
          items: [
            { label: 'Market Instant', icon: '⚡', meta: 'IOC', sub: 'Best available book' },
            { label: 'Limit Price', icon: '◈', meta: 'GTC', sub: 'Zero price slippage' },
            { label: 'Stop-Loss Guard', icon: '⚑', meta: 'Auto', sub: 'Trigger protection' },
            { label: 'TWAP Algorithmic', icon: '≈', meta: '4h', sub: 'Time-weighted slices' }
          ]
        },
        {
          roleTitle: 'Settlement Rail',
          triggerLabel: 'Instant Rail',
          compactTrigger: 'Rail',
          items: [
            { label: 'FedNow Instant', icon: '⚡', meta: '<5s', sub: '$0.25 flat fee' },
            { label: 'Same-Day ACH', icon: '→', meta: '4h', sub: 'Batch clearing' },
            { label: 'SWIFT gpi Wire', icon: '◎', meta: 'T+1', sub: '140+ countries' },
            { label: 'USDC On-Chain', icon: '◈', meta: '2s', sub: 'Base L2 settlement' }
          ]
        },
        {
          roleTitle: 'Portfolio View',
          triggerLabel: 'Net Liquidity',
          compactTrigger: 'Portfolio',
          items: [
            { label: 'Equities & ETFs', icon: '▲', meta: '+14.2%', sub: '32 active holdings' },
            { label: 'Fixed Income', icon: '▤', meta: '5.18%', sub: 'T-Bills & Munis' },
            { label: 'Cash & Sweep', icon: '◎', meta: '4.95%', sub: 'FDIC insured' },
            { label: 'Private Equity', icon: '❖', meta: '2.4x', sub: 'NAV quarterly' }
          ]
        },
        {
          roleTitle: 'Card Spend Limit',
          triggerLabel: 'Limit: $25K/mo',
          compactTrigger: 'Spend',
          items: [
            { label: 'Cloud Infra Only', icon: '☁', meta: '$50K', sub: 'AWS · GCP · Vercel' },
            { label: 'Team Travel', icon: '↗', meta: '$10K', sub: 'Airlines & hotels' },
            { label: 'SaaS Vendors', icon: '▣', meta: '$5K', sub: 'Auto-receipt match' },
            { label: 'Freeze Virtual Card', icon: '✕', meta: 'Lock', sub: 'Block new auths' }
          ]
        },
        {
          roleTitle: 'Tax Lot Method',
          triggerLabel: 'SpecID (MinTax)',
          compactTrigger: 'Tax Lot',
          items: [
            { label: 'MinTax Optimizer', icon: '✦', meta: 'Best', sub: 'Harvest losses first' },
            { label: 'FIFO Standard', icon: '→', meta: 'IRS', sub: 'First-in, first-out' },
            { label: 'LIFO Short-Term', icon: '←', meta: 'Alt', sub: 'Newest lots first' },
            { label: 'HIFO Highest Cost', icon: '▲', meta: 'Cap', sub: 'Minimize realized gain' }
          ]
        },
        {
          roleTitle: 'FX Corridor',
          triggerLabel: 'USD → INR',
          compactTrigger: 'FX Rate',
          items: [
            { label: 'USD → EUR', icon: '⇄', meta: '0.918', sub: '0 bps mid-market' },
            { label: 'USD → GBP', icon: '⇄', meta: '0.786', sub: 'Locked 24h quote' },
            { label: 'USD → INR', icon: '⇄', meta: '84.12', sub: 'Zero wire markup' },
            { label: 'EUR → JPY', icon: '⇄', meta: '164.8', sub: 'Instant treasury' }
          ]
        },
        {
          roleTitle: 'Wire Approval',
          triggerLabel: '2-of-3 Quorum',
          compactTrigger: 'Quorum',
          items: [
            { label: 'Auto-Approve <$5K', icon: '✓', meta: '1 sig', sub: 'Trusted vendor list' },
            { label: 'Dual Control', icon: '◈', meta: '2 sig', sub: 'Finance + VP Eng' },
            { label: 'Board Treasury', icon: '★', meta: '3 sig', sub: 'Hardware key req' },
            { label: 'Audit Hold Queue', icon: '◷', meta: '24h', sub: 'AML screen check' }
          ]
        },
        {
          roleTitle: 'Risk Profile',
          triggerLabel: 'Balanced 60/40',
          compactTrigger: 'Risk',
          items: [
            { label: 'Capital Preserve', icon: '◎', meta: 'Low', sub: '90% T-Bills' },
            { label: 'Balanced Growth', icon: '◐', meta: 'Med', sub: '60/40 index mix' },
            { label: 'Alpha Equity', icon: '▲', meta: 'High', sub: 'Factor tilted' },
            { label: 'Delta-Neutral', icon: '❖', meta: 'Hedge', sub: 'Vol-targeted' }
          ]
        },
        {
          roleTitle: 'Market Benchmark',
          triggerLabel: 'vs S&P 500',
          compactTrigger: 'Index',
          items: [
            { label: 'S&P 500 (SPY)', icon: '▲', meta: '+18.4%', sub: 'US Large Cap' },
            { label: 'NASDAQ 100 (QQQ)', icon: '⚡', meta: '+24.1%', sub: 'Tech Growth' },
            { label: 'NIFTY 50 Index', icon: '◈', meta: '+16.8%', sub: 'India Bluechip' },
            { label: 'US 10Y Treasury', icon: '▤', meta: '4.32%', sub: 'Risk-free yield' }
          ]
        }
      ]
    },
    {
      id: 'developer-ide',
      name: 'Developer & IDE',
      shortName: 'Dev & IDE',
      accent: '#38bdf8',
      icon: '{}',
      description: 'Git branch switchers, runtime targets, shell pickers, debuggers, diff layouts & log filters.',
      scenarios: [
        {
          roleTitle: 'Git Branch Switch',
          triggerLabel: '⎇ main',
          compactTrigger: 'Branch',
          items: [
            { label: 'main', icon: '⎇', meta: 'HEAD', sub: 'Protected · CI green' },
            { label: 'feat/agent-canvas', icon: '⎇', meta: '+14', sub: 'Active PR #108' },
            { label: 'fix/gpu-compositor', icon: '⎇', meta: '+3', sub: 'Ready to merge' },
            { label: 'release/v4.0', icon: '★', meta: 'Tag', sub: 'Signed commit' }
          ]
        },
        {
          roleTitle: 'Runtime Env',
          triggerLabel: 'Node 22 LTS',
          compactTrigger: 'Runtime',
          items: [
            { label: 'Node.js 22.11 LTS', icon: '◈', meta: 'V8', sub: 'Default workspace' },
            { label: 'Bun 1.2 Native', icon: '⚡', meta: 'JSC', sub: 'Sub-ms startup' },
            { label: 'Deno 2.1 Sandboxed', icon: '◎', meta: 'TS', sub: 'Zero-config perms' },
            { label: 'Python 3.13 uv', icon: '❖', meta: 'Py', sub: 'ML & eval scripts' }
          ]
        },
        {
          roleTitle: 'Terminal Shell',
          triggerLabel: 'zsh · 5.9',
          compactTrigger: 'Shell',
          items: [
            { label: 'zsh (Interactive)', icon: '>_', meta: 'macOS', sub: 'Starship prompt' },
            { label: 'bash 5.2 POSIX', icon: '$', meta: 'CI', sub: 'Script compatible' },
            { label: 'fish 3.7 Smart', icon: '▸', meta: 'Auto', sub: 'Autosuggestions' },
            { label: 'Docker Alpine sh', icon: '▣', meta: 'Pod', sub: 'Container exec' }
          ]
        },
        {
          roleTitle: 'Debugger Attach',
          triggerLabel: 'Attach: :9229',
          compactTrigger: 'Debug',
          items: [
            { label: 'Chrome DevTools', icon: '◎', meta: ':9222', sub: 'DOM + network' },
            { label: 'Node Inspector', icon: '⚡', meta: ':9229', sub: 'Breakpoints & heap' },
            { label: 'LLDB Native', icon: '◈', meta: 'C++', sub: 'Symbols loaded' },
            { label: 'Pytest Watch', icon: '✓', meta: 'TDD', sub: 'Re-run on save' }
          ]
        },
        {
          roleTitle: 'Log Level Filter',
          triggerLabel: 'Level: WARN+',
          compactTrigger: 'Logs',
          items: [
            { label: 'TRACE Verbose', icon: '◦', meta: 'All', sub: 'Every SQL & IPC' },
            { label: 'INFO Standard', icon: '○', meta: '1.2K', sub: 'Request lifecycle' },
            { label: 'WARN Anomalies', icon: '▲', meta: '18', sub: 'Retries & timeouts' },
            { label: 'ERROR Fatal Only', icon: '⚑', meta: '2', sub: 'Stack traces only' }
          ]
        },
        {
          roleTitle: 'Diff View Mode',
          triggerLabel: 'Split Diff',
          compactTrigger: 'Diff',
          items: [
            { label: 'Side-by-Side Split', icon: '◫', meta: '2-col', sub: 'Synced scroll' },
            { label: 'Unified Inline', icon: '▤', meta: '1-col', sub: 'Compact hunks' },
            { label: 'Ignore Whitespace', icon: '◎', meta: '-w', sub: 'Semantic changes' },
            { label: 'AST Structural', icon: '❖', meta: 'Tree', sub: 'Moved blocks' }
          ]
        },
        {
          roleTitle: 'Build Profile',
          triggerLabel: 'Build: Release',
          compactTrigger: 'Build',
          items: [
            { label: 'Dev HMR Fast', icon: '⚡', meta: '180ms', sub: 'Source maps on' },
            { label: 'Release Minified', icon: '▲', meta: 'Gzip', sub: 'Tree-shaken prod' },
            { label: 'Bundle Analyzer', icon: '◩', meta: 'Treemap', sub: 'Chunk size audit' },
            { label: 'WASM SIMD', icon: '◈', meta: 'O3', sub: 'Edge compute' }
          ]
        },
        {
          roleTitle: 'Linter Preset',
          triggerLabel: 'Biome Strict',
          compactTrigger: 'Lint',
          items: [
            { label: 'Biome Ultra-Fast', icon: '⚡', meta: '4ms', sub: 'Format + lint' },
            { label: 'ESLint Flat v9', icon: '✓', meta: 'Strict', sub: 'A11y + hooks' },
            { label: 'TypeScript Strict', icon: '{}', meta: 'tsc', sub: 'No implicit any' },
            { label: 'Stylelint CSS3', icon: '✦', meta: 'CSS', sub: 'Zero dead rules' }
          ]
        },
        {
          roleTitle: 'Container Registry',
          triggerLabel: 'ghcr.io/add',
          compactTrigger: 'Docker',
          items: [
            { label: 'GHCR (GitHub)', icon: '▣', meta: 'Latest', sub: 'Multi-arch arm64' },
            { label: 'Artifact Registry', icon: '☁', meta: 'GCP', sub: 'Signed Cosign' },
            { label: 'AWS ECR Private', icon: '◈', meta: 'Scan', sub: 'CVE clean' },
            { label: 'Local OrbStack', icon: '◎', meta: 'Dev', sub: 'Cached layers' }
          ]
        },
        {
          roleTitle: 'Package Manager',
          triggerLabel: 'pnpm 9.14',
          compactTrigger: 'Pkg',
          items: [
            { label: 'pnpm Workspaces', icon: '⚡', meta: 'Link', sub: 'Content-addressed' },
            { label: 'bun install', icon: '✦', meta: '0.4s', sub: 'Binary lockfile' },
            { label: 'npm ci Clean', icon: '▣', meta: 'CI', sub: 'Deterministic' },
            { label: 'Zero-Dep Vanilla', icon: '✓', meta: '0 KB', sub: 'Pure browser ESM' }
          ]
        }
      ]
    },
    {
      id: 'ecommerce',
      name: 'E-Commerce',
      shortName: 'E-Commerce',
      accent: '#fb923c',
      icon: '▣',
      description: 'Product sort selectors, size/fit pickers, fulfillment speeds, loyalty tiers & facet filters.',
      scenarios: [
        {
          roleTitle: 'Sort Products',
          triggerLabel: 'Sort: Featured',
          compactTrigger: 'Sort',
          items: [
            { label: 'Featured & Best', icon: '✦', meta: 'Top', sub: 'Curated relevance' },
            { label: 'Price: Low to High', icon: '↑', meta: '$', sub: 'Best value first' },
            { label: 'Price: High to Low', icon: '↓', meta: '$$$', sub: 'Flagship editions' },
            { label: 'Highest Rated', icon: '★', meta: '4.9★', sub: 'Verified buyers' }
          ]
        },
        {
          roleTitle: 'Size & Fit Picker',
          triggerLabel: 'Size: M (Regular)',
          compactTrigger: 'Size',
          items: [
            { label: 'Small (S)', icon: 'S', meta: 'In stock', sub: 'Chest 36–38"' },
            { label: 'Medium (M)', icon: 'M', meta: 'Popular', sub: 'Chest 38–40"' },
            { label: 'Large (L)', icon: 'L', meta: 'In stock', sub: 'Chest 41–43"' },
            { label: 'X-Large (XL)', icon: 'XL', meta: '3 left', sub: 'Chest 44–46"' }
          ]
        },
        {
          roleTitle: 'Delivery Speed',
          triggerLabel: 'Express 1-Day',
          compactTrigger: 'Shipping',
          items: [
            { label: 'Same-Day Courier', icon: '⚡', meta: '$12', sub: 'Arrives by 8 PM' },
            { label: 'Express Next-Day', icon: '→', meta: 'Free', sub: 'Prime / VIP perk' },
            { label: 'Carbon-Neutral', icon: '◎', meta: '3–5d', sub: 'Consolidated box' },
            { label: 'In-Store Pickup', icon: '▣', meta: '2 hrs', sub: 'SoHo Flagship' }
          ]
        },
        {
          roleTitle: 'Storefront Currency',
          triggerLabel: 'USD ($) · US',
          compactTrigger: 'Locale',
          items: [
            { label: 'United States ($)', icon: '$', meta: 'USD', sub: 'Tax at checkout' },
            { label: 'European Union (€)', icon: '€', meta: 'EUR', sub: 'VAT included' },
            { label: 'United Kingdom (£)', icon: '£', meta: 'GBP', sub: 'Free returns' },
            { label: 'India (₹)', icon: '₹', meta: 'INR', sub: 'UPI & GST invoice' }
          ]
        },
        {
          roleTitle: 'Department Facet',
          triggerLabel: 'All Gear',
          compactTrigger: 'Category',
          items: [
            { label: 'Audio & Studio', icon: '♫', meta: '142', sub: 'DACs & headphones' },
            { label: 'Keyboards & Desk', icon: '▣', meta: '98', sub: 'Custom tactile' },
            { label: 'Everyday Carry', icon: '◈', meta: '215', sub: 'Packs & sleeves' },
            { label: 'Limited Drops', icon: '✦', meta: '12', sub: 'Numbered runs' }
          ]
        },
        {
          roleTitle: 'Bundle Quantity',
          triggerLabel: 'Qty: 2 (Save 10%)',
          compactTrigger: 'Qty',
          items: [
            { label: 'Single Unit (1×)', icon: '1', meta: '$89', sub: 'Standard retail' },
            { label: 'Duo Pack (2×)', icon: '2', meta: '-10%', sub: 'Save $18 total' },
            { label: 'Studio Kit (4×)', icon: '4', meta: '-18%', sub: 'Free priority ship' },
            { label: 'Team Bulk (10+)', icon: '+', meta: '-28%', sub: 'Custom quote' }
          ]
        },
        {
          roleTitle: 'Loyalty Rewards',
          triggerLabel: 'Tier: Obsidian',
          compactTrigger: 'Rewards',
          items: [
            { label: 'Apply 2,400 Pts', icon: '✦', meta: '-$24', sub: 'Instant credit' },
            { label: 'Free Gift Wrap', icon: '◈', meta: 'VIP', sub: 'Linen box + card' },
            { label: 'Early Drop Pass', icon: '⚡', meta: '24h', sub: 'Reserved stock' },
            { label: 'Extended Warranty', icon: '✓', meta: '3 Yr', sub: 'Accidental cover' }
          ]
        },
        {
          roleTitle: 'Condition Grade',
          triggerLabel: 'Brand New Sealed',
          compactTrigger: 'Grade',
          items: [
            { label: 'Brand New Sealed', icon: '✦', meta: '100%', sub: 'Factory warranty' },
            { label: 'Open-Box Mint', icon: '◈', meta: '-15%', sub: 'Inspected A+' },
            { label: 'Certified Refurb', icon: '✓', meta: '-25%', sub: 'New battery + shell' },
            { label: 'Trade-In Credit', icon: '⇄', meta: '+$240', sub: 'Instant estimate' }
          ]
        },
        {
          roleTitle: 'Pickup Branch',
          triggerLabel: 'Downtown Loft',
          compactTrigger: 'Store',
          items: [
            { label: 'Downtown Loft', icon: '●', meta: '0.8mi', sub: '6 in stock today' },
            { label: 'Westside Gallery', icon: '●', meta: '2.4mi', sub: 'Ready in 1 hr' },
            { label: 'Airport Express', icon: '◐', meta: '9.1mi', sub: '2 left in vault' },
            { label: 'Ship to Locker', icon: '▣', meta: '24/7', sub: 'QR code pickup' }
          ]
        },
        {
          roleTitle: 'Return Policy',
          triggerLabel: 'Return / Exchange',
          compactTrigger: 'Returns',
          items: [
            { label: 'Instant Size Swap', icon: '⇄', meta: 'Free', sub: 'Ships before return' },
            { label: 'Store Credit +10%', icon: '✦', meta: 'Bonus', sub: 'Immediate balance' },
            { label: 'Original Card Refund', icon: '↶', meta: '3–5d', sub: 'QR drop-off label' },
            { label: 'Warranty Repair', icon: '⚙', meta: 'Cover', sub: 'Doorstep courier' }
          ]
        }
      ]
    },
    {
      id: 'media-audio',
      name: 'Media & Audio',
      shortName: 'Media & Audio',
      accent: '#ec4899',
      icon: '♫',
      description: 'Playback speed controls, HDR stream quality, spatial EQ presets, LUT graders & audio outputs.',
      scenarios: [
        {
          roleTitle: 'Stream Quality',
          triggerLabel: '4K HDR · 60fps',
          compactTrigger: 'Quality',
          items: [
            { label: '4K Dolby Vision', icon: '✦', meta: '24 Mbps', sub: 'HDR10+ · Atmos' },
            { label: '1440p QHD Crisp', icon: '◈', meta: '12 Mbps', sub: '60fps smooth' },
            { label: '1080p Studio HD', icon: '▣', meta: '6 Mbps', sub: 'Balanced bandwidth' },
            { label: 'Auto Adaptive', icon: '◎', meta: 'ABR', sub: 'Zero rebuffer' }
          ]
        },
        {
          roleTitle: 'Playback Speed',
          triggerLabel: 'Speed: 1.25×',
          compactTrigger: 'Speed',
          items: [
            { label: '0.75× Study Pace', icon: '◷', meta: 'Slow', sub: 'Pitch preserved' },
            { label: '1.00× Native', icon: '▸', meta: 'Orig', sub: 'Director timing' },
            { label: '1.50× Brisk', icon: '»', meta: 'Fast', sub: 'Smart silence trim' },
            { label: '2.00× Rapid Scan', icon: '⚡', meta: '2×', sub: 'Podcast turbo' }
          ]
        },
        {
          roleTitle: 'Audio Output',
          triggerLabel: 'Studio Monitors',
          compactTrigger: 'Output',
          items: [
            { label: 'Studio Monitors', icon: '♫', meta: '96kHz', sub: 'Balanced XLR' },
            { label: 'AirPods Max Spatial', icon: '◎', meta: 'BT 5.3', sub: 'Head tracking on' },
            { label: 'USB-C DAC Reference', icon: '◈', meta: '32-bit', sub: 'Lossless direct' },
            { label: 'HDMI eARC Atmos', icon: '▣', meta: '7.1.4', sub: 'Living room amp' }
          ]
        },
        {
          roleTitle: 'Spatial EQ Preset',
          triggerLabel: 'EQ: Reference',
          compactTrigger: 'EQ',
          items: [
            { label: 'Flat Reference', icon: '▬', meta: '0 dB', sub: 'Mastering neutral' },
            { label: 'Warm Analog Tape', icon: '≈', meta: '+2 dB', sub: 'Silky lows' },
            { label: 'Vocal Presence', icon: '✦', meta: '+3 dB', sub: 'Crisp dialogue' },
            { label: 'Late Night Cinema', icon: '☾', meta: 'DRC', sub: 'Tamed peaks' }
          ]
        },
        {
          roleTitle: 'Subtitle Track',
          triggerLabel: 'CC: English SDH',
          compactTrigger: 'Captions',
          items: [
            { label: 'English (SDH)', icon: 'CC', meta: 'On', sub: 'Speaker cues' },
            { label: 'Español (LATAM)', icon: 'ES', meta: 'Sync', sub: 'Verified human' },
            { label: '日本語 (Japanese)', icon: 'JP', meta: 'Ruby', sub: 'Dual transcript' },
            { label: 'Captions Off', icon: '○', meta: 'Off', sub: 'Clean canvas' }
          ]
        },
        {
          roleTitle: 'Color Grading LUT',
          triggerLabel: 'LUT: Kodak 2383',
          compactTrigger: 'LUT',
          items: [
            { label: 'Kodak 2383 Print', icon: '◈', meta: '35mm', sub: 'Rich teal & amber' },
            { label: 'ARRI LogC4 → 709', icon: '▣', meta: 'Rec709', sub: 'Broadcast neutral' },
            { label: 'Noir Silver Halide', icon: '◐', meta: 'B&W', sub: 'Deep contrast' },
            { label: 'Bypass Raw Log', icon: '○', meta: 'RAW', sub: 'Ungraded sensor' }
          ]
        },
        {
          roleTitle: 'Export Codec',
          triggerLabel: 'ProRes 422 HQ',
          compactTrigger: 'Codec',
          items: [
            { label: 'Apple ProRes 422 HQ', icon: '★', meta: '.mov', sub: '10-bit mastering' },
            { label: 'AV1 Hardware 10-bit', icon: '⚡', meta: '.mp4', sub: 'Web ultra-compact' },
            { label: 'H.265 HEVC Main10', icon: '◈', meta: '.mp4', sub: 'Universal HDR' },
            { label: 'GIF / WebP Loop', icon: '◎', meta: '.webp', sub: 'Social preview' }
          ]
        },
        {
          roleTitle: 'Mic Input Gain',
          triggerLabel: 'Mic: Shure SM7B',
          compactTrigger: 'Mic',
          items: [
            { label: 'Shure SM7B (+48V)', icon: '●', meta: '-12dB', sub: 'Broadcast cardioid' },
            { label: 'Neumann Condenser', icon: '✦', meta: '-16dB', sub: 'Vocal booth' },
            { label: 'AI Voice Isolation', icon: '◈', meta: 'Clean', sub: 'Zero room reverb' },
            { label: 'Mute Input', icon: '✕', meta: 'Off', sub: 'Push-to-talk' }
          ]
        },
        {
          roleTitle: 'Queue Behavior',
          triggerLabel: 'Queue: Smart Mix',
          compactTrigger: 'Queue',
          items: [
            { label: 'Play Next', icon: '▸', meta: '#1', sub: 'Top of stack' },
            { label: 'Smart DJ Autoplay', icon: '✦', meta: 'AI', sub: 'BPM-matched flow' },
            { label: 'Loop Track', icon: '↻', meta: '1×', sub: 'Seamless crossfade' },
            { label: 'Clear Up Next', icon: '✕', meta: '0', sub: 'Keep playing now' }
          ]
        },
        {
          roleTitle: 'Sample Rate',
          triggerLabel: '48 kHz · 24-bit',
          compactTrigger: 'Clock',
          items: [
            { label: '44.1 kHz CD Master', icon: '◎', meta: '16-bit', sub: 'Streaming release' },
            { label: '48 kHz Video Sync', icon: '◈', meta: '24-bit', sub: 'Broadcast standard' },
            { label: '96 kHz Hi-Res', icon: '✦', meta: '24-bit', sub: 'Archival mix' },
            { label: '192 kHz DSD Studio', icon: '★', meta: '32-bit', sub: 'Ultra-low jitter' }
          ]
        }
      ]
    },
    {
      id: 'analytics-data',
      name: 'Analytics & Data',
      shortName: 'Analytics',
      accent: '#2dd4bf',
      icon: '◩',
      description: 'Time window pickers, SQL engines, metric aggregations, cohort filters & chart switchers.',
      scenarios: [
        {
          roleTitle: 'Time Granularity',
          triggerLabel: 'Last 30 Days',
          compactTrigger: 'Range',
          items: [
            { label: 'Real-Time (15m)', icon: '⚡', meta: '1s', sub: 'Live streaming' },
            { label: 'Last 24 Hours', icon: '◷', meta: '1h', sub: 'Hourly rollups' },
            { label: 'Last 30 Days', icon: '▤', meta: '1d', sub: 'Daily cohorts' },
            { label: 'Quarter-to-Date', icon: '◈', meta: '1w', sub: 'Executive YoY' }
          ]
        },
        {
          roleTitle: 'SQL Query Engine',
          triggerLabel: 'DuckDB In-Mem',
          compactTrigger: 'Engine',
          items: [
            { label: 'DuckDB Local', icon: '⚡', meta: '18ms', sub: 'Parquet zero-copy' },
            { label: 'BigQuery Serverless', icon: '☁', meta: 'PB', sub: 'BI Engine cached' },
            { label: 'ClickHouse OLAP', icon: '◈', meta: '42ms', sub: 'Billion-row scans' },
            { label: 'Snowflake XL', icon: '❄', meta: 'SQL', sub: 'Governed warehouse' }
          ]
        },
        {
          roleTitle: 'Metric Aggregation',
          triggerLabel: 'P95 Latency',
          compactTrigger: 'Metric',
          items: [
            { label: 'Median (P50)', icon: '▬', meta: '42ms', sub: 'Typical user' },
            { label: 'Tail (P95)', icon: '▲', meta: '128ms', sub: 'SLO budget' },
            { label: 'Extreme (P99)', icon: '⚑', meta: '310ms', sub: 'Outlier alerts' },
            { label: 'Weighted Average', icon: '≈', meta: '56ms', sub: 'Volume adjusted' }
          ]
        },
        {
          roleTitle: 'Cohort Segment',
          triggerLabel: 'Segment: Power',
          compactTrigger: 'Cohort',
          items: [
            { label: 'All Active Users', icon: '◎', meta: '148K', sub: '30d rolling' },
            { label: 'Power Builders', icon: '✦', meta: '19.4K', sub: '5+ sessions/wk' },
            { label: 'New Signups (7d)', icon: '+', meta: '6.2K', sub: 'Onboarding funnel' },
            { label: 'At-Risk Churn', icon: '⚑', meta: '410', sub: 'Drop >40% usage' }
          ]
        },
        {
          roleTitle: 'Chart Visual Type',
          triggerLabel: 'Area Spline',
          compactTrigger: 'Chart',
          items: [
            { label: 'Smooth Area Spline', icon: '≈', meta: 'Trend', sub: 'Gradient fill' },
            { label: 'Stacked Bar Cohort', icon: '▤', meta: 'Mix', sub: 'Category share' },
            { label: 'Scatter Correlation', icon: '❖', meta: 'R²', sub: 'Outlier detection' },
            { label: 'Cohort Heatmap', icon: '⊞', meta: 'D30', sub: 'Retention matrix' }
          ]
        },
        {
          roleTitle: 'Attribution Model',
          triggerLabel: 'Data-Driven AI',
          compactTrigger: 'Model',
          items: [
            { label: 'Data-Driven Shapley', icon: '✦', meta: 'ML', sub: 'Multi-touch credit' },
            { label: 'First-Touch Source', icon: '→', meta: 'Acq', sub: 'Top-of-funnel' },
            { label: 'Last-Touch Convert', icon: '←', meta: 'Close', sub: 'Final click' },
            { label: 'Time-Decay 7d', icon: '◷', meta: 'Half', sub: 'Recency biased' }
          ]
        },
        {
          roleTitle: 'Export Dataset',
          triggerLabel: 'Export Report',
          compactTrigger: 'Export',
          items: [
            { label: 'Apache Parquet', icon: '◈', meta: '2.1MB', sub: 'Columnar typed' },
            { label: 'Clean CSV (UTF-8)', icon: '▤', meta: '8.4MB', sub: 'Excel compatible' },
            { label: 'JSON Lines Stream', icon: '{}', meta: 'API', sub: 'NDJSON schema' },
            { label: 'Executive PDF Deck', icon: '↗', meta: '6 pg', sub: 'Auto-narrated' }
          ]
        },
        {
          roleTitle: 'Anomaly Guard',
          triggerLabel: 'Sensitivity: 3σ',
          compactTrigger: 'Alerts',
          items: [
            { label: 'Strict (2σ)', icon: '⚑', meta: 'High', sub: 'Catch subtle dips' },
            { label: 'Balanced (3σ)', icon: '◈', meta: 'Std', sub: 'Seasonality aware' },
            { label: 'Critical Only (4σ)', icon: '▲', meta: 'Low', sub: 'Major spikes only' },
            { label: 'Mute Forecast', icon: '○', meta: 'Off', sub: 'Maintenance mode' }
          ]
        },
        {
          roleTitle: 'Freshness SLA',
          triggerLabel: 'Sync: Real-Time',
          compactTrigger: 'Sync',
          items: [
            { label: 'CDC Streaming', icon: '⚡', meta: '<2s', sub: 'Kafka → Iceberg' },
            { label: 'Micro-Batch 5m', icon: '◷', meta: '5m', sub: 'Incremental dbt' },
            { label: 'Hourly Snapshot', icon: '◐', meta: '1h', sub: 'Cost optimized' },
            { label: 'Nightly Warehouse', icon: '☾', meta: '24h', sub: 'Full backfill' }
          ]
        },
        {
          roleTitle: 'Breakdown Dimension',
          triggerLabel: 'Group by: Region',
          compactTrigger: 'Group',
          items: [
            { label: 'By Geography', icon: '◎', meta: '42', sub: 'Country & metro' },
            { label: 'By Plan Tier', icon: '★', meta: '4', sub: 'ARR weighted' },
            { label: 'By Client Platform', icon: '▣', meta: '6', sub: 'Web · iOS · CLI' },
            { label: 'By Acquisition', icon: '↗', meta: '12', sub: 'UTM campaign' }
          ]
        }
      ]
    },
    {
      id: 'gaming-3d',
      name: 'Gaming & 3D',
      shortName: 'Gaming & 3D',
      accent: '#f43f5e',
      icon: '❖',
      description: 'Graphics presets, ray-tracing shaders, server matchmaking, camera rigs & HUD telemetry.',
      scenarios: [
        {
          roleTitle: 'Graphics Preset',
          triggerLabel: 'Ultra · Path Trace',
          compactTrigger: 'Graphics',
          items: [
            { label: 'Esports Competitive', icon: '⚡', meta: '360fps', sub: 'Min input latency' },
            { label: 'High Performance', icon: '◈', meta: '144fps', sub: 'DLSS Quality' },
            { label: 'Cinematic Ultra', icon: '✦', meta: '90fps', sub: 'Volumetric fog' },
            { label: 'Overdrive Path RT', icon: '★', meta: '60fps', sub: 'Full global illum' }
          ]
        },
        {
          roleTitle: 'Matchmaking Server',
          triggerLabel: 'NA-East · 18ms',
          compactTrigger: 'Server',
          items: [
            { label: 'NA-East Virginia', icon: '●', meta: '18ms', sub: '128-tick · Optimal' },
            { label: 'EU-Central Frankfurt', icon: '●', meta: '34ms', sub: '128-tick · High pop' },
            { label: 'AP-Singapore', icon: '◐', meta: '52ms', sub: 'Ranked queue' },
            { label: 'Auto Lowest Ping', icon: '✦', meta: 'Auto', sub: 'Dynamic route' }
          ]
        },
        {
          roleTitle: 'Render Pipeline',
          triggerLabel: 'WebGPU PBR',
          compactTrigger: 'Shader',
          items: [
            { label: 'WebGPU Lit PBR', icon: '✦', meta: 'WGSL', sub: 'Metallic roughness' },
            { label: 'Wireframe Mesh', icon: '❖', meta: 'Tris', sub: 'Topology overlay' },
            { label: 'Normal Map Debug', icon: '◈', meta: 'RGB', sub: 'Tangent space' },
            { label: 'Clay Matcap Studio', icon: '◎', meta: 'Sculpt', sub: 'Silhouette check' }
          ]
        },
        {
          roleTitle: 'Camera Rig Mode',
          triggerLabel: 'Cam: Orbit 3D',
          compactTrigger: 'Camera',
          items: [
            { label: 'Orbit Turntable', icon: '↻', meta: '360°', sub: 'Damped inertia' },
            { label: 'First-Person Fly', icon: '▲', meta: 'WASD', sub: 'Free-cam inspect' },
            { label: 'Isometric Ortho', icon: '▣', meta: '0 FOV', sub: 'Architectural CAD' },
            { label: 'Cinematic Dolly', icon: '◈', meta: '35mm', sub: 'Depth of field' }
          ]
        },
        {
          roleTitle: 'Loadout Class',
          triggerLabel: 'Class: Vanguard',
          compactTrigger: 'Loadout',
          items: [
            { label: 'Cyber Vanguard', icon: '▲', meta: 'Tank', sub: 'Aegis kinetic shield' },
            { label: 'Shadow Recon', icon: '◈', meta: 'Stealth', sub: 'Optical cloak' },
            { label: 'Arc Technomancer', icon: '⚡', meta: 'DPS', sub: 'Drone swarm' },
            { label: 'Field Medic', icon: '+', meta: 'Heal', sub: 'Nano-regen aura' }
          ]
        },
        {
          roleTitle: 'Frame Rate Cap',
          triggerLabel: 'Cap: 240 Hz',
          compactTrigger: 'FPS Cap',
          items: [
            { label: '60 FPS Battery', icon: '◎', meta: '16.6ms', sub: 'Silent fans' },
            { label: '120 FPS ProMotion', icon: '◈', meta: '8.3ms', sub: 'VRR synced' },
            { label: '240 FPS OLED', icon: '⚡', meta: '4.1ms', sub: 'Zero motion blur' },
            { label: 'Uncapped Benchmark', icon: '★', meta: 'Max', sub: 'GPU stress test' }
          ]
        },
        {
          roleTitle: 'Ray Tracing Mode',
          triggerLabel: 'RT: Reflections',
          compactTrigger: 'RayTrace',
          items: [
            { label: 'RT Off (Raster)', icon: '○', meta: '+45%', sub: 'Baked lightmaps' },
            { label: 'RT Reflections', icon: '◐', meta: '2-ray', sub: 'Crisp glass & water' },
            { label: 'RT Global Illum', icon: '●', meta: '4-ray', sub: 'Real bounce light' },
            { label: 'Full Path Tracing', icon: '✦', meta: 'Cine', sub: 'Zero approximations' }
          ]
        },
        {
          roleTitle: 'Voice Comms',
          triggerLabel: 'Squad Voice',
          compactTrigger: 'Comms',
          items: [
            { label: 'Squad Private', icon: '♫', meta: '4/4', sub: 'Spatial 3D audio' },
            { label: 'Team Tactical', icon: '◈', meta: '12', sub: 'Push-to-talk [V]' },
            { label: 'Proximity Open', icon: '◎', meta: '25m', sub: 'In-world distance' },
            { label: 'Deafen & Mute', icon: '✕', meta: 'Solo', sub: 'Focus mode' }
          ]
        },
        {
          roleTitle: 'Physics Substeps',
          triggerLabel: 'Physics: 120Hz',
          compactTrigger: 'Physics',
          items: [
            { label: '60 Hz Standard', icon: '◎', meta: '1×', sub: 'Rigid body core' },
            { label: '120 Hz Precision', icon: '◈', meta: '2×', sub: 'Zero tunneling' },
            { label: '240 Hz Cloth/Fluid', icon: '≈', meta: '4×', sub: 'XPBD solver' },
            { label: 'Deterministic Lock', icon: '✓', meta: 'Net', sub: 'Rollback replay' }
          ]
        },
        {
          roleTitle: 'Telemetry HUD',
          triggerLabel: 'HUD: Compact',
          compactTrigger: 'HUD',
          items: [
            { label: 'Minimal FPS Pill', icon: '◦', meta: 'Top-R', sub: 'Frametime ms' },
            { label: 'Full GPU + VRAM', icon: '▤', meta: 'Graph', sub: '1% lows & temp' },
            { label: 'Netcode Packet', icon: '⚡', meta: 'Ping', sub: 'Jitter & loss %' },
            { label: 'Clean Photo Mode', icon: '○', meta: 'Hide', sub: 'Zero UI overlay' }
          ]
        }
      ]
    },
    {
      id: 'mobile-os',
      name: 'Mobile & OS',
      shortName: 'Mobile & OS',
      accent: '#0ea5e9',
      icon: '◎',
      description: 'Focus modes, ProMotion refresh rates, battery profiles, privacy scopes & haptic controls.',
      scenarios: [
        {
          roleTitle: 'Focus Mode',
          triggerLabel: 'Focus: Deep Work',
          compactTrigger: 'Focus',
          items: [
            { label: 'Deep Work Flow', icon: '✦', meta: '2h', sub: 'Only VIP & builds' },
            { label: 'Personal Evening', icon: '☾', meta: 'Home', sub: 'Silence work Slack' },
            { label: 'Driving Auto', icon: '→', meta: 'Car', sub: 'Auto-reply SMS' },
            { label: 'Do Not Disturb', icon: '●', meta: 'All', sub: 'Calls muted' }
          ]
        },
        {
          roleTitle: 'Display Refresh',
          triggerLabel: 'ProMotion 120Hz',
          compactTrigger: 'Display',
          items: [
            { label: 'Adaptive 1–120Hz', icon: '✦', meta: 'LTPO', sub: 'Silky + efficient' },
            { label: 'Locked 60Hz Eco', icon: '◎', meta: '+3h', sub: 'Extended battery' },
            { label: 'True Tone Cinema', icon: '◐', meta: 'P3', sub: 'Ambient white' },
            { label: 'Night Shift Warm', icon: '☾', meta: '2700K', sub: 'Zero blue glare' }
          ]
        },
        {
          roleTitle: 'Power Profile',
          triggerLabel: 'Battery: Smart',
          compactTrigger: 'Power',
          items: [
            { label: 'High Performance', icon: '⚡', meta: 'Max', sub: 'Full CPU boost' },
            { label: 'Adaptive Smart', icon: '◈', meta: 'Auto', sub: 'Balanced thermals' },
            { label: 'Low Power Saver', icon: '◎', meta: '+40%', sub: 'Pause bg fetch' },
            { label: '80% Charge Limit', icon: '✓', meta: 'Health', sub: 'Preserve cells' }
          ]
        },
        {
          roleTitle: 'Privacy Location',
          triggerLabel: 'Location: Precise',
          compactTrigger: 'Privacy',
          items: [
            { label: 'While Using App', icon: '◎', meta: 'Safe', sub: 'Foreground only' },
            { label: 'Approximate Area', icon: '◐', meta: '3 km', sub: 'Weather & news' },
            { label: 'Allow Once', icon: '1', meta: 'Temp', sub: 'Prompt next launch' },
            { label: 'Never Share', icon: '✕', meta: 'Off', sub: 'Blocked at OS' }
          ]
        },
        {
          roleTitle: 'Nearby Share',
          triggerLabel: 'Share: Contacts',
          compactTrigger: 'Share',
          items: [
            { label: 'Contacts Only', icon: '◈', meta: 'Safe', sub: 'Verified Apple/Peer' },
            { label: 'Everyone (10 Min)', icon: '◎', meta: 'Temp', sub: 'Auto-reverts' },
            { label: 'Local Wi-Fi Direct', icon: '⚡', meta: '1Gbps', sub: 'Zero cloud upload' },
            { label: 'Receiving Off', icon: '○', meta: 'Off', sub: 'Hidden device' }
          ]
        },
        {
          roleTitle: 'Appearance Theme',
          triggerLabel: 'Theme: Auto',
          compactTrigger: 'Theme',
          items: [
            { label: 'Midnight OLED', icon: '☾', meta: 'Dark', sub: 'True black pixels' },
            { label: 'Daylight Crisp', icon: '☀', meta: 'Light', sub: 'High outdoor nit' },
            { label: 'Sunset Schedule', icon: '◐', meta: 'Auto', sub: 'Follows solar arc' },
            { label: 'High Contrast', icon: '◈', meta: 'AAA', sub: 'WCAG enhanced' }
          ]
        },
        {
          roleTitle: 'Haptic Engine',
          triggerLabel: 'Haptics: Crisp',
          compactTrigger: 'Haptics',
          items: [
            { label: 'Crisp Micro-Taps', icon: '◈', meta: '100%', sub: 'Tactile detents' },
            { label: 'Subtle Gentle', icon: '◎', meta: '50%', sub: 'Soft confirmation' },
            { label: 'Keyboard Clicks', icon: '▣', meta: 'Keys', sub: 'Low-latency buzz' },
            { label: 'Silent Zero-Buzz', icon: '○', meta: 'Off', sub: 'Completely still' }
          ]
        },
        {
          roleTitle: 'Network Routing',
          triggerLabel: 'Wi-Fi 7 · 6GHz',
          compactTrigger: 'Network',
          items: [
            { label: 'Wi-Fi 7 Studio', icon: '⚡', meta: '2.4G', sub: 'WPA3 · 6 GHz' },
            { label: '5G Ultra-Wideband', icon: '▲', meta: 'Cell', sub: 'Auto failover' },
            { label: 'WireGuard VPN', icon: '◈', meta: 'Enc', sub: 'Zero-trust tunnel' },
            { label: 'Airplane Offline', icon: '✕', meta: 'Off', sub: 'Radios disabled' }
          ]
        },
        {
          roleTitle: 'Quick Control',
          triggerLabel: 'Control Center',
          compactTrigger: 'Quick',
          items: [
            { label: 'Screen Record', icon: '●', meta: '60fps', sub: 'With mic audio' },
            { label: 'QR Code Scanner', icon: '⊞', meta: 'Cam', sub: 'Instant deep link' },
            { label: 'Torch Beam', icon: '☀', meta: '75%', sub: 'Adjustable width' },
            { label: 'Mirror Display', icon: '▣', meta: '4K', sub: 'Zero-lag cast' }
          ]
        },
        {
          roleTitle: 'App Permissions',
          triggerLabel: 'Access: Scoped',
          compactTrigger: 'Access',
          items: [
            { label: 'Selected Photos', icon: '▣', meta: '12', sub: 'Sandboxed picker' },
            { label: 'Camera + Mic', icon: '◎', meta: 'Ask', sub: 'Orange LED guard' },
            { label: 'Clipboard Paste', icon: '▤', meta: 'Prompt', sub: 'Prevent snooping' },
            { label: 'Local Network', icon: '◈', meta: 'Allow', sub: 'Chromecast & dev' }
          ]
        }
      ]
    },
    {
      id: 'editorial-brand',
      name: 'Editorial & Brand',
      shortName: 'Editorial',
      accent: '#eab308',
      icon: '§',
      description: 'Type scale presets, publication editions, reading comfort, citation formats & brand palettes.',
      scenarios: [
        {
          roleTitle: 'Publication Edition',
          triggerLabel: 'Global Edition',
          compactTrigger: 'Edition',
          items: [
            { label: 'Global Dispatch', icon: '§', meta: 'INTL', sub: 'Design & culture' },
            { label: 'Americas Bureau', icon: '§', meta: 'US', sub: 'NYC & SF desk' },
            { label: 'Europe Print', icon: '§', meta: 'EU', sub: 'London & Zurich' },
            { label: 'Asia-Pacific', icon: '§', meta: 'APAC', sub: 'Tokyo & Bengaluru' }
          ]
        },
        {
          roleTitle: 'Typography Scale',
          triggerLabel: 'Type: Editorial',
          compactTrigger: 'Type',
          items: [
            { label: 'Swiss Grotesk', icon: 'Aa', meta: '1.25', sub: 'Inter + Jakarta' },
            { label: 'Literary Serif', icon: 'Aa', meta: '1.33', sub: 'Newsreader + Georgia' },
            { label: 'Technical Mono', icon: '{}', meta: '1.20', sub: 'JetBrains Mono' },
            { label: 'Poster Display', icon: 'A', meta: '1.50', sub: 'High-impact hero' }
          ]
        },
        {
          roleTitle: 'Reading Comfort',
          triggerLabel: 'Reader: Sepia',
          compactTrigger: 'Reader',
          items: [
            { label: 'Warm Parchment', icon: '☀', meta: 'Sepia', sub: 'Long-form ease' },
            { label: 'Gallery Paper', icon: '▫', meta: 'White', sub: 'Crisp editorial' },
            { label: 'Archival Slate', icon: '◐', meta: 'Dim', sub: 'Soft low-glare' },
            { label: 'Nocturne Ink', icon: '☾', meta: 'Dark', sub: 'Night reading' }
          ]
        },
        {
          roleTitle: 'Citation Format',
          triggerLabel: 'Cite: BibTeX',
          compactTrigger: 'Cite',
          items: [
            { label: 'BibTeX Entry', icon: '{}', meta: '.bib', sub: 'LaTeX & arXiv' },
            { label: 'APA 7th Edition', icon: '§', meta: 'APA', sub: 'Academic journals' },
            { label: 'Chicago Notes', icon: '▤', meta: 'CMS', sub: 'Humanities print' },
            { label: 'Markdown Link', icon: '↗', meta: '.md', sub: 'Blog & docs' }
          ]
        },
        {
          roleTitle: 'Brand Palette',
          triggerLabel: 'Brand: Obsidian',
          compactTrigger: 'Brand',
          items: [
            { label: 'Obsidian & Gold', icon: '●', meta: 'Lux', sub: 'Flagship identity' },
            { label: 'Swiss Vermilion', icon: '●', meta: 'Grid', sub: 'International style' },
            { label: 'Botanical Sage', icon: '●', meta: 'Calm', sub: 'Organic editorial' },
            { label: 'Cobalt Blueprint', icon: '●', meta: 'Tech', sub: 'Architectural' }
          ]
        },
        {
          roleTitle: 'Grid Column System',
          triggerLabel: 'Grid: 12-Col',
          compactTrigger: 'Grid',
          items: [
            { label: '12-Col Swiss Modular', icon: '⊞', meta: '24px', sub: 'Classic web grid' },
            { label: 'Asymmetric 5 / 7', icon: '◫', meta: 'Edit', sub: 'Magazine spreads' },
            { label: '68ch Golden Measure', icon: '▤', meta: 'Read', sub: 'Optimal line length' },
            { label: 'Bento Showcase', icon: '▣', meta: 'Fluid', sub: 'Feature tiles' }
          ]
        },
        {
          roleTitle: 'Print Proof Profile',
          triggerLabel: 'Proof: CMYK',
          compactTrigger: 'Proof',
          items: [
            { label: 'CMYK Coated Fogra39', icon: '◈', meta: '300dpi', sub: 'Offset litho' },
            { label: 'Display P3 Wide', icon: '✦', meta: 'Web', sub: 'Vibrant digital' },
            { label: 'sRGB Universal', icon: '◎', meta: 'Std', sub: 'Consistent export' },
            { label: 'Risograph Duotone', icon: '◐', meta: '2-Ink', sub: 'Indie zine print' }
          ]
        },
        {
          roleTitle: 'Translation Locale',
          triggerLabel: 'Lang: English',
          compactTrigger: 'Lang',
          items: [
            { label: 'English (Original)', icon: 'EN', meta: '100%', sub: 'Author draft' },
            { label: 'Français (Paris)', icon: 'FR', meta: 'Edit', sub: 'Typo guillemets' },
            { label: 'Deutsch (Zürich)', icon: 'DE', meta: 'Edit', sub: 'Swiss German' },
            { label: 'हिन्दी (Hindi)', icon: 'HI', meta: 'Beta', sub: 'Devanagari script' }
          ]
        },
        {
          roleTitle: 'Issue Archive',
          triggerLabel: 'Vol. XII · 2026',
          compactTrigger: 'Archive',
          items: [
            { label: 'Vol. XII — Motion', icon: '§', meta: 'Now', sub: 'Current quarterly' },
            { label: 'Vol. XI — Agentic', icon: '§', meta: 'Q3', sub: 'AI interfaces' },
            { label: 'Vol. X — Tactile', icon: '§', meta: 'Q2', sub: 'Spatial depth' },
            { label: 'Vol. IX — Systems', icon: '§', meta: 'Q1', sub: 'Design tokens' }
          ]
        },
        {
          roleTitle: 'Editorial Voice',
          triggerLabel: 'Tone: Authoritative',
          compactTrigger: 'Voice',
          items: [
            { label: 'Authoritative Craft', icon: '★', meta: 'Pro', sub: 'Staff-level rigor' },
            { label: 'Concise Executive', icon: '▬', meta: 'Brief', sub: 'Zero filler prose' },
            { label: 'Playful Kinetic', icon: '✦', meta: 'Warm', sub: 'Launch announcements' },
            { label: 'Technical Reference', icon: '{}', meta: 'Docs', sub: 'API & specs' }
          ]
        }
      ]
    }
  ];

  const SWATCH_PALETTES = [
    ['#6366f1', '#38bdf8', '#10b981', '#f59e0b', '#f43f5e', '#a855f7'],
    ['#0ea5e9', '#22d3ee', '#2dd4bf', '#34d399', '#818cf8', '#ec4899'],
    ['#facc15', '#fb923c', '#f43f5e', '#a855f7', '#38bdf8', '#22c55e']
  ];

  const STATUS_COLORS = ['#22c55e', '#a855f7', '#f59e0b', '#ef4444'];
  const SHORTCUT_KEYS = [
    ['⌘', 'K'],
    ['⇧', '⌘', 'P'],
    ['⌘', 'Enter'],
    ['⌥', 'E']
  ];

  const COMPACT_ARCHETYPES = new Set(['dd-094', 'dd-098', 'dd-099', 'dd-100']);

  function buildAdaptedItems(archetype, scenario, useCase, skinIndex) {
    const baseItems = scenario.items;

    // Preserve interactive widget contracts for #081 .. #090 while customizing domain content!
    if (archetype.interactive === 'multiselect') {
      return baseItems.map((entry, i) => ({
        label: entry.label,
        meta: entry.meta || '',
        checked: i < 2
      }));
    }

    if (archetype.interactive === 'profile') {
      return baseItems.map((entry, i) => ({
        label: entry.label,
        icon: entry.icon || '◈',
        meta: entry.meta || '',
        danger: i === baseItems.length - 1
      }));
    }

    if (archetype.interactive === 'notifications') {
      return baseItems.map((entry, i) => ({
        label: entry.label,
        icon: i < 2 ? '●' : '○',
        sub: entry.sub || `${useCase.shortName} · ${entry.meta || 'Live'}`,
        unread: i < 2
      }));
    }

    if (archetype.interactive === 'swatch') {
      const palette = SWATCH_PALETTES[skinIndex % SWATCH_PALETTES.length];
      return baseItems.map((entry, i) => {
        const hex = palette[i % palette.length];
        return {
          label: entry.label,
          color: hex,
          meta: hex.toUpperCase()
        };
      });
    }

    if (archetype.interactive === 'workspace') {
      return baseItems.map((entry, i) => ({
        label: entry.label,
        icon: (entry.label || 'A').charAt(0).toUpperCase(),
        sub: entry.sub || entry.meta || useCase.shortName,
        active: i === 0
      }));
    }

    if (archetype.interactive === 'status') {
      return baseItems.map((entry, i) => ({
        label: entry.label,
        color: STATUS_COLORS[i % STATUS_COLORS.length],
        meta: entry.meta || 'Live'
      }));
    }

    if (archetype.interactive === 'shortcuts') {
      return baseItems.map((entry, i) => ({
        label: entry.label,
        icon: entry.icon || '⌘',
        keys: SHORTCUT_KEYS[i % SHORTCUT_KEYS.length]
      }));
    }

    if (archetype.interactive === 'nested') {
      return [
        { label: baseItems[0].label, icon: baseItems[0].icon || '◈', meta: baseItems[0].meta || '' },
        {
          label: `${scenario.compactTrigger} Presets`,
          icon: '❖',
          submenu: [
            { label: baseItems[1].label, meta: baseItems[1].meta || '01' },
            { label: baseItems[2].label, meta: baseItems[2].meta || '02' },
            { label: baseItems[3].label, meta: baseItems[3].meta || '03' }
          ]
        },
        { label: baseItems[2].label, icon: baseItems[2].icon || '✦', meta: baseItems[2].meta || '' },
        { label: baseItems[3].label, icon: baseItems[3].icon || '↗', meta: baseItems[3].meta || '' }
      ];
    }

    if (COMPACT_ARCHETYPES.has(archetype.cls)) {
      return baseItems.map((entry) => ({
        label: entry.label.split(' ')[0].slice(0, 10),
        icon: entry.icon || '✦',
        meta: ''
      }));
    }

    return baseItems.map((entry) => ({
      label: entry.label,
      icon: entry.icon || '◈',
      meta: entry.meta || '',
      sub: archetype.cls === 'dd-024' || archetype.cls === 'dd-025' ? entry.sub : undefined
    }));
  }

  function buildCatalog() {
    const catalog = [];
    const totalArchetypes = BASE_ARCHETYPES.length; // 100
    const totalSkins = DESIGN_SKINS.length; // 10
    const totalUseCases = USE_CASES.length; // 10

    if (totalArchetypes === 0) return catalog;

    // Orthogonal 10×10×10 matrix ordering:
    // Guarantees:
    // - 1,000 unique (archetype, skin) pairs (100 × 10)
    // - Exactly 100 items per Animation Category, 100 per Skin, 100 per Use Case
    // - Every (Category, Skin, UseCase) triple has 1 unique component (no empty filter intersections!)
    // - Page 1 (#0001..#0036) showcases ALL 10 categories, ALL 10 skins, and ALL 10 use cases immediately!
    let seq = 0;
    for (let wave = 0; wave < totalSkins; wave += 1) {
      for (let inCat = 0; inCat < 10; inCat += 1) {
        for (let catIdx = 0; catIdx < 10; catIdx += 1) {
          const archetypeIdx = catIdx * 10 + inCat;
          const archetype = BASE_ARCHETYPES[archetypeIdx];
          if (!archetype) continue;

          // Bijective skin index per (archetype, wave)
          const skinIdx = (wave + catIdx + inCat * 3) % totalSkins;
          // Orthogonal useCase index: for fixed (catIdx, skinIdx), inCat -> (skinIdx + inCat*3 + catIdx*2) % 10 is bijective!
          const useCaseIdx = (skinIdx + inCat * 3 + catIdx * 2) % totalUseCases;

          const skin = DESIGN_SKINS[skinIdx];
          const useCase = USE_CASES[useCaseIdx];
          const scenario = useCase.scenarios[(catIdx + wave) % useCase.scenarios.length];

          seq += 1;
          const code = String(seq).padStart(4, '0');
          const id = `dd-${code}`;
          const name = `${skin.shortLabel} ${archetype.name} · ${scenario.roleTitle}`;
          const triggerLabel = COMPACT_ARCHETYPES.has(archetype.cls)
            ? scenario.compactTrigger
            : scenario.triggerLabel;

          const tags = Array.from(
            new Set([
              archetype.category,
              skin.id,
              useCase.id,
              archetype.cls,
              skin.cls,
              scenario.roleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
              archetype.interactive ? `interactive-${archetype.interactive}` : 'animated-dropdown'
            ])
          );

          const stageTheme =
            skin.stageTheme !== 'default'
              ? skin.stageTheme
              : archetype.stageTheme || 'default';

          catalog.push({
            id,
            num: seq,
            code,
            name,
            archetype: archetype.cls,
            archetypeCode: archetype.code,
            archetypeName: archetype.name,
            cls: archetype.cls,
            skin: skin.id,
            skinCls: skin.cls,
            skinName: skin.name,
            category: archetype.category,
            useCase: useCase.id,
            useCaseName: useCase.name,
            roleTitle: scenario.roleTitle,
            triggerLabel,
            motion: archetype.motion,
            desc: `${archetype.desc} Styled with ${skin.name} for ${useCase.name} (${scenario.roleTitle}).`,
            stageTheme,
            interactive: archetype.interactive || null,
            items: buildAdaptedItems(archetype, scenario, useCase, skinIdx),
            tags
          });
        }
      }
    }

    return catalog;
  }

  const DROPDOWN_CATALOG = buildCatalog();

  global.DROPDOWN_ARCHETYPES = BASE_ARCHETYPES;
  global.DESIGN_SKINS = DESIGN_SKINS;
  global.USE_CASES = USE_CASES;
  global.DROPDOWN_CATALOG = DROPDOWN_CATALOG;
  global.ADD_CATALOG_VERSION = '2.0.0';
  global.ADD_PAGES_BASE = 'https://eabhisoft.github.io/ADD';
})(typeof window !== 'undefined' ? window : globalThis);
