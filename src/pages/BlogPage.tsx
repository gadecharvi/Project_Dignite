import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { SafeImage } from '../components/DigniteMark';
import type { BlogPost } from '../types';

const BLOG_CATEGORIES = [
  'All',
  'Stories of Kindness',
  'Intergenerational Connections',
  'Equality and Inclusion',
  'Community Impact',
  'Youth Perspectives',
  'Awareness and Education',
  'Dignité Updates',
  'Volunteer Experiences',
];

export const BlogPage: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    fetch('/api/blog')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Load error'))))
      .then((rows: BlogPost[]) => setPosts(rows))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = posts.filter((post) => {
    const matchesCat = category === 'All' || post.category === category;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.author.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      <section className="bg-gingham-subtle border-b border-[#C9DDF5] py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1746B8]">
            Stories & Blog
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#172B55] text-balance">
            Stories That Stay With Us.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#172B55]/80 max-w-2xl mx-auto">
            Essays, reflections, and community dispatches on human dignity, intergenerational empathy, and youth-led action.
          </p>
        </div>
      </section>

      <section className="bg-white border-b border-[#E4F0FC] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#172B55]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search stories or authors..."
                className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] pl-10 pr-4 py-2 text-xs text-[#172B55] focus:border-[#1746B8] focus:bg-white focus:outline-none"
              />
            </div>
            <span className="text-xs text-[#172B55]/65 tabular-nums">
              Showing {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'bg-[#1746B8] text-white'
                    : 'bg-[#F7FAFE] border border-[#C9DDF5] text-[#172B55] hover:bg-[#E4F0FC]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F7FAFE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-80 rounded-2xl border border-[#C9DDF5] bg-white animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#C9DDF5] bg-white p-10 text-center">
              <h2 className="font-editorial text-2xl text-[#172B55]">
                No Stories Match Your Selection
              </h2>
              <p className="mt-2 text-sm text-[#172B55]/75">
                Try clearing your search or choosing another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setSearch('');
                }}
                className="mt-5 rounded-xl bg-[#1746B8] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((post) => (
                <article
                  key={post.id}
                  className="group rounded-2xl border border-[#C9DDF5] bg-white overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-sm"
                >
                  <div className="aspect-[16/10] bg-[#E4F0FC] overflow-hidden">
                    <SafeImage
                      src={post.coverImageUrl}
                      alt={post.title}
                      fallbackTitle={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-[#172B55]/65">
                        <span className="font-medium text-[#1746B8]">{post.category}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{post.readingTime}</span>
                      </div>
                      <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#172B55] group-hover:text-[#1746B8] transition-colors">
                        {post.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-[#172B55]/80 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E4F0FC] flex items-center justify-between text-xs">
                      <span className="text-[#172B55]/70">
                        {post.author} · {post.publishedDate}
                      </span>
                      <Link
                        to={`/stories/${post.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#1746B8] hover:text-[#172B55]"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
