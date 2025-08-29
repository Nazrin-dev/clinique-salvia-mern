import React from "react";
import { Link } from "react-router-dom";
import { POSTS } from "./posts"; 
export default function Blog() {
  return (
    <div className="min-h-screen">

<section className="px-3 sm:px-6">
  <div
    className="
      max-w-[1400px] mx-auto     
      mt-8
      rounded-[36px]
      bg-[#E0E4FF]             
      relative overflow-hidden
    "
  >
    <div className="absolute -left-24 -bottom-28 w-[420px] h-[420px] rounded-full bg-white/60 blur-3xl pointer-events-none" />
    <div className="absolute -right-20 -bottom-12 w-[380px] h-[380px] rounded-full bg-[#D6DAFF] blur-2xl pointer-events-none" />

    <div className="py-24 sm:py-28 text-center"> 
      <h1 className="text-[46px] sm:text-[54px] font-extrabold text-[#0f172a] tracking-tight">
        Our blog
      </h1>

      <div className="mt-8 flex justify-center">
        <div
          className="
            inline-flex items-center gap-2
            px-7 py-3 rounded-full
            bg-[#4052D8] text-white text-sm sm:text-base
            shadow-[0_12px_22px_rgba(64,82,216,0.28)]
          "
        >
          <Link to="/" className="hover:underline">Home</Link>
          <span className="opacity-80">/</span>
          <span className="font-semibold">Blog</span>
        </div>
      </div>
    </div>

    <div className="absolute inset-0 rounded-[36px] ring-1 ring-black/5 pointer-events-none" />
  </div>
</section>
      <section className="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {POSTS.map((post) => (
          <article
            key={post.slug}
            className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition"
          >
            <Link to={`/blog/${post.slug}`} className="block">
              <div className="w-full aspect-[16/9]">
                <img
                  src={post.coverUrl}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </Link>

            <div className="p-5">
              <h3 className="text-xl font-bold text-blue-950 leading-snug">
                <Link to={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h3>

              <p className="mt-3 text-slate-600">{post.summary}</p>

              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
                >
                  Read more
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
