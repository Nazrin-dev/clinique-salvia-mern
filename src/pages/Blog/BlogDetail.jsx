import React from "react";
import { useParams, Link } from "react-router-dom";
import { POSTS } from "./posts";

export default function BlogDetail() {
  const { id } = useParams(); 
  const post = React.useMemo(() => POSTS.find((p) => p.slug === id), [id]);

  const fallback =
    "https://placehold.co/1200x520?text=Image";

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <Link to="/blog" className="text-indigo-600 hover:underline">
          &larr; Back to Blog
        </Link>
        <p className="mt-4">Post tapılmadı.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="bg-indigo-50/60">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <Link
            to="/blog"
            className="inline-block bg-white shadow-sm px-4 py-2 rounded-full text-sm hover:shadow transition"
          >
            ← Back to Blog
          </Link>
          <h1 className="mt-6 text-4xl font-extrabold text-blue-950">
            {post.title}
          </h1>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 py-10">
        <img
          src={post.coverUrl}
          alt={post.title}
          className="w-full max-h-[520px] object-contain rounded-2xl my-6"
          loading="lazy"
          onError={(e) => (e.currentTarget.src = fallback)}
        />

        <div className="prose max-w-none">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      </article>
    </div>
  );
}
