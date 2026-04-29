# Outreach Project

## Overview & Direction
**Outreach** is an automated lead generation and engagement platform designed to streamline the top-of-funnel sales process. It eliminates manual business research by using AI to analyze websites and generate personalized outreach assets.

### System Orchestration
- **Laravel (Primary):** The "Brain" and UI. Manages the database (Leads, Templates), handles categorization, and orchestrates workflows.
- **FastAPI (Microservice):** The "Muscle". Handles heavy-duty tasks: web scraping (Playwright), Google Maps sourcing, and AI asset generation (Gemini). It is stateless and horizontally scalable.

## UI to Code Mapping
- **Sourcing Tab:** `resources/js/pages/leads/index.tsx` (Google Maps search & bulk processing).
- **Websites Tab:** `resources/js/pages/leads/add-websites.tsx` (Manual URL import & generation).
- **Lists Tab:** `resources/js/pages/leads/lists.tsx` (Category management & auto-filling contact forms).
- **AI Prompts Tab:** `resources/js/pages/templates/index.tsx` (Managing LLM instructions and templates).

## Core Architectural Patterns

### 1. Lead Normalization
All URLs are normalized via `LeadController::normalizeUrl()` before being stored or matched. This removes trailing slashes and ensures `https` consistency to prevent duplicate leads.

### 2. Asset Generation Flow
1. Laravel calls FastAPI `/api/generate-asset`.
2. FastAPI uses Playwright to scrape the landing page and extract CSS brand colors.
3. If "Include Context" is enabled, the landing page text and extracted colors are sent to Gemini (`gemini-3.1-pro-preview`).
4. Gemini generates personalized Email/LinkedIn text, infers the correct **Company Name**, and selects the best matching **Brand Color** for the chatbot preview.
5. Laravel updates the Lead model with the new assets, inferred name, and brand color.

### 3. Screenshot Cache-Busting
Screenshots are served from `/storage/screenshots/[filename]`. To prevent browser caching issues after re-generation, the UI appends a version query: `?v=[updated_at_timestamp]`. This is applied to both thumbnails and the full-image links.

### 4. Template Types
- **Regular Template:** Uses placeholders like `[Company Name]`.
- **AI Prompt:** Raw instructions for the LLM. High-level commands like "Write a punchy intro about their practice area."

## Technology Stack
- **Backend:** Laravel 13.x (PHP 8.4)
- **Frontend:** React 19 + Inertia.js v2 + Tailwind CSS v4
- **Microservice:** FastAPI (Python 3.12)
- **Automation:** Playwright (Scraping/Screenshots)
- **AI:** Google Generative AI (Gemini)

## Development Standards
- Follow PSR-12 for PHP and PEP 8 for Python.
- Use Wayfinder for frontend routing (`@/actions/...`).
- **Validation:** Always verify changes with tests (`php artisan test --compact`).
- **Styles:** Run `vendor/bin/pint --format agent` after PHP changes.

===

<laravel-boost-guidelines>
[... same as before ...]
</laravel-boost-guidelines>
