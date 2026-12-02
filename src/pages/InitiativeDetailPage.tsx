import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/DigniteMark';
import type { Initiative } from '../types';

export const InitiativeDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [item, setItem] = useState<Initiative | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetch(`/api/initiatives/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Not found'))))
      .then((data: Initiative) => setItem(data))
      .catch(() => setError('This initiative could not be found.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20">
        <div className="h-80 rounded-3xl bg-white border border-[#C9DDF5] animate-pulse" />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-editorial text-3xl text-[#172B55]">{error}</h1>
        <Link
          to="/initiatives"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1746B8] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Initiatives</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F7FAFE] py-12 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/initiatives"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1746B8] hover:text-[#172B55]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Initiatives</span>
        </Link>

        <article className="mt-6 rounded-3xl border border-[#C9DDF5] bg-white overflow-hidden shadow-xs">
          <div className="aspect-[16/9] bg-[#E4F0FC]">
            <SafeImage
              src={item.imageUrl}
              alt={item.title}
              fallbackTitle={item.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-7 sm:p-10 space-y-6">
            <div>
              <div className="text-xs font-medium text-[#1746B8]">
                <span>{item.category}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{item.status}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span className="text-[#172B55]/65">{item.dateLabel}</span>
              </div>
              <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#172B55]">
                {item.title}
              </h1>
            </div>

            <p className="text-base text-[#172B55]/85 leading-relaxed">
              {item.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#E4F0FC]">
              <div className="rounded-2xl bg-[#F7FAFE] border border-[#C9DDF5] p-5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1746B8]">
                  Objective
                </h2>
                <p className="mt-2 text-sm text-[#172B55]/85 leading-relaxed">
                  {item.objective}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F7FAFE] border border-[#C9DDF5] p-5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1746B8]">
                  Target Community
                </h2>
                <p className="mt-2 text-sm text-[#172B55]/85 leading-relaxed">
                  {item.targetCommunity}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#E4F0FC]/45 border border-[#C9DDF5] p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1746B8]">
                Verified Outcomes & Status
              </h2>
              <p className="mt-2 text-sm text-[#172B55]/85 leading-relaxed">
                {item.outcomes || 'To be updated once programme outcomes are verified.'}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E4F0FC] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#172B55]/70">
                Interested in collaborating on or volunteering for this initiative?
              </span>
              <Link
                to="/join"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1746B8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#172B55]"
              >
                <span>Get Involved</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
