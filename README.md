# FileSure – Company Search

A clean, responsive company search web application built with **React**, **Vite**, **Tailwind CSS**, and **Fuse.js** using the provided dataset of **600 fictional Indian companies**.

## Features

- **Smart Company Search**
  - Search by registered company name, previous/former company name, or CIN / registration number.
  - Fuzzy matching via **Fuse.js** handles spelling mistakes, swapped letters, and partial names.
  - Legal suffix normalization matches variations like `Pvt Ltd` ↔ `Private Limited` and `Ltd` ↔ `Limited`.
  - Exact and prefix CIN lookups are prioritized above fuzzy text matches (case-insensitive).
- **Combined Filtering**
  - Filter by **State** and **Company Status** (options derived directly from the CSV dataset).
  - Combine search queries with either or both filters, or browse directly by filter.
- **Clear, Distinguishable Results**
  - Displays registered name, CIN / registration number (with copy button), State, incorporation date, paid-up capital, and Status badge.
  - Clearly highlights when a match came from a company's **previous name**.
  - Flags records sharing identical names (including duplicates within the same state) so similar entities are easy to distinguish.
- **Thoughtful UX & Edge-Case Handling**
  - Guided empty state with clickable real examples from the dataset.
  - Clear no-results state with one-click filter relaxation hints and **"Did you mean...?"** suggestions drawn from actual CSV records.
  - Handles empty/whitespace inputs, very long inputs, special regex characters, and CSV loading errors cleanly.
  - Clear button + `Escape` key shortcut; fully responsive table on desktop and cards on mobile/tablet.

## Project Structure

```text
filesure-company-search/
├── public/
│   └── data/
│       └── companies.csv             # Provided 600-company dataset
├── scripts/
│   └── test-search.mjs               # Node test suite for CSV loader & search engine
├── src/
│   ├── components/                   # Reusable UI components
│   ├── hooks/
│   │   └── useCompanySearch.js       # Connects search services to React state
│   ├── services/
│   │   ├── csvLoader.js              # CSV fetching, PapaParse parsing & normalization
│   │   └── companySearch.js          # Pure JS search, ranking, filtering & suggestions
│   ├── utils/
│   │   ├── formatters.js             # Date, INR compact & status badge helpers
│   │   └── highlightText.jsx         # Safe React-based match highlighting
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── index.html
```

## Getting Started

```bash
npm install
npm run dev
```

### Run Search & Data Tests

```bash
npm run test:search
```

### Production Build

```bash
npm run build
```

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **Fuse.js** (fuzzy search)
- **PapaParse** (reliable CSV parsing)
- **Lucide React** (icons)
