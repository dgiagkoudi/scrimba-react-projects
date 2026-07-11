# Travel Journal (Scrimba React Course Project)

An interactive, responsive React web application built as an advanced solo project milestone during the Scrimba Learn React Course. Moving beyond the foundational static concepts of the course's initial layout module, this project refactors local array data into a live, state-driven dashboard featuring user-generated content injection, client-side filtering, and type-safe component properties.

## Features

- Scrimba Component Architecture: Clean, modular hierarchy breaking down UI elements into isolated functional components (`Header`, `Entry`, `NewEntryForm`, `Footer`) utilizing declarative rendering.
- Advanced State Management: State-driven array infrastructure managing real-time dataset mutations (adding new logs) and boolean state toggling (`isFavorite`) across individual child components.
- Dynamic Client-Side Filtering: Live, case-insensitive evaluation layer that filters the travel entries collection in real-time as the user types within the country search utility.
- User-Generated Content Pipeline: Interactive form component utilizing controlled inputs to securely capture, validate, and append custom travel logs (complete with fallback Unsplash asset placeholders) onto the main feed.
- TypeScript-like Property Validation: Integration of robust type-checking schemas via the `prop-types` library to enforce strict structure validation and prevent runtime UI rendering crashes.
- Modern Responsive UI System: Premium Fluid Layout utilizing CSS3 custom variables (`:root`), absolute container restrictions, automatic dark/light system mode adaption (`prefers-color-scheme`), and full multi-column-to-vertical flexbox transformations optimized for mobile viewport limits.

## Tech Stack

Core
- React
- JavaScript
- CSS

Dependencies
- prop-types

## Local Setup

1. Clone repository and navigate to the project you want to test (e.g., `cd project-1-travel-journal`)

2. Install development package manifests

```bash
npm install
```

3. Initialize local development environment

```bash
npm run dev
```

## Course Context

This project forms part of my professional development portfolio built during the Scrimba Learn React Curriculum. It showcases practical mastery over key React design patterns including unidirectional data flow, list rendering optimizations with unique keys, advanced prop destructuring, form state synchronization, and strict client-side data validation.

## License

This project is licensed under the MIT License.