# Event Badge Generator (Scrimba React Course Project)

An interactive, responsive React web application built as an advanced solo project milestone during the Scrimba Learn React Course. Moving beyond the foundational concepts of the course's Meme Generator module, this project refactors the local text overlay logic into a professional multi-input corporate utility that handles dynamic state mutation, third-party API asset integration, and client-side document exports.

## Features

- Scrimba Component Architecture: Clean, modular structure breaking down UI elements into isolated functional components (Header, Main, Footer) utilizing declarative rendering.
- SAdvanced State Management: Single-object state infrastructure tracking multi-field string mutations synchronously (fullName, jobTitle, company, qrData) via a unified handleChange event handler.
- Dynamic API Ingestion: Local randomizer logic utilizing a curated array of approved asset IDs to seamlessly stream geometric and abstract backgrounds from the Picsum Photos API.
- Embedded QR Code Microservice: Live serialization of networking links (e.g., LinkedIn profiles) transformed into scannable QR Code assets on-the-fly using the QR Server API.
- Modern Fluid UI: Glassmorphism overlay card layout utilizing vanilla CSS3 custom variables (:root), Flexbox structures, and clamp() typography to prevent text truncation across diverse viewport boundaries.
- Optimized Client Export & Print Pipeline: Single-click canvas compilation using html-to-image for high-resolution PNG downloads, coupled with a pristine CSS print media query layer (@media print) that isolates the badge asset for paper trimmer operations.

## Tech Stack

Core
- React
- JavaScript
- CSS

Dependencies & API endpoints
- html-to-image
- Picsum Photos API
- QR Server API

## Local Setup

1. Clone repository and navigate to the project you want to test (e.g., `cd project-3-badge-generator`)

2. Install development package manifests

```bash
npm install
```

3. Initialize local development environment

```bash
npm run dev
```

## Course Context

This project forms part of my professional development portfolio built during the Scrimba Learn React Curriculum. It showcases practical mastery over key React design patterns including controlled form components, single-source-of-truth state mutations, DOM referencing using `useRef`, and integration of external microservice endpoints.

## License

This project is licensed under the MIT License.