import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, ShieldCheck } from 'lucide-react';
import { DigniteLogoLockup, EndlessKnotIcon } from './DigniteMark';

const REGISTRATION_FORM_URL = 'https://forms.gle/tY4TkJSYFRbp1TiL6';
const INSTAGRAM_URL = 'https://www.instagram.com/projectdignite_/';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#C9DDF5] bg-white text-[#172B55]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block">
              <DigniteLogoLockup size="md" variant="dark" />
            </Link>
            <p className="font-editorial text-lg text-[#1746B8]">
              Dignity for Every Generation.
            </p>
            <p className="text-sm text-[#172B55]/75 leading-relaxed max-w-md">
              A youth-led community service movement bringing generations together through kindness, service, empowerment, and meaningful human connection. Rise Together, Impact Together.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2 text-xs font-medium text-[#172B55] hover:bg-[#E4F0FC] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#1746B8]" />
                <span>@projectdignite_</span>
              </a>
              <a
                href={REGISTRATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1746B8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#172B55] transition-colors"
              >
                <span>Volunteer Registration</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1746B8]">
              The Movement
            </h3>
            <ul className="space-y-2 text-sm text-[#172B55]/80">
              <li>
                <Link to="/about" className="hover:text-[#1746B8] transition-colors">
                  About Dignité
                </Link>
              </li>
              <li>
                <Link to="/agenda" className="hover:text-[#1746B8] transition-colors">
                  Our Agenda
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-[#1746B8] transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/initiatives" className="hover:text-[#1746B8] transition-colors">
                  Initiatives
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1746B8]">
              Community & Voices
            </h3>
            <ul className="space-y-2 text-sm text-[#172B55]/80">
              <li>
                <Link to="/global-messages" className="hover:text-[#1746B8] transition-colors">
                  Global Messages — A World of Voices
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#1746B8] transition-colors">
                  Gallery — Moments That Matter
                </Link>
              </li>
              <li>
                <Link to="/stories" className="hover:text-[#1746B8] transition-colors">
                  Stories & Blog
                </Link>
              </li>
              <li>
                <Link to="/join" className="hover:text-[#1746B8] transition-colors">
                  Join Our Movement
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#1746B8] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E4F0FC] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#172B55]/65">
          <div className="flex items-center gap-2">
            <EndlessKnotIcon className="w-4 h-4" color="#1746B8" />
            <span>
              © {new Date().getFullYear()} Project Dignité. Dignity has no age. Kindness has no boundaries.
            </span>
          </div>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-[#172B55]/60 hover:text-[#1746B8] transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Team Admin Portal</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};
