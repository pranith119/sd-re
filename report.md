# TravelNest — Project Report

**Module Code**: COMP40053  
**Assignment Weighting**: 60%  
**Project Name**: TravelNest Web Platform  
**Student**: Pranith  

---

## 1. Introduction

### 1.1 Project Background

TravelNest is a modern, fully client-side web application designed to help users explore worldwide travel destinations, plan trip budgets, generate randomized trip recommendations, experience ambient travel soundscapes, and track their personal travel log. The platform operates as a **Progressive Web App (PWA)**, meaning it can be installed on a device and used entirely offline without any server or backend dependency.

The project was conceived to demonstrate mastery of core front-end web standards — HTML5, CSS3, and Vanilla JavaScript — while delivering a premium, production-quality user experience that rivals commercially built travel portals.

### 1.2 Project Objectives

- Build a multi-page web platform with a consistent and accessible design system.
- Implement real browser APIs: **Web Audio API** (for ambient sound synthesis), **LocalStorage** (for persistent data), and the **Service Worker / Cache API** (for offline PWA functionality).
- Deliver a fully responsive layout that works on desktop, tablet, and mobile screens.
- Demonstrate best-practice code separation: HTML structure, CSS styling, and JavaScript logic kept in separate files.

### 1.3 Technology Stack

| Layer | Technology Used |
| :--- | :--- |
| **Structure** | Semantic HTML5 (`<header>`, `<main>`, `<nav>`, `<section>`, `<footer>`) |
| **Styling** | Pure CSS3 — Flexbox + CSS Grid layout |
| **Scripting** | Vanilla ES6 JavaScript modules |
| **Offline / PWA** | Service Worker (`sw.js`) + Web App Manifest (`manifest.json`) |
| **Audio** | Web Audio API — Oscillators & filters for programmatic sound synthesis |
| **Persistence** | Browser `localStorage` for saved trips, wishlists, and tracker |
| **Fonts** | Google Fonts — *Outfit* (headings) + *Plus Jakarta Sans* (body) |

### 1.4 Pages Developed

The application consists of **6 fully functional pages**:

| Page | File | Purpose |
| :--- | :--- | :--- |
| Home | `index.html` | Landing hero, quote carousel, destination of the day |
| Explorer | `explorer.html` | Search & filter destinations with detail modal |
| Budget Planner | `budget.html` | Trip cost calculator with saved itinerary history |
| Trip Generator | `generator.html` | Randomized slot-machine destination picker |
| Travel Mood | `mood.html` | Web Audio ambient soundboard + visited tracker |
| Support & FAQ | `support.html` | Validated feedback form + accordion FAQ |

---

## 2. Wireframes

The following wireframes show the low-fidelity layout blueprints for each of the 6 pages. These were designed before implementation to plan the spatial arrangement of all UI components.

### 2.1 Home Page — `index.html`

The landing page features a two-column hero split: a rotating inspirational travel quote carousel on the left and a vibrant destination illustration on the right. Below the hero, a "Destination of the Day" card dynamically updates based on the current date. A subscriber newsletter footer sits at the very bottom.

![Home Page Wireframe](assets/wireframes/homepage_wireframe.png)

---

### 2.2 Destination Explorer — `explorer.html`

A full search-and-filter interface with a sticky control bar at the top containing a text search field and dropdown filters for Continent, Vibe, and Budget tier. Results render as a responsive destination card grid. Clicking any card opens an animated detail modal with cost breakdown.

![Explorer Page Wireframe](assets/wireframes/explorer_wireframe.png)

---

### 2.3 Trip Budget Planner — `budget.html`

A two-column split layout: the left column houses the calculator inputs (destination selector, trip duration, daily allowance), while the right column dynamically displays the calculated total, a colour-coded adequacy progress bar, and a breakdown table. Saved trips accumulate in a history section below.

![Budget Planner Wireframe](assets/wireframes/budget_wireframe.png)

---

### 2.4 Random Trip Generator — `generator.html`

Features preference selectors (vibe, continent, budget) on the left, a vertical slot-machine reel animation in the centre that shuffles through destinations when triggered, and a persisted wishlist sidebar on the right.

![Trip Generator Wireframe](assets/wireframes/generator_wireframe.png)

---

### 2.5 Travel Mood Soundboard — `mood.html`

Displays a grid of ambient sound toggle rows (synthesised ocean waves, forest wind gusts, city hums) with volume sliders. Alongside sits a travel tracker checklist where users can mark destinations as visited, automatically updating their explorer stats.

![Travel Mood Wireframe](assets/wireframes/mood_wireframe.png)

---

### 2.6 Feedback & Support — `support.html`

A two-column layout: the left column contains the validated contact form (Name, Email, Message with inline error states), and the right column contains collapsible accordion FAQ blocks covering common questions about the platform.

![Support Page Wireframe](assets/wireframes/support_wireframe.png)

---

## 3. UI/UX Design

### 3.1 Design Philosophy

TravelNest's UI is built around a **premium midnight dark mode** aesthetic, deliberately avoiding generic browser colours (plain red, blue, green). The design language draws from modern travel apps and luxury booking portals — rich dark backgrounds with warm coral and tropical teal accents that evoke the feeling of adventure.

### 3.2 Colour Palette

All colour tokens are defined as CSS custom properties in `:root` for consistent theming across all 6 pages:

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--bg-primary` | `#0a1118` | Midnight navy — base background |
| `--bg-secondary` | `#101924` | Slate navy — card and header fills |
| `--color-primary` | `#f8fafc` | High-contrast white — headings & labels |
| `--color-secondary` | `#f4a261` | Warm sunset coral/gold — primary accent |
| `--color-accent` | `#2a9d8f` | Tropical seafoam teal — secondary accent |
| `--color-card-border` | `#1a2635` | Subtle dark border outlines |
| `--color-muted` | `#94a3b8` | Secondary text and placeholders |

### 3.3 Typography

Two Google Fonts were selected to establish a clear typographic hierarchy:

- **Outfit** — Bold, geometric sans-serif used for all headings (`h1`–`h4`), page titles, and card names. Gives TravelNest a modern, energetic identity.
- **Plus Jakarta Sans** — Highly legible humanist sans-serif used for body paragraphs, form labels, table data, and footer text.

### 3.4 Component Design

**Navigation Bar**  
A fixed header with a frosted glass effect (`backdrop-filter: blur`). On desktop, links sit inline. On mobile (below 768px), links collapse and a smooth sliding drawer menu is revealed via the animated hamburger toggle.

**Destination Cards**  
Each card uses a subtle border glow on hover (`box-shadow` with teal accent), a scale transform animation (`transform: translateY(-4px)`), and a soft gradient overlay on the card image. Clicking triggers a smooth modal open with a backdrop blur.

**Budget Progress Bar**  
A colour-coded adequacy bar transitions from green (≥75%) → amber (≥50%) → red (<50%) using JavaScript-applied CSS classes. The total counter animates from 0 to the final value using a `requestAnimationFrame` loop.

**Toast Notifications**  
A shared `showToast()` utility (in `js/shared.js`) creates animated notification banners that slide in from the bottom-right using a `slideIn` CSS keyframe, hold for 3 seconds, then fade out with `slideOut`.

**Audio Equalizer Bars**  
On the Mood page, when ambient audio is active, five vertical bars bounce with staggered `animation-delay` values, providing real-time visual feedback that the synthesizer is running.

### 3.5 Responsive Layout

| Viewport | Layout Behaviour |
| :--- | :--- |
| **Desktop (≥1024px)** | Multi-column CSS Grid (2–3 columns); full sidebar panels visible |
| **Tablet (768–1023px)** | 2-column grids collapse to 1-column; hero stacks vertically |
| **Mobile (<768px)** | All columns stack; nav drawer replaces inline links; card grids go to 1 column |

---

## 4. Activity & Use Case Diagrams

### 4.1 Site Map & Caching Architecture

The sitemap below documents the complete page routing structure of TravelNest, the pre-cached shell files managed by the Service Worker, and how data flows between JavaScript controllers and separate `localStorage` keys.

![Site Map & Caching Diagram](assets/wireframes/sitemap_diagram.png)

---

### 4.2 Use Case Diagram

The Use Case Diagram models all interactions between the **Traveller** actor (the user) and the TravelNest system boundary. It captures every functional feature as a named use case, including the `<<extend>>` relationship for the offline access capability enabled by the PWA Service Worker.

![Use Case Diagram](assets/wireframes/usecase_diagram.png)

---

### 4.3 Activity Diagram — Budget Planner Flow

The Activity Diagram traces the step-by-step execution of the **Budget Planner** feature — the most algorithmically complex page. It covers: user input → input validation decision → cost calculation → adequacy colour-coding logic → LocalStorage save → display update. Each decision node shows both success and failure branches.

![Budget Planner Activity Diagram](assets/wireframes/activity_diagram.png)

---

## 5. Test Cases

The following matrix documents the functional test cases executed across all 6 pages and shared platform features. Every test was manually verified in a Chromium-based browser.

| Test ID | Page / Area | Component Tested | Input / Action | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Global Navigation | Responsive Header | Resize window to under `768px` | Links collapse; hamburger button appears | ✅ PASS |
| **TC-02** | Global Navigation | Hamburger Menu | Click hamburger button | Nav drawer slides in; scroll lock activates | ✅ PASS |
| **TC-03** | Home Page | Hero Quote Slider | Wait 5+ seconds on homepage | Quote fades and crossfades to next travel quote | ✅ PASS |
| **TC-04** | Home Page | Destination of the Day | Load page on different calendar dates | Displayed destination changes dynamically by date | ✅ PASS |
| **TC-05** | Explorer | Search Bar | Type `"Tok"` in search field | Only Tokyo card renders; all others are hidden | ✅ PASS |
| **TC-06** | Explorer | Continent Filter | Select `"Europe"` from dropdown | Only Rome, Swiss Alps, Reykjavik cards remain | ✅ PASS |
| **TC-07** | Explorer | Detail Modal | Click `"Bali"` destination card | Modal opens with description, highlights, and cost table | ✅ PASS |
| **TC-08** | Explorer | Deep Link URL | Navigate to `explorer.html?id=10` | Page loads and auto-opens Hanoi's detail modal | ✅ PASS |
| **TC-09** | Budget Planner | Cost Calculation | Tokyo, 10 days, allowance $100 | Total shows $1,000; rating shows "Moderate" | ✅ PASS |
| **TC-10** | Budget Planner | Adequacy Bar Colour | Enter $20/day for Switzerland | Bar drops below 50%; bar colour turns red | ✅ PASS |
| **TC-11** | Budget Planner | Save Itinerary | Click "Save Trip Plan" | Success toast appears; card added to history section | ✅ PASS |
| **TC-12** | Budget Planner | Delete Itinerary | Click trash 🗑 icon on saved card | Card removed from UI and cleared from `localStorage` | ✅ PASS |
| **TC-13** | Trip Generator | Slot Shuffler | Select Vibe: Nature → click "Surprise Me" | Reel scrolls rapidly then lands on a matching destination | ✅ PASS |
| **TC-14** | Trip Generator | Add to Wishlist | Click "Add to Wishlist" on a result | Item appears in wishlist sidebar; persists after page refresh | ✅ PASS |
| **TC-15** | Travel Mood | Web Audio Synth | Click 🏖 Beach Wave play button | `AudioContext` starts; pink noise plays; equalizer bars animate | ✅ PASS |
| **TC-16** | Travel Mood | Track Visited | Click "Visited" next to Cairo | Visited count increments; explorer progress dashboard updates | ✅ PASS |
| **TC-17** | Support & FAQ | Form Validation | Submit form with all fields blank | Form blocked; borders turn red; error messages display | ✅ PASS |
| **TC-18** | Support & FAQ | FAQ Accordion | Click "What is TravelNest?" header | Panel expands smoothly using `scrollHeight` animation | ✅ PASS |
| **TC-19** | PWA Offline | Service Worker Cache | Set DevTools Network → Offline | All 6 pages load without internet connection | ✅ PASS |

---

*End of Report*
