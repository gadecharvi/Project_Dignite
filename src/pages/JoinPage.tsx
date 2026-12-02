import React, { useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { EndlessKnotIcon } from '../components/DigniteMark';

const REGISTRATION_FORM_URL = 'https://forms.gle/tY4TkJSYFRbp1TiL6';

const PARTICIPATION_PATHWAYS = [
  {
    title: 'Volunteer Registration',
    description:
      'Participate directly in community visits, intergenerational gatherings, literacy support, and health equity awareness drives.',
  },
  {
    title: 'General Membership',
    description:
      'Join the wider Project Dignité community to stay involved in seasonal initiatives, discussions, and youth-led campaigns.',
  },
  {
    title: 'Collaboration Opportunities',
    description:
      'Partner with us on co-hosted workshops, awareness drives, or creative community storytelling projects.',
  },
  {
    title: 'Institutional Partnerships',
    description:
      'Schools, colleges, senior residences, and local non-profits collaborating to connect generations safely and meaningfully.',
  },
  {
    title: 'Community Participation',
    description:
      'Families, neighbours, and local elders welcoming youth volunteers and sharing stories at community tables.',
  },
  {
    title: 'Support & Sponsorship',
    description:
      'Ethical resource partnerships and material support for care drives, learning kits, and community events.',
  },
];

export const JoinPage: React.FC = () => {
  const [enquiryType, setEnquiryType] = useState('Volunteering');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enquiryType,
          name,
          email,
          organization,
          message,
          website: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Submission failed.');
      setSuccess(
        data.message ||
          'Thank you for your interest in joining Project Dignité. Our team has recorded your enquiry.'
      );
      setName('');
      setEmail('');
      setOrganization('');
      setMessage('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="bg-gingham-subtle border-b border-[#C9DDF5] py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1746B8]">
            Join the Movement
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#172B55] text-balance">
            Be Part of Something Meaningful.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#172B55]/80 max-w-2xl mx-auto leading-relaxed">
            Change begins when individuals choose to care. Join Dignité in building a more compassionate, connected and inclusive community.
          </p>

          <div className="mt-8 inline-flex flex-col items-center gap-3 rounded-3xl border border-[#C9DDF5] bg-white p-6 sm:p-8 shadow-xs">
            <EndlessKnotIcon className="w-9 h-9" color="#1746B8" />
            <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
              Official Volunteer & Member Registration
            </h2>
            <p className="text-xs sm:text-sm text-[#172B55]/75 max-w-md">
              Complete our official Google registration form to volunteer or sign up as part of the Project Dignité community.
            </p>
            <a
              href={REGISTRATION_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-xl bg-[#1746B8] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#172B55] transition-colors"
            >
              <span>Open Official Registration Form</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-[#E4F0FC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
              Ways to Participate
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#172B55]">
              How You Can Contribute
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTICIPATION_PATHWAYS.map((pathway) => (
              <div
                key={pathway.title}
                className="rounded-2xl border border-[#C9DDF5] bg-[#F7FAFE] p-6"
              >
                <h3 className="font-editorial text-xl font-semibold text-[#172B55]">
                  {pathway.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#172B55]/80 leading-relaxed">
                  {pathway.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F7FAFE]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#C9DDF5] bg-white p-7 sm:p-10 shadow-xs">
            <h2 className="font-editorial text-3xl font-semibold text-[#172B55]">
              Partnership, Membership & Support Enquiry
            </h2>
            <p className="mt-2 text-sm text-[#172B55]/75">
              Interested in institutional collaboration, sponsorship, or general membership? Send an enquiry directly to our team below.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="join-type" className="text-xs font-semibold text-[#172B55]">
                    Enquiry Type
                  </label>
                  <select
                    id="join-type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#172B55] focus:border-[#1746B8] focus:bg-white focus:outline-none"
                  >
                    <option value="Volunteering">Volunteer Registration Enquiry</option>
                    <option value="General Membership">General Membership Enquiry</option>
                    <option value="Collaboration">Collaboration Opportunity</option>
                    <option value="Institutional Partnership">Institutional Partnership</option>
                    <option value="Support & Sponsorship">Support & Sponsorship</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="join-org" className="text-xs font-semibold text-[#172B55]">
                    School / Organisation (optional)
                  </label>
                  <input
                    id="join-org"
                    type="text"
                    maxLength={120}
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Institution or community group"
                    className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#172B55] focus:border-[#1746B8] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="join-name" className="text-xs font-semibold text-[#172B55]">
                    Full Name *
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#172B55] focus:border-[#1746B8] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="join-email" className="text-xs font-semibold text-[#172B55]">
                    Email Address *
                  </label>
                  <input
                    id="join-email"
                    type="email"
                    required
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#172B55] focus:border-[#1746B8] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="join-msg" className="text-xs font-semibold text-[#172B55]">
                  How would you like to get involved? *
                </label>
                <textarea
                  id="join-msg"
                  required
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your interests, community, or partnership idea..."
                  className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#172B55] focus:border-[#1746B8] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                  {error}
                </div>
              )}
              {success && (
                <div className="rounded-xl border border-[#C9DDF5] bg-[#E4F0FC] px-4 py-3 text-xs font-medium text-[#172B55]">
                  {success}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1746B8] px-6 py-3 text-sm font-semibold text-white hover:bg-[#172B55] transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending...' : 'Submit Enquiry'}</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
