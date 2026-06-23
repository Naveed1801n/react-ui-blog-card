# Dev Notes — React Blog UI

A small React blog layout that reads posts from a JSON file and supports live search, category filtering, and sorting.

## Features
- Post cards rendered from `src/data/posts.json` (title, excerpt, image, tags, author, date, read time)
- Search box — filters by title, author, or tag as you type
- Category pills — filter posts by category (All / Networking / Algorithms / ...)
- Sort dropdown — newest first, oldest first, or shortest read
- Empty state with a one-click "reset filters" action
- Responsive grid (auto-fits down to a single column on mobile)

## Project structure
```
blog-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── index.jsx          # React entry point
    ├── App.jsx            # main app: search/filter/sort logic
    ├── App.css             # styles
    ├── data/
    │   └── posts.json     # post data source
    └── components/
        ├── PostCard.jsx
        └── SearchFilter.jsx
```

## Run it locally
```bash
cd blog-app
npm install
npm run start     # dev server, usually http://localhost:5173
npm run build     # production build into dist/
```

## Customizing
- Add or edit posts by editing `src/data/posts.json` — no code changes needed.
- Categories in the filter bar are generated automatically from whatever categories exist in the JSON.
- Colors, fonts, and spacing live in `src/App.css`.

## How the filtering works
`App.jsx` keeps three pieces of state: `query`, `activeCategory`, and `sortOrder`. On every render, `posts.json` is filtered by category match and a case-insensitive search across title, author, and tags, then sorted. This is recalculated with `useMemo` so it only re-runs when one of those three values changes.
