import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/DigniteMark';
import type { Initiative } from '../types';

const INITIATIVE_CATEGORIES = [
  'All',
  'Intergenerational Engagement',
  'Child Welfare and Empowerment',
  'Elderly Care and Companionship',
  'Community Service',
  'Health and Well-being',
  'Awareness and Inclusion',
  'Youth Volunteering',
];

export const InitiativesPage: React.FC = () => {
  const [items, setItems] = useState<Initiative[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetch('/api/initiatives')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Load failed'))))
      .then((rows: Initiative[]) => setItems(rows))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <section className="bg-gingham-subtle border-b border-[#C9DDF5] py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1746B8]">
            Initiatives & Community Impact
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#172B55] text-balance">
            Where Purpose Becomes Action.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#172B55]/80 max-w-2xl mx-auto">
            Explore our community programmes in preparation and active development across intergenerational dialogue, child welfare, senior companionship, and health equity.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-[#E4F0FC] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {INITIATIVE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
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

      {/* Directory Grid */}
      <section className="py-14 bg-[#F7FAFE] border-b border-[#E4F0FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-72 rounded-2xl border border-[#C9DDF5] bg-white animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#C9DDF5] bg-white p-10 text-center">
              <h2 className="font-editorial text-2xl text-[#172B55]">
                No Initiatives Listed Under This Category Yet
              </h2>
              <p className="mt-2 text-sm text-[#172B55]/75">
                New programmes are added by our team as community partnerships and plans are confirmed.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="mt-5 rounded-xl bg-[#1746B8] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#172B55]"
              >
                View All Initiatives
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="group rounded-2xl border border-[#C9DDF5] bg-white overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-sm"
                >
                  <div className="aspect-[16/10] bg-[#E4F0FC] overflow-hidden">
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-[#1746B8] font-medium">
                        <span>{item.category}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{item.status}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="text-[#172B55]/65">{item.dateLabel}</span>
                      </div>
                      <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#172B55]">
                        {item.title}
                      </h2>
                      <p className="mt-3 text-sm text-[#172B55]/80 leading-relaxed">
                        {item.description}
                      </p>
                      <div className="mt-4 pt-4 border-t border-[#E4F0FC] text-xs text-[#172B55]/75 space-y-1">
                        <p>
                          <strong className="text-[#172B55]">Target Community:</strong>{' '}
                          {item.targetCommunity}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6">
                      <Link
                        to={`/initiatives/${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1746B8] hover:text-[#172B55]"
                      >
                        <span>Explore programme details</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Section: The Impact Is in the Connection */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
                Our Perspective on Impact
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#172B55]">
                The Impact Is in the Connection.
              </h2>
              <p className="text-sm sm:text-base text-[#172B55]/80 leading-relaxed">
                Numbers can count care kits or workshop hours, but real impact lives in the moments when a child feels genuinely encouraged, or an elder feels deeply heard by someone half a century younger.
              </p>
              <p className="text-sm sm:text-base text-[#172B55]/80 leading-relaxed">
                Every Project Dignité initiative is documented transparently—sharing honest progress, community reflections, and verified outcomes without exaggeration.
              </p>
              <div className="pt-2">
                <Link
                  to="/join"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1746B8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#172B55] transition-colors"
                >
                  <span>Volunteer With Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-3xl bg-gingham-soft p-3.5 border border-[#C9DDF5] flex">
                <div className="flex-1 min-h-[280px] rounded-2xl overflow-hidden">
                  <SafeImage
                    src="/src/assets/images/gallery_elderly_companionship_1796130000837.jpg"
                    alt="Volunteers and seniors laughing together over music and board games in a garden courtyard"
                    fallbackTitle="The Impact Is in the Connection"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
