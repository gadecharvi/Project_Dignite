import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Globe, Heart, Instagram, MapPin } from 'lucide-react';
import {
  DelicateSparkleStar,
  DigniteLogoLockup,
  EndlessKnotIcon,
  SafeImage,
} from '../components/DigniteMark';
import { AnimatedStatCard } from '../components/AnimatedCounter';
import type {
  BlogPost,
  GalleryItem,
  GlobalMessage,
  Initiative,
  SiteStat,
  TeamMember,
} from '../types';

interface BootstrapData {
  stats: SiteStat[];
  team: TeamMember[];
  initiatives: Initiative[];
  gallery: GalleryItem[];
  posts: BlogPost[];
  featuredMessage: GlobalMessage | null;
  recentMessages: GlobalMessage[];
  totalApprovedMessages: number;
}

export const HomePage: React.FC = () => {
  const [data, setData] = useState<BootstrapData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/bootstrap')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Load failed'))))
      .then((json: BootstrapData) => {
        if (active) setData(json);
      })
      .catch(() => {
        // Keep page responsive even if API fails briefly
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const featuredInitiatives = (data?.initiatives ?? []).slice(0, 3);
  const leadershipTeam = (data?.team ?? []).slice(0, 4);
  const recentGallery = (data?.gallery ?? []).slice(0, 4);
  const latestStories = (data?.posts ?? []).slice(0, 3);
  const showcaseMessages = data?.featuredMessage
    ? [
        data.featuredMessage,
        ...(data.recentMessages ?? []).filter((m) => m.id !== data.featuredMessage?.id),
      ].slice(0, 3)
    : (data?.recentMessages ?? []).slice(0, 3);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gingham-subtle border-b border-[#C9DDF5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <div className="mb-6">
                <DigniteLogoLockup size="lg" variant="dark" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1746B8]">
                Youth-Led Community Service Movement
              </p>

              <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] tracking-tight text-[#172B55] text-balance">
                PROJECT DIGNITÉ
              </h1>

              <p className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#1746B8]">
                “Dignity for Every Generation.”
              </p>

              <p className="mt-4 text-base sm:text-lg font-medium text-[#172B55]">
                Connecting generations. Empowering communities. Creating meaningful change.
              </p>

              <p className="mt-3 text-sm sm:text-base text-[#172B55]/80 leading-relaxed max-w-xl">
                We believe that dignity is not limited by age, background or circumstance. Through compassion, community service and meaningful connections, Dignité strives to create a world where everyone feels valued, respected and empowered.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/agenda"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1746B8] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#172B55] whitespace-nowrap"
                >
                  <span>Discover Our Mission</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/join"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#1746B8] bg-white px-6 py-3.5 text-sm font-semibold text-[#1746B8] transition-colors duration-150 hover:bg-[#E4F0FC] whitespace-nowrap"
                >
                  <span>Become Part of Dignité</span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex"
            >
              <div className="relative w-full rounded-3xl bg-gingham-soft p-3 sm:p-4 border border-[#C9DDF5] shadow-sm flex flex-col">
                <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] overflow-hidden rounded-2xl">
                  <SafeImage
                    src="/src/assets/images/hero_intergenerational_connection_1796129999719.jpg"
                    alt="Young volunteers and elders sharing stories and laughter around a sunlit table"
                    className="w-full h-full object-cover"
                    fallbackTitle="Connecting Generations"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#172B55]/85 via-[#172B55]/35 to-transparent p-6 text-white">
                    <div className="flex items-center gap-2 text-xs text-[#E4F0FC]">
                      <EndlessKnotIcon className="w-4 h-4" color="#FFFFFF" />
                      <span>Rise Together, Impact Together</span>
                    </div>
                    <p className="mt-1 font-editorial text-lg sm:text-xl leading-snug">
                      Everyone deserves dignity, connection, and the opportunity to thrive.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E4F0FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E4F0FC]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
                Our Philosophy
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#172B55] text-balance">
                One Belief. Every Generation.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1746B8] hover:text-[#172B55] transition-colors whitespace-nowrap"
            >
              <span>Read our story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                index: '01',
                title: 'Dignity',
                body: 'Every individual deserves to be treated with respect, compassion and equality—recognising the inherent worth of every person regardless of age or circumstance.',
              },
              {
                index: '02',
                title: 'Connection',
                body: 'Building meaningful relationships across generations and communities, creating spaces where young people and elders learn from one another.',
              },
              {
                index: '03',
                title: 'Empowerment',
                body: 'Creating opportunities for individuals and communities to thrive independently through health equity, awareness, and collective participation.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#C9DDF5] bg-[#F7FAFE] p-7 transition-all duration-200 hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-[#1746B8]">
                    {item.index}
                  </span>
                  <DelicateSparkleStar className="w-3.5 h-3.5 text-[#1746B8]/60" />
                </div>
                <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#172B55]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#172B55]/80 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT AT A GLANCE */}
      <section className="py-16 lg:py-20 bg-[#E4F0FC]/45 border-b border-[#C9DDF5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
              Impact at a Glance
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#172B55]">
              Honest Metrics. Real People.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#172B55]/75">
              We publish only verified community figures maintained by our Impact & Documentation team. Pending entries reflect programmes currently in preparation.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {loading && !data ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-32 rounded-2xl border border-[#C9DDF5] bg-white/70 animate-pulse"
                />
              ))
            ) : (
              (data?.stats ?? []).map((stat) => <AnimatedStatCard key={stat.statKey} stat={stat} />)
            )}
          </div>
        </div>
      </section>

      {/* FEATURED INITIATIVES */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E4F0FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
                Initiatives
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#172B55]">
                Where Purpose Becomes Action
              </h2>
            </div>
            <Link
              to="/initiatives"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1746B8] hover:text-[#172B55] whitespace-nowrap"
            >
              <span>Explore all initiatives</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredInitiatives.map((init) => (
              <Link
                key={init.id}
                to={`/initiatives/${init.slug}`}
                className="group rounded-2xl border border-[#C9DDF5] bg-[#F7FAFE] overflow-hidden flex flex-col transition-all duration-200 hover:bg-white hover:shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E4F0FC]">
                  <SafeImage
                    src={init.imageUrl}
                    alt={init.title}
                    fallbackTitle={init.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs text-[#1746B8] font-medium">
                    <span>{init.category}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{init.status}</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-xl font-semibold text-[#172B55] group-hover:text-[#1746B8] transition-colors">
                    {init.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#172B55]/75 line-clamp-3 flex-1">
                    {init.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1746B8]">
                    <span>View details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL MESSAGES SPOTLIGHT */}
      <section className="py-16 lg:py-20 bg-gingham-royal text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C9DDF5]">
                <Globe className="w-4 h-4" />
                <span>Global Messages</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white text-balance">
                A World of Voices
              </h2>
              <p className="text-sm sm:text-base text-[#E4F0FC] leading-relaxed">
                One world. Different voices. One message of dignity. Share your thoughts on kindness, respect, and intergenerational connection—and help light up our global map.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <Link
                  to="/global-messages"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#1746B8] hover:bg-[#E4F0FC] transition-colors"
                >
                  <span>Share Your Voice</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs text-[#C9DDF5] tabular-nums">
                  {data?.totalApprovedMessages ?? 0} approved{' '}
                  {(data?.totalApprovedMessages ?? 0) === 1 ? 'voice' : 'voices'} published
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              {showcaseMessages.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {showcaseMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className="rounded-2xl bg-white text-[#172B55] p-5 shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#1746B8] font-medium">
                          <span>{msg.category}</span>
                          <span>
                            {msg.countryFlag} {msg.country}
                          </span>
                        </div>
                        <p className="mt-3 text-sm text-[#172B55] leading-relaxed">
                          “{msg.message}”
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#E4F0FC] flex items-center justify-between text-xs text-[#172B55]/65">
                        <span className="font-medium text-[#172B55]">{msg.authorName}</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Heart className="w-3.5 h-3.5 text-[#1746B8]" />
                          {msg.appreciationCount}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-white/25 bg-white/10 backdrop-blur-xs p-8 text-center">
                  <MapPin className="w-8 h-8 text-[#C9DDF5] mx-auto mb-3" />
                  <h3 className="font-editorial text-2xl text-white">
                    Add the First Postcard from Your Country
                  </h3>
                  <p className="mt-2 text-sm text-[#E4F0FC] max-w-md mx-auto">
                    Every submitted message is thoughtfully reviewed by our team before appearing on the Global Wall and lighting up your nation on the world map.
                  </p>
                  <Link
                    to="/global-messages"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#1746B8] hover:bg-[#E4F0FC] transition-colors"
                  >
                    <span>Write a Message</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MEET THE TEAM PREVIEW */}
      <section className="py-16 lg:py-20 bg-[#F7FAFE] border-b border-[#E4F0FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
                Our Team
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#172B55]">
                The People Behind the Purpose
              </h2>
            </div>
            <Link
              to="/team"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1746B8] hover:text-[#172B55] whitespace-nowrap"
            >
              <span>Meet the full team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadershipTeam.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-[#C9DDF5] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    {member.photoUrl ? (
                      <SafeImage
                        src={member.photoUrl}
                        alt={member.fullName}
                        className="w-14 h-14 rounded-full object-cover border border-[#C9DDF5]"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-[#E4F0FC] border border-[#C9DDF5] flex items-center justify-center font-editorial text-lg font-semibold text-[#1746B8]">
                        {member.fullName
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .slice(0, 2)}
                      </div>
                    )}
                    <div>
                      <h3 className="font-editorial text-lg font-semibold text-[#172B55]">
                        {member.fullName}
                      </h3>
                      {member.designation && (
                        <p className="text-xs font-medium text-[#1746B8]">
                          {member.designation}
                        </p>
                      )}
                    </div>
                  </div>
                  {member.intro && (
                    <p className="mt-4 text-xs text-[#172B55]/75 leading-relaxed line-clamp-3">
                      {member.intro}
                    </p>
                  )}
                </div>
                {member.instagramHandle && (
                  <a
                    href={`https://www.instagram.com/${member.instagramHandle}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#1746B8] hover:text-[#172B55]"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>@{member.instagramHandle}</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY & STORIES PREVIEW */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Gallery Strip */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
                  Gallery
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#172B55]">
                  Every Moment Has a Meaning
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1746B8] hover:text-[#172B55] whitespace-nowrap"
              >
                <span>Open full gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {recentGallery.map((item) => (
                <Link
                  key={item.id}
                  to="/gallery"
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#C9DDF5] bg-[#E4F0FC]"
                >
                  <SafeImage
                    src={item.mediaUrl}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#172B55]/85 via-[#172B55]/30 to-transparent p-3.5 text-white">
                    <p className="text-xs font-medium text-[#C9DDF5]">{item.category}</p>
                    <p className="text-sm font-medium leading-tight mt-0.5 line-clamp-1">
                      {item.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Latest Stories */}
          <div className="pt-8 border-t border-[#E4F0FC]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
                  Stories & Blog
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#172B55]">
                  Stories That Stay With Us
                </h2>
              </div>
              <Link
                to="/stories"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1746B8] hover:text-[#172B55] whitespace-nowrap"
              >
                <span>Read all stories</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestStories.map((post) => (
                <Link
                  key={post.id}
                  to={`/stories/${post.slug}`}
                  className="group rounded-2xl border border-[#C9DDF5] bg-[#F7FAFE] overflow-hidden flex flex-col transition-all duration-200 hover:bg-white hover:shadow-sm"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#E4F0FC]">
                    <SafeImage
                      src={post.coverImageUrl}
                      alt={post.title}
                      fallbackTitle={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs text-[#172B55]/65">
                      <span className="text-[#1746B8] font-medium">{post.category}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h3 className="mt-2 font-editorial text-xl font-semibold text-[#172B55] group-hover:text-[#1746B8] transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#172B55]/75 line-clamp-2 flex-1">
                      {post.excerpt}
                    </p>
                    <p className="mt-4 text-xs font-medium text-[#172B55]/60">
                      By {post.author}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Closing Manifesto */}
          <div className="rounded-3xl bg-gingham-soft border border-[#C9DDF5] p-8 sm:p-12 text-center">
            <EndlessKnotIcon className="w-10 h-10 mx-auto text-[#1746B8]" />
            <p className="mt-4 font-editorial italic text-2xl sm:text-3xl text-[#172B55] text-balance">
              “Small Acts. Meaningful Connections. Lasting Impact.”
            </p>
            <p className="mt-3 text-sm text-[#172B55]/75 max-w-xl mx-auto">
              Dignity has no age. Kindness has no boundaries. Connection has no limits.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/join"
                className="rounded-xl bg-[#1746B8] px-6 py-3 text-sm font-semibold text-white hover:bg-[#172B55] transition-colors"
              >
                Join Our Movement
              </Link>
              <Link
                to="/global-messages"
                className="rounded-xl border border-[#C9DDF5] bg-white px-6 py-3 text-sm font-semibold text-[#1746B8] hover:bg-[#E4F0FC] transition-colors"
              >
                Leave a Global Message
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
