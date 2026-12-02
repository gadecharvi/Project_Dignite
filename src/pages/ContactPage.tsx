import React, { useState } from 'react';
import { ArrowUpRight, Instagram, Mail, Send } from 'lucide-react';
import { EndlessKnotIcon } from '../components/DigniteMark';

export const ContactPage: React.FC = () => {
  const [enquiryType, setEnquiryType] = useState('General');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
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
          message,
          website: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not send message.');
      setSuccess(
        data.message || 'Thank you for reaching out. The Project Dignité team has received your message.'
      );
      setName('');
      setEmail('');
      setMessage('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to submit enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="bg-gingham-subtle border-b border-[#C9DDF5] py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1746B8]">
            Contact Us
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#172B55] text-balance">
            Let’s Create Change Together.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#172B55]/80 max-w-2xl mx-auto">
            Reach out to Project Dignité for general questions, volunteering enquiries, or community collaborations.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F7FAFE]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-[#C9DDF5] bg-white p-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#E4F0FC] p-2.5 border border-[#C9DDF5]">
                  <EndlessKnotIcon className="w-6 h-6" color="#1746B8" />
                </div>
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
                    Project Dignité
                  </h2>
                  <p className="text-xs text-[#1746B8]">Dignity for Every Generation</p>
                </div>
              </div>
              <p className="text-sm text-[#172B55]/80 leading-relaxed">
                A youth-led community organisation dedicated to connecting generations, restoring dignity, and fostering inclusive community welfare.
              </p>

              <div className="pt-3 border-t border-[#E4F0FC] space-y-3 text-sm">
                <a
                  href="https://www.instagram.com/projectdignite_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-4 py-3 hover:bg-[#E4F0FC] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 font-medium text-[#172B55]">
                    <Instagram className="w-4 h-4 text-[#1746B8]" />
                    <span>@projectdignite_</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#1746B8]" />
                </a>

                <div className="rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-4 py-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1746B8]">
                    <Mail className="w-3.5 h-3.5" />
                    <span>Official Contact Email</span>
                  </div>
                  <p className="mt-1 text-xs text-[#172B55]/75">
                    Official email address to be added by the Project Dignité team. Please use the enquiry form or reach out on Instagram in the meantime.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#C9DDF5] bg-white p-7 space-y-3">
              <h3 className="font-editorial text-xl font-semibold text-[#172B55]">
                Connect with Our Co-Founders
              </h3>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="https://www.instagram.com/gadecharvi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2 text-xs font-medium text-[#172B55] hover:bg-[#E4F0FC]"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#1746B8]" />
                  <span>Charvi Gade (@gadecharvi)</span>
                </a>
                <a
                  href="https://www.instagram.com/haas1ni_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2 text-xs font-medium text-[#172B55] hover:bg-[#E4F0FC]"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#1746B8]" />
                  <span>Haasini (@haas1ni_)</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-[#C9DDF5] bg-white p-7 sm:p-10 shadow-xs">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#172B55]">
              Send an Enquiry
            </h2>
            <p className="mt-1.5 text-sm text-[#172B55]/75">
              Select the type of enquiry and write to our team directly.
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

              <div>
                <label className="text-xs font-semibold text-[#172B55] block mb-2">
                  Enquiry Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {['General', 'Volunteering', 'Collaboration'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEnquiryType(type)}
                      className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                        enquiryType === type
                          ? 'bg-[#1746B8] text-white'
                          : 'bg-[#F7FAFE] border border-[#C9DDF5] text-[#172B55] hover:bg-[#E4F0FC]'
                      }`}
                    >
                      {type} Enquiry
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-semibold text-[#172B55]">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#172B55] focus:border-[#1746B8] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs font-semibold text-[#172B55]">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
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
                <label htmlFor="contact-msg" className="text-xs font-semibold text-[#172B55]">
                  Message *
                </label>
                <textarea
                  id="contact-msg"
                  required
                  rows={5}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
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
                className="inline-flex items-center gap-2 rounded-xl bg-[#1746B8] px-6 py-3 text-sm font-semibold text-white hover:bg-[#172B55] transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
