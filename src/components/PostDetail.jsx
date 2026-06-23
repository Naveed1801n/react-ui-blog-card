import React from "react";

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function PostDetail({ post, onBack }) {
  return (
    <div className="post-detail">
      <button className="back-btn" onClick={onBack}>
        ← Back to all posts
      </button>

      <span className="post-detail-category">{post.category}</span>
      <h1 className="post-detail-title">{post.title}</h1>

      <div className="post-detail-meta">
        <span>{post.author}</span>
        <span className="post-card-dot">•</span>
        <span>{formatDate(post.date)}</span>
        <span className="post-card-dot">•</span>
        <span>{post.readTime} min read</span>
      </div>

      <div className="post-detail-image-wrap">
        <img src={post.image} alt={post.title} />
      </div>

      <p className="post-detail-excerpt">{post.excerpt}</p>

      <div className="post-detail-content">
        <p>
          This is a placeholder for the full article body. In a real blog,
          each post in <code>posts.json</code> would include a longer{" "}
          <code>content</code> field (or a path to a markdown file) with the
          complete write-up, code samples, and images.
        </p>
        <p>
          For now, this page demonstrates the navigation pattern: clicking a
          card on the grid opens this detail view, and the back button
          returns you to the filtered list exactly as you left it.
        </p>
      </div>

      <div className="post-detail-tags">
        {post.tags.map((tag) => (
          <span className="tag-chip" key={tag}>
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
