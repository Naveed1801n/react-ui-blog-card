import React from "react";

export default function SearchFilter({
  query,
  setQuery,
  categories,
  activeCategory,
  setActiveCategory,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="search-filter-bar">
      <div className="search-input-wrap">
        <svg
          className="search-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Search posts by title, tag, or author..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search posts"
        />
        {query && (
          <button
            className="clear-btn"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      <div className="category-pills">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`pill ${activeCategory === cat ? "pill-active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <select
        className="sort-select"
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        aria-label="Sort posts"
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="readtime">Shortest read</option>
      </select>
    </div>
  );
}
