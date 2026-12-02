import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SafeImage } from '../components/DigniteMark';
import type { GalleryItem } from '../types';

const GALLERY_CATEGORIES = [
  'All',
  'Our Team',
  'Community Engagement',
  'Events',
  'Initiatives',
  'Awareness Campaigns',
  'Behind the Scenes',
  'Special Moments',
];

export const GalleryPage: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/gallery')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Load error'))))
      .then((rows: GalleryItem[]) => setItems(rows))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    category === 'All' ? items : items.filter((item) => item.category === category);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <div>
      <section className="bg-gingham-subtle border-b border-[#C9DDF5] py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1746B8]">
            Gallery
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#172B55] text-balance">
            Every Moment Has a Meaning.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#172B55]/80 max-w-2xl mx-auto">
            Visual moments capturing warmth, shared tables, and intergenerational connection across Project Dignité’s work.
          </p>
        </div>
      </section>

      <section className="bg-white border-b border-[#E4F0FC] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLightboxIdx(null);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-[#1746B8] text-white'
                  : 'bg-[#F7FAFE] border border-[#C9DDF5] text-[#172B55] hover:bg-[#E4F0FC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="py-14 bg-[#F7FAFE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-72 rounded-2xl border border-[#C9DDF5] bg-white animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#C9DDF5] bg-white p-10 text-center">
              <h2 className="font-editorial text-2xl text-[#172B55]">
                No Gallery Moments in This Category Yet
              </h2>
              <p className="mt-2 text-sm text-[#172B55]/75">
                Photographs and videos can be added anytime through the Project Dignité Admin Portal.
              </p>
              <button
                type="button"
                onClick={() => setCategory('All')}
                className="mt-5 rounded-xl bg-[#1746B8] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#172B55]"
              >
                Show All Categories
              </button>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group block w-full break-inside-avoid rounded-2xl border border-[#C9DDF5] bg-white overflow-hidden text-left transition-shadow duration-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#1746B8]"
                >
                  <div className="relative bg-[#E4F0FC] overflow-hidden">
                    {item.mediaType === 'video' ? (
                      <div className="relative aspect-video bg-[#172B55] flex items-center justify-center">
                        <video
                          src={item.mediaUrl}
                          className="w-full h-full object-cover opacity-80"
                          muted
                        />
                        <span className="absolute rounded-full bg-white/90 p-3 text-[#1746B8] shadow-sm">
                          <Play className="w-5 h-5" />
                        </span>
                      </div>
                    ) : (
                      <SafeImage
                        src={item.mediaUrl}
                        alt={item.title}
                        fallbackTitle={item.title}
                        className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-medium text-[#1746B8]">
                      <span>{item.category}</span>
                      {item.eventDate && (
                        <>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span className="text-[#172B55]/60">{item.eventDate}</span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-1.5 font-editorial text-xl font-semibold text-[#172B55]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs text-[#172B55]/75 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#172B55]/90 backdrop-blur-xs"
              onClick={() => setLightboxIdx(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 max-w-4xl w-full rounded-3xl bg-white overflow-hidden shadow-2xl border border-[#C9DDF5]"
              role="dialog"
              aria-modal="true"
              aria-label={activeItem.title}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="absolute top-4 right-4 z-20 rounded-full bg-white/95 p-2.5 text-[#172B55] hover:bg-[#E4F0FC] shadow-sm"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-[#172B55] max-h-[68vh] flex items-center justify-center">
                {activeItem.mediaType === 'video' ? (
                  <video
                    src={activeItem.mediaUrl}
                    controls
                    autoPlay
                    className="max-h-[68vh] w-auto"
                  />
                ) : (
                  <SafeImage
                    src={activeItem.mediaUrl}
                    alt={activeItem.title}
                    fallbackTitle={activeItem.title}
                    className="max-h-[68vh] w-full object-contain"
                  />
                )}

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
                      }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#172B55] hover:bg-white shadow-sm"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIdx((lightboxIdx + 1) % filtered.length);
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#172B55] hover:bg-white shadow-sm"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 bg-white">
                <div className="text-xs font-medium text-[#1746B8]">
                  <span>{activeItem.category}</span>
                  {activeItem.eventName && (
                    <>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{activeItem.eventName}</span>
                    </>
                  )}
                  {activeItem.eventDate && (
                    <>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="text-[#172B55]/65">{activeItem.eventDate}</span>
                    </>
                  )}
                </div>
                <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-[#172B55]">
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-sm text-[#172B55]/80">{activeItem.caption}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
