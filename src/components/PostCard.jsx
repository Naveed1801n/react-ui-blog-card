import React from "react";

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function PostCard({ post, onClick }) {
  return (
    <article
      className="post-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
    >
      <div className="post-card-image-wrap">
        <img src={post.image} alt={post.title} loading="lazy" />
        <span className="post-card-category">{post.category}</span>
      </div>

      <div className="post-card-body">
        <h3 className="post-card-title">{post.title}</h3>
        <p className="post-card-excerpt">{post.excerpt}</p>

        <div className="post-card-tags">
          {post.tags.map((tag) => (
            <span className="tag-chip" key={tag}>
              #{tag}
            </span>
          ))}
        </div>

        <div className="post-card-meta">
          <span className="post-card-author">{post.author}</span>
          <span className="post-card-dot">•</span>
          <span>{formatDate(post.date)}</span>
          <span className="post-card-dot">•</span>
          <span>{post.readTime} min read</span>
        </div>
      </div>
    </article>
  );
}
