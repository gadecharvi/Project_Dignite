import React, { useCallback, useEffect, useState } from 'react';
import { Globe, Heart, Search, Send, Sparkles } from 'lucide-react';
import { COUNTRIES } from '../lib/countries';
import { WorldMap } from '../components/WorldMap';
import type { GlobalMessage, ParticipatingCountry } from '../types';

const CATEGORIES = [
  'Kindness',
  'Equality',
  'Respect',
  'Inspiration',
  'Hope',
  'Intergenerational Connection',
  'Personal Experience',
];

const MAX_MESSAGE_CHARS = 500;

export const GlobalMessagesPage: React.FC = () => {
  // Wall state
  const [messages, setMessages] = useState<GlobalMessage[]>([]);
  const [featuredMessage, setFeaturedMessage] = useState<GlobalMessage | null>(null);
  const [participatingCountries, setParticipatingCountries] = useState<ParticipatingCountry[]>([]);
  const [totalApproved, setTotalApproved] = useState(0);
  const [filteredTotal, setFilteredTotal] = useState(0);
  const [loadingWall, setLoadingWall] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  // Filters
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [countryFilter, setCountryFilter] = useState('All');
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set());

  // Submission form state
  const [authorName, setAuthorName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [country, setCountry] = useState('');
  const [category, setCategory] = useState('Kindness');
  const [messageText, setMessageText] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const fetchMessages = useCallback(
    async (offset = 0, append = false) => {
      if (append) setLoadingMore(true);
      else setLoadingWall(true);

      try {
        const params = new URLSearchParams({
          limit: '9',
          offset: String(offset),
        });
        if (search.trim()) params.set('search', search.trim());
        if (categoryFilter !== 'All') params.set('category', categoryFilter);
        if (countryFilter !== 'All') params.set('country', countryFilter);

        const res = await fetch(`/api/messages?${params.toString()}`);
        if (!res.ok) throw new Error('Load error');
        const data = await res.json();

        setMessages((prev) => (append ? [...prev, ...data.messages] : data.messages));
        setFilteredTotal(data.filteredTotal ?? 0);
        setTotalApproved(data.totalApproved ?? 0);
        setFeaturedMessage(data.featuredMessage ?? null);
        setParticipatingCountries(data.participatingCountries ?? []);
      } catch {
        // leave current state intact on transient error
      } finally {
        setLoadingWall(false);
        setLoadingMore(false);
      }
    },
    [search, categoryFilter, countryFilter]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMessages(0, false);
    }, 180);
    return () => clearTimeout(timer);
  }, [fetchMessages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    if (!country) {
      setSubmitError('Please select your country.');
      return;
    }
    if (messageText.trim().length < 8) {
      setSubmitError('Please write a message of at least 8 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: isAnonymous ? '' : authorName,
          isAnonymous,
          country,
          category,
          message: messageText.trim(),
          website: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit your message.');
      }

      setSubmitSuccess(
        data.message ||
          'Thank you for sharing your voice. Your message has been received for review.'
      );
      setAuthorName('');
      setIsAnonymous(false);
      setCountry('');
      setMessageText('');
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAppreciate = async (id: number) => {
    if (likedIds.has(id)) return;
    setLikedIds((prev) => new Set(prev).add(id));
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, appreciationCount: m.appreciationCount + 1 } : m))
    );
    if (featuredMessage?.id === id) {
      setFeaturedMessage((prev) =>
        prev ? { ...prev, appreciationCount: prev.appreciationCount + 1 } : prev
      );
    }

    try {
      await fetch(`/api/messages/${id}/appreciate`, { method: 'POST' });
    } catch {
      // optimistic UI already reflects appreciation
    }
  };

  const postcardClass = (style: string) => {
    if (style === 'gingham') {
      return 'bg-gingham-soft border-[#C9DDF5]';
    }
    if (style === 'soft-blue') {
      return 'bg-[#E4F0FC]/55 border-[#C9DDF5]';
    }
    return 'bg-white border-[#C9DDF5]';
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gingham-subtle border-b border-[#C9DDF5] py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1746B8]">
            Global Messages
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#172B55] text-balance">
            A World of Voices.
          </h1>
          <p className="mt-3 font-editorial italic text-xl text-[#1746B8]">
            “One world. Different voices. One message of dignity.”
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#172B55]/80 leading-relaxed max-w-2xl mx-auto">
            Every voice has a story, and every message has the power to inspire. Share your thoughts, spread kindness, encourage someone, and become part of a worldwide community that believes in dignity, equality and respect.
          </p>

          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-[#C9DDF5] bg-white px-6 py-3 text-xs text-[#172B55]">
            <span className="tabular-nums font-medium">
              <strong className="text-[#1746B8] text-base font-semibold">{totalApproved}</strong>{' '}
              approved {totalApproved === 1 ? 'message' : 'messages'}
            </span>
            <span className="text-[#C9DDF5]" aria-hidden="true">|</span>
            <span className="tabular-nums font-medium">
              <strong className="text-[#1746B8] text-base font-semibold">
                {participatingCountries.length}
              </strong>{' '}
              participating{' '}
              {participatingCountries.length === 1 ? 'country' : 'countries'}
            </span>
          </div>
        </div>
      </section>

      {/* Submission Form + World Map */}
      <section className="py-14 bg-[#F7FAFE] border-b border-[#E4F0FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Submit Your Message Form */}
          <div className="lg:col-span-5 rounded-3xl border border-[#C9DDF5] bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#172B55]">
              Submit Your Message
            </h2>
            <p className="mt-1.5 text-xs text-[#172B55]/70">
              All submissions are reviewed by Dignité moderators before publication to keep this wall warm, respectful, and safe.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Honeypot field hidden from human users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="msg-website">Website</label>
                <input
                  id="msg-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="author-name" className="text-xs font-semibold text-[#172B55]">
                    Your Name (optional)
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-xs text-[#172B55]/75 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="rounded border-[#C9DDF5] text-[#1746B8] focus:ring-[#1746B8]"
                    />
                    <span>Post as Anonymous</span>
                  </label>
                </div>
                <input
                  id="author-name"
                  type="text"
                  maxLength={60}
                  disabled={isAnonymous}
                  value={isAnonymous ? 'Anonymous' : authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Enter your name or leave blank"
                  className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#172B55] placeholder:text-[#172B55]/45 focus:border-[#1746B8] focus:bg-white focus:outline-none disabled:opacity-60"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="msg-country" className="text-xs font-semibold text-[#172B55]">
                    Country *
                  </label>
                  <select
                    id="msg-country"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2.5 text-sm text-[#172B55] focus:border-[#1746B8] focus:bg-white focus:outline-none"
                  >
                    <option value="">Select country</option>
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.name}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="msg-category" className="text-xs font-semibold text-[#172B55]">
                    Category *
                  </label>
                  <select
                    id="msg-category"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2.5 text-sm text-[#172B55] focus:border-[#1746B8] focus:bg-white focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="msg-body" className="text-xs font-semibold text-[#172B55]">
                    Your Message *
                  </label>
                  <span className="text-[11px] text-[#172B55]/60 tabular-nums">
                    {messageText.length}/{MAX_MESSAGE_CHARS}
                  </span>
                </div>
                <textarea
                  id="msg-body"
                  required
                  rows={4}
                  maxLength={MAX_MESSAGE_CHARS}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share a message of kindness, respect, hope, or an intergenerational story..."
                  className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#172B55] placeholder:text-[#172B55]/45 focus:border-[#1746B8] focus:bg-white focus:outline-none resize-y"
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                >
                  {submitError}
                </div>
              )}

              {submitSuccess && (
                <div
                  role="status"
                  className="rounded-xl border border-[#C9DDF5] bg-[#E4F0FC] px-4 py-3 text-xs font-medium text-[#172B55]"
                >
                  {submitSuccess}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1746B8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#172B55] disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Submitting...' : 'Share Your Voice'}</span>
              </button>
            </form>
          </div>

          {/* Interactive World Map */}
          <div className="lg:col-span-7 space-y-6">
            <WorldMap
              participatingCountries={participatingCountries}
              selectedCountry={countryFilter}
              onSelectCountry={(c) => setCountryFilter(c)}
            />

            {featuredMessage && (
              <div className="rounded-2xl border border-[#1746B8]/30 bg-white p-6 shadow-xs">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#1746B8]">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Featured Message of the Week</span>
                  </span>
                  <span>
                    {featuredMessage.countryFlag} {featuredMessage.country}
                  </span>
                </div>
                <p className="mt-3 font-editorial text-lg sm:text-xl text-[#172B55] leading-relaxed">
                  “{featuredMessage.message}”
                </p>
                <div className="mt-4 pt-3 border-t border-[#E4F0FC] flex items-center justify-between text-xs text-[#172B55]/70">
                  <span>
                    {featuredMessage.authorName} · {featuredMessage.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAppreciate(featuredMessage.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 transition-colors tabular-nums ${
                      likedIds.has(featuredMessage.id)
                        ? 'bg-[#1746B8] text-white'
                        : 'bg-[#E4F0FC] text-[#1746B8] hover:bg-[#C9DDF5]'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5" />
                    <span>{featuredMessage.appreciationCount}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Global Message Wall */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E4F0FC]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
                Global Message Wall
              </p>
              <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#172B55]">
                Postcards of Dignity Around the World
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#172B55]/50 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search country or keyword..."
                  className="rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] pl-9 pr-3.5 py-2 text-xs text-[#172B55] placeholder:text-[#172B55]/45 focus:border-[#1746B8] focus:bg-white focus:outline-none w-56"
                />
              </div>

              {participatingCountries.length > 0 && (
                <select
                  aria-label="Filter by participating country"
                  value={countryFilter}
                  onChange={(e) => setCountryFilter(e.target.value)}
                  className="rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs text-[#172B55] focus:border-[#1746B8] focus:outline-none"
                >
                  <option value="All">All Participating Countries</option>
                  {participatingCountries.map((pc) => (
                    <option key={pc.country} value={pc.country}>
                      {pc.countryFlag} {pc.country} ({pc.count})
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Category filter row */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {['All', ...CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === cat
                    ? 'bg-[#1746B8] text-white'
                    : 'bg-[#F7FAFE] border border-[#C9DDF5] text-[#172B55] hover:bg-[#E4F0FC]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loadingWall ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-48 rounded-2xl border border-[#C9DDF5] bg-[#F7FAFE] animate-pulse"
                />
              ))}
            </div>
          ) : messages.length === 0 ? (
            <div className="mt-10 rounded-3xl bg-gingham-soft border border-[#C9DDF5] p-10 text-center max-w-2xl mx-auto">
              <Globe className="w-10 h-10 text-[#1746B8] mx-auto mb-3" />
              <h3 className="font-editorial text-2xl text-[#172B55]">
                {totalApproved === 0
                  ? 'The Global Wall Awaits Its First Approved Postcards'
                  : 'No Messages Match These Filters'}
              </h3>
              <p className="mt-2 text-sm text-[#172B55]/75">
                {totalApproved === 0
                  ? 'Submit a message using the form above. Once approved by a Project Dignité administrator, your message and country will appear right here.'
                  : 'Try clearing your search or selecting another category or country.'}
              </p>
              {(search || categoryFilter !== 'All' || countryFilter !== 'All') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setCategoryFilter('All');
                    setCountryFilter('All');
                  }}
                  className="mt-5 rounded-xl bg-[#1746B8] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#172B55]"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {messages.map((msg) => {
                  const dateLabel = new Date(msg.approvedAt || msg.createdAt).toLocaleDateString(
                    'en-US',
                    { month: 'short', day: 'numeric', year: 'numeric' }
                  );
                  return (
                    <article
                      key={msg.id}
                      className={`rounded-2xl border p-6 flex flex-col justify-between shadow-2xs transition-transform duration-150 hover:-translate-y-0.5 ${postcardClass(
                        msg.cardStyle
                      )}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#1746B8] font-medium">
                          <span>{msg.category}</span>
                          <span className="text-[#172B55]">
                            {msg.countryFlag} {msg.country}
                          </span>
                        </div>
                        <p className="mt-4 text-sm sm:text-[15px] text-[#172B55] leading-relaxed">
                          “{msg.message}”
                        </p>
                      </div>

                      <div className="mt-6 pt-3.5 border-t border-[#C9DDF5]/70 flex items-center justify-between text-xs text-[#172B55]/70">
                        <div>
                          <span className="font-semibold text-[#172B55]">{msg.authorName}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span>{dateLabel}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAppreciate(msg.id)}
                          aria-label={`Appreciate message from ${msg.authorName}`}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-medium transition-colors tabular-nums ${
                            likedIds.has(msg.id)
                              ? 'bg-[#1746B8] text-white'
                              : 'bg-white border border-[#C9DDF5] text-[#1746B8] hover:bg-[#E4F0FC]'
                          }`}
                        >
                          <Heart className="w-3.5 h-3.5" />
                          <span>{msg.appreciationCount}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {messages.length < filteredTotal && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={() => fetchMessages(messages.length, true)}
                    className="rounded-xl border border-[#1746B8] bg-white px-6 py-3 text-sm font-semibold text-[#1746B8] hover:bg-[#E4F0FC] transition-colors disabled:opacity-60"
                  >
                    {loadingMore ? 'Loading more...' : 'Load More Messages'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};
