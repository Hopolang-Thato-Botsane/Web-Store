# Film & Photo Equipment Storefront

A **Next.js** and **TypeScript** storefront UI backed by a **C# (.NET)** web scraper that collects film and photography gear data into structured local/TypeScript data rather than a live database.

## How It Works

Instead of querying a database or storing user accounts, the project separates data collection from the interface:

1. **C# Scraper (.NET):** Fetches and parses product details from a film and photography equipment store and outputs structured data.
2. **Typed Data Layer (TypeScript):** Stores the scraped catalog in typed data structures/files consumed by the frontend.
3. **Next.js Storefront & UI/UX:** Renders product listings, filtering, and UI states with a focus on layout clarity and responsive design.

## Key Features

- **C# Data Ingestion:** Automates gathering and formatting gear catalog data instead of manual entry.
- **Next.js + TypeScript UI:** Strongly typed product data paired with responsive layouts and component variants.
- **No Database Overhead:** Runs cleanly without setting up or maintaining a database server or auth flow.

## Tech Stack

- **Frontend:** Next.js, React, TypeScript, CSS
- **Data Scraper:** C#, .NET
- **UI/UX:** Figma (component variants, layout structure)

## Project Flow

```text
[Equipment Store] ──► [C# Scraper] ──► [Typed Data / .ts] ──► [Next.js UI]
