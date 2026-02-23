import React, { useEffect, useState } from "react";
import apiClient from "../apiClient";

const BlogPage = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    apiClient
      .get("blog/posts/")
      .then((res) => setPosts(res.data.results ?? res.data))
      .catch(() => setPosts([]));
  }, []);

  return (
    <section className="container-page">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
          Blog
        </h2>
        <p className="text-sm text-slate-400">
          Articles and tutorials about full-stack engineering, architecture, and
          shipping in production.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <article
            key={post.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
          >
            <h3 className="text-lg font-semibold text-white mb-1">
              {post.title}
            </h3>
            <p className="text-xs text-slate-500 mb-2">
              {post.author_name} ·{" "}
              {post.published_at
                ? new Date(post.published_at).toLocaleDateString()
                : "Draft"}
            </p>
            <p className="text-sm text-slate-400 line-clamp-3">
              {post.excerpt}
            </p>
          </article>
        ))}
        {posts.length === 0 && (
          <p className="text-sm text-slate-500">
            No blog posts yet. Create one from the Django admin.
          </p>
        )}
      </div>
    </section>
  );
};

export default BlogPage;

