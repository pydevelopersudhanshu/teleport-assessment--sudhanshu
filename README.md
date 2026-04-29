# Teleport Flights — Flight Schedule Management

A production-grade internal ops tool for viewing, filtering, searching, and managing flight schedules. Built with Next.js (Pages Router), Material UI v9, and react-window for virtualized rendering of 200 flight records.

## Tech Stack

- **Framework**: Next.js 16 (Pages Router)
- **UI**: Material UI v9 + Emotion
- **Date handling**: dayjs + MUI X Date Pickers
- **Virtualization**: react-window + react-virtualized-auto-sizer
- **Language**: TypeScript

## Features

- ✅ Virtual scrolling — smooth rendering of all 200 records with react-window
- ✅ Inline editing — STD, STA, Start Date, End Date editable per row
- ✅ Async save simulation — 700ms delay, 20% failure rate, loading spinner, error indicator
- ✅ Status toggle — Active/Inactive switch with immediate local state update
- ✅ Delete single or bulk delete with multi-select checkboxes
- ✅ Filters (AND logic): date range, days of operation, status, AOC, body type
- ✅ Full-text search across flight number, origin, destination
- ✅ Clear All filters button with active filter count badge
- ✅ Dark aviation-themed UI with DM Mono + Syne typography

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project Structure

```
/
├── components/
│   ├── Filters.tsx      # Filter bar (search, date range, dropdowns, day toggles)
│   ├── FlightRow.tsx    # Individual row with inline edit, status toggle, delete
│   └── FlightTable.tsx  # Virtualized table with header, bulk actions
├── constants/
│   └── flights.json     # 200 flight records
├── hooks/
│   └── useFlights.ts    # Core state: filtering, CRUD, selection
├── pages/
│   ├── _app.tsx         # MUI ThemeProvider + LocalizationProvider
│   ├── _document.tsx    # HTML document shell
│   └── index.tsx        # Main page with header stats
├── styles/
│   └── globals.css      # Reset + custom scrollbar
└── types/
    └── flight.ts        # Flight TypeScript interface
```

## Data

All operations are client-side. The `flights.json` is imported once at build time and loaded into React state. No backend required.
