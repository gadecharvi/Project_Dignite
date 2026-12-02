import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Share2 } from 'lucide-react';
import { SafeImage } from '../components/DigniteMark';
import type { BlogPost } from '../types';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [related, setRelated] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    Promise.all([
      fetch(`/api/blog/${encodeURIComponent(slug)}`).then((r) => (r.ok ? r.json() : null)),
      fetch('/api/blog').then((r) => (r.ok ? r.json() : [])),
    ])
      .then(([current, all]: [BlogPost | null, BlogPost[]]) => {
        setPost(current);
        setRelated(all.filter((p) => p.slug !== slug).slice(0, 2));
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share && post) {
      try {
        await navigator.share({ title: post.title, text: post.excerpt, url });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <div className="h-96 rounded-3xl bg-white border border-[#C9DDF5] animate-pulse" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-editorial text-3xl text-[#172B55]">Story Not Found</h1>
        <Link
          to="/stories"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1746B8] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Stories</span>
        </Link>
      </div>
    );
  }

  const paragraphs = post.content.split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="bg-[#F7FAFE] py-12 lg:py-16">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/stories"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1746B8] hover:text-[#172B55]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Stories & Blog</span>
        </Link>

        <header className="mt-6 space-y-4">
          <div className="text-xs font-medium text-[#1746B8]">
            <span>{post.category}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="text-[#172B55]/65">{post.readingTime}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="text-[#172B55]/65">{post.publishedDate}</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#172B55] leading-tight text-balance">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-[#172B55]/80 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="pt-3 flex items-center justify-between gap-4 border-t border-[#C9DDF5]">
            <span className="text-xs font-semibold text-[#172B55]">
              By {post.author}
            </span>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C9DDF5] bg-white px-3 py-1.5 text-xs font-medium text-[#1746B8] hover:bg-[#E4F0FC] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied' : 'Share Story'}</span>
            </button>
          </div>
        </header>

        {post.coverImageUrl && (
          <div className="mt-8 rounded-3xl border border-[#C9DDF5] bg-white p-2.5 overflow-hidden">
            <SafeImage
              src={post.coverImageUrl}
              alt={post.title}
              fallbackTitle={post.title}
              className="w-full aspect-[16/9] object-cover rounded-2xl"
            />
          </div>
        )}

        <div className="mt-10 rounded-3xl border border-[#C9DDF5] bg-white p-7 sm:p-11 space-y-5">
          {paragraphs.map((para, idx) => (
            <p
              key={idx}
              className={`text-base text-[#172B55]/90 leading-[1.8] ${
                idx === 0
                  ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-editorial first-letter:text-5xl first-letter:font-semibold first-letter:text-[#1746B8]'
                  : ''
              }`}
            >
              {para}
            </p>
          ))}
        </div>

        {related.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[#C9DDF5]">
            <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
              Related Stories
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/stories/${rel.slug}`}
                  className="rounded-2xl border border-[#C9DDF5] bg-white p-5 hover:shadow-xs transition-shadow"
                >
                  <div className="text-xs text-[#1746B8] font-medium">
                    {rel.category} · {rel.readingTime}
                  </div>
                  <h3 className="mt-1.5 font-editorial text-lg font-semibold text-[#172B55]">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#172B55]/75 line-clamp-2">
                    {rel.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
