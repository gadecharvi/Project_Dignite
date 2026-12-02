import React, { useEffect, useState } from 'react';
import { Instagram, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EndlessKnotIcon, SafeImage } from '../components/DigniteMark';
import type { TeamMember } from '../types';

export const TeamPage: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    fetch('/api/team')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed to load team'))))
      .then((rows: TeamMember[]) => setMembers(rows))
      .catch(() => setError('Unable to load the team directory right now.'))
      .finally(() => setLoading(false));
  }, []);

  const leadership = members.filter((m) => m.tier === 'leadership');
  const core = members.filter((m) => m.tier === 'core');
  const additional = members.filter((m) => m.tier !== 'leadership' && m.tier !== 'core');

  const renderCard = (member: TeamMember) => {
    const initials = member.fullName
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return (
      <article
        key={member.id}
        className="group rounded-2xl border border-[#C9DDF5] bg-white p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
      >
        <div>
          <div className="flex items-start gap-4">
            {member.photoUrl ? (
              <SafeImage
                src={member.photoUrl}
                alt={member.fullName}
                className="w-16 h-16 rounded-2xl object-cover border border-[#C9DDF5] shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-gingham-soft border border-[#C9DDF5] flex items-center justify-center font-editorial text-xl font-semibold text-[#1746B8] shrink-0">
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <h3 className="font-editorial text-xl font-semibold text-[#172B55]">
                {member.fullName}
              </h3>
              {member.designation ? (
                <p className="mt-0.5 text-xs font-semibold text-[#1746B8]">
                  {member.designation}
                </p>
              ) : (
                <p className="mt-0.5 text-xs text-[#172B55]/55">Team Member</p>
              )}
            </div>
          </div>

          {member.intro && (
            <p className="mt-4 text-sm text-[#172B55]/80 leading-relaxed line-clamp-3">
              {member.intro}
            </p>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-[#E4F0FC] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedMember(member)}
            className="text-xs font-semibold text-[#1746B8] hover:text-[#172B55] transition-colors"
          >
            View profile
          </button>

          {member.instagramHandle && (
            <a
              href={`https://www.instagram.com/${member.instagramHandle}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#172B55]/70 hover:text-[#1746B8] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@{member.instagramHandle}</span>
            </a>
          )}
        </div>
      </article>
    );
  };

  return (
    <div>
      <section className="bg-gingham-subtle border-b border-[#C9DDF5] py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1746B8]">
            Our Team
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#172B55] text-balance">
            The People Behind the Purpose.
          </h1>
          <p className="mt-3 font-editorial italic text-xl text-[#1746B8]">
            “Different strengths. One shared vision.”
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#172B55]/80 max-w-2xl mx-auto">
            Project Dignité is powered by young leaders, organisers, storytellers, and volunteers united by compassion and shared accountability.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F7FAFE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-48 rounded-2xl border border-[#C9DDF5] bg-white animate-pulse"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-[#C9DDF5] bg-white p-8 text-center text-sm text-[#172B55]">
              {error}
            </div>
          ) : (
            <>
              {leadership.length > 0 && (
                <div>
                  <div className="pb-4 border-b border-[#C9DDF5] mb-7">
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#172B55]">
                      Founders & Leadership
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {leadership.map(renderCard)}
                  </div>
                </div>
              )}

              {core.length > 0 && (
                <div>
                  <div className="pb-4 border-b border-[#C9DDF5] mb-7">
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#172B55]">
                      Core Team
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {core.map(renderCard)}
                  </div>
                </div>
              )}

              {additional.length > 0 && (
                <div>
                  <div className="pb-4 border-b border-[#C9DDF5] mb-7">
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#172B55]">
                      Team Members
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {additional.map(renderCard)}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#172B55]/45 backdrop-blur-xs"
              onClick={() => setSelectedMember(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-lg rounded-3xl border border-[#C9DDF5] bg-white p-7 shadow-xl"
              role="dialog"
              aria-modal="true"
              aria-label={selectedMember.fullName}
            >
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="absolute top-5 right-5 rounded-lg p-2 text-[#172B55]/70 hover:bg-[#E4F0FC] hover:text-[#172B55]"
                aria-label="Close member profile"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4">
                {selectedMember.photoUrl ? (
                  <SafeImage
                    src={selectedMember.photoUrl}
                    alt={selectedMember.fullName}
                    className="w-20 h-20 rounded-2xl object-cover border border-[#C9DDF5]"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-gingham-soft border border-[#C9DDF5] flex items-center justify-center">
                    <EndlessKnotIcon className="w-9 h-9" color="#1746B8" />
                  </div>
                )}
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#172B55]">
                    {selectedMember.fullName}
                  </h3>
                  {selectedMember.designation && (
                    <p className="mt-1 text-sm font-semibold text-[#1746B8]">
                      {selectedMember.designation}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {selectedMember.intro && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1746B8]">
                      Introduction
                    </h4>
                    <p className="mt-1.5 text-sm text-[#172B55]/85 leading-relaxed">
                      {selectedMember.intro}
                    </p>
                  </div>
                )}

                {selectedMember.responsibilities && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1746B8]">
                      Responsibilities
                    </h4>
                    <p className="mt-1.5 text-sm text-[#172B55]/85 leading-relaxed">
                      {selectedMember.responsibilities}
                    </p>
                  </div>
                )}

                {selectedMember.instagramHandle && (
                  <div className="pt-2">
                    <a
                      href={`https://www.instagram.com/${selectedMember.instagramHandle}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-4 py-2 text-xs font-semibold text-[#1746B8] hover:bg-[#E4F0FC]"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>@{selectedMember.instagramHandle}</span>
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
