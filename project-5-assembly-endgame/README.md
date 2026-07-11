# Assembly: Endgame (Scrimba React Course Project)

An interactive, highly responsive React-based word puzzle application built as an advanced solo project milestone during the Scrimba Learn React Course. Moving beyond the foundational mechanics of standard hangman variations, this project implements a specialized thematic architecture where players must decode hidden terms within 8 attempts to prevent the technological stack from regressing entirely into low-level Assembly coding.

## Features

- Advanced Component & Fragment Architecture: A strict, semantic React tree structure separating global layouts (`Header`, `Footer`) from the core stateful game grid (`main`) using React Fragments (`<>`) to guarantee full-width backgrounds.
- Dynamic Stateful Mechanics: Comprehensive multi-state orchestration via functional hooks managing concurrent track lines for active targets (`currentWord`), user input logs (`guessedLetters`), and persistent scoring memory (`winStreak`).
- Conditional Status Matrix: Sophisticated logic mapping user success and failure states across 8 maximum attempts, triggering dynamic UI updates, distinct status screens (Won, Lost, Farewell warnings), and custom semantic screen-reader accessibility layers (`aria-live="polite"`).
- Interactive Matrix Mapping: Declarative listing pipelines utilizing key-driven `.map()` loops to render contextual programming language chip elements featuring absolute pseudo-element overrides for failed instances.
- Custom CSS Dark-Theme Architecture: Modern custom variable layout (`:root`) featuring color-scheme adaptability, full-viewport Flexbox scaling (`min-height: 100vh`), explicit key font overrides (`font-synthesis: none`), and standard screen-reader utilities (`.sr-only`) for optimal accessibility audits.
- Fluid & Accessible Interface: High-contrast, responsive layout featuring strict font clamping, automated CSS button attribute handling (`:disabled`), and structural layout alignment utilizing the `flex: 1` sticky footer pattern.

## Tech Stack

Core
- React
- JavaScript
- CSS

Dependencies
- react-confetti
- Lucide React

## Local Setup

1. Clone repository and navigate to the project you want to test (e.g., `cd project-5-assembly-endgame`)

2. Install development package manifests

```bash
npm install
```

3. Initialize local development environment

```bash
npm run dev
```

## Course Context

This project forms part of my professional development portfolio built during the Scrimba Learn React Curriculum. It showcases practical mastery over advanced React design patterns, including composite array state mutations, strict condition rendering matrices, programmatic input handling, and standard accessibility rules for complex web interfaces.

## License

This project is licensed under the MIT License.