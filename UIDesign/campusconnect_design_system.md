---
name: "CampusConnect Design System"
description: "A clean, modern light-mode design system for CampusConnect, a campus event discovery and registration platform built on an 8px grid."
---

## Overview

CampusConnect is a modern, approachable university event discovery and registration platform. Designed for students browsing workshops, hackathons, and club meetups between classes, the interface pairs a crisp Light Slate canvas (`#F8FAFC`) and high-contrast Dark Navy typography (`#111827`) with energetic Violet (`#6D5EF8`) actions and clear Emerald (`#10B981`) and Coral (`#F97360`) status signals.

The visual style is **Corporate / Modern** with **Minimalist** restraint: generous whitespace, structured 8px grid rhythm, subtle 1px surface borders, and zero decorative clutter so event dates, locations, seat availability, and registration actions scan at a glance.

## Colors

The palette preserves CampusConnect's exact brand and semantic hexes, paired with accessible container tints and `on-` foreground roles that maintain WCAG AA contrast across light surfaces.

- **Primary (`#6D5EF8`):** Violet brand color reserved for primary actions, active navigation/filter states, and key interactive highlights.
- **Background & Surface (`#F8FAFC` / `#FFFFFF`):** Light Slate page background (`#F8FAFC`) paired with pure white elevated cards (`#FFFFFF`) and subtle slate borders (`#E2E8F0`).
- **Text Hierarchy (`#111827` / `#475569`):** Dark Navy (`#111827`) for headings, event titles, and primary labels; Slate (`#475569`) for metadata, descriptions, and secondary labels.
- **Success (`#10B981`):** Emerald Green used strictly for registration confirmation states, checkmarks, and "Registered" badges.
- **Danger / Warning (`#F97360`):** Coral used strictly for capacity alerts ("Registration is full") and urgent seat warnings.

```yaml
colors:
  primary: "#6D5EF8"
  on-primary: "#FFFFFF"
  primary-container: "#F3EEFF"
  on-primary-container: "#3C22C7"
  surface: "#F8FAFC"
  on-surface: "#111827"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F1F5F9"
  surface-container: "#E2E8F0"
  on-surface-variant: "#475569"
  outline: "#CBD5E1"
  outline-variant: "#E2E8F0"
  success: "#10B981"
  on-success: "#054232"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  danger: "#F97360"
  on-danger: "#111827"
  danger-container: "#FFF1F0"
  on-danger-container: "#991B1B"
  disabled-surface: "#E2E8F0"
  on-disabled: "#475569"
```

## Typography

CampusConnect pairs **Archivo** for crisp, geometric-grotesque headlines with **Reddit Sans** for highly legible UI labels, metadata, and event descriptions, and **Source Code Pro** for tabular dates, times, and seat counts.

```yaml
typography:
  display-md:
    fontFamily: "Archivo"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Archivo"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Archivo"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Archivo"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Reddit Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Reddit Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Reddit Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Reddit Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Reddit Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a **Fixed-Max-Width Grid** (`max-w-7xl`, 1280px container) on desktop with a 3-column event grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) that collapses cleanly to 2 columns on tablet and 1 column on mobile. Every margin, padding, and gap strictly adheres to the **8px grid** (`8px`, `16px`, `24px`, `32px`).

```yaml
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  2xl: 64px
```

## Elevation & Depth

Hierarchy relies on clean **tonal surface separation** and **low-contrast 1px outlines** (`#E2E8F0`) rather than heavy drop shadows. Primary cards sit on pure white (`#FFFFFF`) against the `#F8FAFC` Light Slate canvas with a subtle 1px border and a whisper-light ambient shadow on hover.

## Shapes

Corner radii follow a disciplined two-tier system: **12px (`md`)** for cards, banners, and containers, **8px (`DEFAULT`)** for buttons, search inputs, and interactive controls, and **9999px (`full`)** for filter chips, status pills, and user avatar badges.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and immediate. Hover and focus transitions on buttons, filter chips, and cards animate color, border, and subtle `translateY(-2px)` lift without shifting layout.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Helpful, concise, and student-friendly—clear dates, times, rooms, and remaining seat counts without marketing fluff.
- **Capitalisation:** Title Case for event names and primary navigation/button labels ("Explore Events", "My Registrations", "Register Now", "View Details"); Sentence case for descriptions and status messages.
- **Numbers & Dates:** Tabular numerals (`tabular-nums`) for seat counts, dates, and times.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Breadcrumb** → `@components/breadcrumb.html` — `breadcrumb-standard`, `breadcrumb-with-icon`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
