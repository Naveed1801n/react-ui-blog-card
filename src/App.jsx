import React, { useState, useMemo } from "react";
import postsData from "./data/posts.json";
import PostCard from "./components/PostCard";
import PostDetail from "./components/PostDetail";
import SearchFilter from "./components/SearchFilter";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");
  const [selectedPost, setSelectedPost] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(postsData.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredPosts = useMemo(() => {
    let result = postsData.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;

      const q = query.trim().toLowerCase();
      const matchesQuery =
        q === "" ||
        post.title.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q));

      return matchesCategory && matchesQuery;
    });

    result = [...result].sort((a, b) => {
      if (sortOrder === "newest") return new Date(b.date) - new Date(a.date);
      if (sortOrder === "oldest") return new Date(a.date) - new Date(b.date);
      if (sortOrder === "readtime") return a.readTime - b.readTime;
      return 0;
    });

    return result;
  }, [query, activeCategory, sortOrder]);

  if (selectedPost) {
    return (
      <div className="blog-app">
        <PostDetail post={selectedPost} onBack={() => setSelectedPost(null)} />
      </div>
    );
  }

  return (
    <div className="blog-app">
      <header className="blog-header">
        <h1>Dev Notes</h1>
        <p>Short, practical write-ups on networks, algorithms, and code.</p>
      </header>

      <SearchFilter
        query={query}
        setQuery={setQuery}
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      <p className="result-count">
        {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"}{" "}
        found
      </p>

      {filteredPosts.length > 0 ? (
        <div className="post-grid">
          {filteredPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onClick={() => setSelectedPost(post)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No posts match "{query}" in {activeCategory}.</p>
          <button
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
