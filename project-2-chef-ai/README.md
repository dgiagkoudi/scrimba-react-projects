# Chef AI (Scrimba React Course Project)

An interactive, responsive React web application built as an advanced milestone during the Scrimba Learn React Course. Moving beyond the foundational UI rendering concepts of the course, this project implements a dynamic, AI-powered recipe generator that manages local arrays, interfaces with serverless Large Language Models (LLMs), and renders asynchronous text streams on the client side.

## Features

- Scrimba Component Architecture: Clean, modular structure dividing UI responsibilities into isolated, declarative functional components (`Header`, `Main`, `IngredientsList`, and `AiRecipe`).
- Dynamic State Management: Multi-state infrastructure managing local ingredient arrays updated via React 19 `<form action={...}>` inputs, coupled with loading states for asynchronous API resolving.
- Serverless LLM Integration: Live inference processing using the official `@huggingface/inference` SDK, routing user ingredients through optimized Hugging Face models (`Qwen/Qwen2.5-72B-Instruct`) using type-safe system prompt formatting.
- Markdown Rendering Engine: Direct translation of structured LLM raw responses into rich HTML layouts (including dynamic headers and bullet points) on the fly using `react-markdown`.
- Fluid & Accessible Layout: Semantically structured HTML elements leveraging `aria-live="polite"` attributes to provide screen-reader accessibility for real-time DOM additions and AI text content injections.

## Tech Stack

Core
- React
- JavaScript
- CSS

Dependencies & APIs
- `@huggingface/inference`
- `react-markdown`
- Hugging Face Serverless Inference API (Qwen Large Language Models)

## Local Setup

1. Clone repository and navigate to the project you want to test (e.g., `cd project-2-chef-ai`)

2. Install development package manifests
```bash
npm install
```

3. Configure environment variables:
Create a .env file in the root directory and add your Hugging Face Access Token with the required Vite prefix

```env
VITE_HF_ACCESS_TOKEN=hf_token
```

4. Initialize the local development environment
```bash
npm run dev
```

## Course Context

This project forms part of my professional development portfolio built during the Scrimba Learn React Curriculum. It showcases practical mastery over key modern React patterns, including React 19 form actions, managing array mutation states without direct side-effects, handling external environmental variables securely via Vite, and consuming third-party asynchronous text-generation services.

## License

This project is licensed under the MIT License.