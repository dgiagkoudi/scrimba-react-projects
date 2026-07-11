# Tenzies Game (Scrimba React Course Project)

An interactive, responsive React web application built as an advanced solo project milestone during the Scrimba Learn React Course. Moving beyond the foundational requirements of the course's baseline Tenzies module, this project refactors the core dice tracking logic into a highly optimized, accessible, and feature-rich digital board game. It features custom programmatic UI rendering, state synchronization with client-side storage, keyboard accessibility pipelines, and fine-tuned component lifecycle optimization.

## Features

- Scrimba Component Architecture: Clean, modular structure breaking down UI elements into isolated functional components (`App`, `Die`, `Footer`) utilizing declarative rendering and strict prop contracts.
- Advanced State Management & Synchronization: Robust state infrastructure tracking dice arrays (`value`, `isHeld`, `id`), game status flags, roll counters, and persistent session scoring.
- Persistent High-Score Ledger: Real-time synchronization with the browser's Web Storage API (`localStorage`) to evaluate, update, and retain the player's personal best record across separate runtime sessions.
- Programmatic CSS Grid Die-Face Renderer: Replaced static text numbers with an intelligent, dynamic CSS Grid mapping layer. The `Die` component maps numerical values (1–6) to specific explicit grid areas, visually rendering authentic dice dot formations entirely via vanilla CSS.
- Component Render Optimization (`React.memo` & `useCallback`): Highly performant rendering architecture utilizing `React.memo` for the `Die` components, combined with memoized event handlers via `useCallback`. This guarantees that toggling a single die triggers a re-render *only* for that isolated node, preventing redundant DOM reconciliation across the rest of the board.
- Fluid Dynamic Visuals & Micro-Animations: Implemented a unified layout featuring context-aware full-viewport reward animations using `react-confetti` upon game resolution, coupled with synchronized CSS `@keyframes` spin and scale animations that mimic realistic tactile dice rolling.
- A11y Keyboard Navigation & Screen Reader Semantics: Enhanced accessibility compliance utilizing `aria-live="polite"` regions for dynamic state win announcements, native `focus()` management redirecting user focus to action items, and a global keyboard listener binding the `Spacebar` to the primary roll mutation.

## Tech Stack

Core
- React
- JavaScript
- CSS

Dependencies
- nanoid
- react-confetti

## Local Setup

1. Clone repository and navigate to the project you want to test (e.g., `cd project-4-tenzies`)

2. Install development package manifests

```bash
npm install
```

3. Initialize local development environment

```bash
npm run dev
```

## Course Context

This project forms part of my professional development portfolio built during the Scrimba Learn React Curriculum. It showcases practical mastery over key React design patterns including hooks (`useState`, `useEffect`, `useRef`, `useCallback`), custom asset synchronization via the Web Storage API, advanced UI rendering optimizations, and accessibility (a11y) considerations within modern single-page applications (SPAs).

## License

This project is licensed under the MIT License.