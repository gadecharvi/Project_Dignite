import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DigniteLogoLockup, EndlessKnotIcon } from './DigniteMark';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/agenda', label: 'Our Agenda' },
  { to: '/team', label: 'Our Team' },
  { to: '/initiatives', label: 'Initiatives' },
  { to: '/global-messages', label: 'Global Messages' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/stories', label: 'Stories & Blog' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#C9DDF5] shadow-xs'
            : 'bg-[#F7FAFE]/95 backdrop-blur-sm border-b border-[#E4F0FC]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1746B8] rounded-lg"
            aria-label="Project Dignité Home"
          >
            <DigniteLogoLockup size="sm" variant="dark" />
          </Link>

          <nav
            className="hidden lg:flex items-center gap-4 xl:gap-5"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1746B8] ${
                    isActive
                      ? 'text-[#1746B8]'
                      : 'text-[#172B55]/80 hover:text-[#1746B8]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#1746B8]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/join"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#1746B8] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#172B55] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1746B8]"
            >
              Join Our Movement
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#C9DDF5] bg-white p-2 text-[#172B55] hover:bg-[#E4F0FC] transition-colors min-w-[44px] min-h-[44px]"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#172B55]/40 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 w-full max-w-xs bg-white shadow-xl border-l border-[#C9DDF5] flex flex-col"
              aria-label="Mobile Navigation"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-[#E4F0FC]">
                <DigniteLogoLockup size="sm" variant="dark" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg p-2 text-[#172B55] hover:bg-[#E4F0FC] min-w-[44px] min-h-[44px]"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#E4F0FC] text-[#1746B8]'
                          : 'text-[#172B55] hover:bg-[#F7FAFE]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>

              <div className="border-t border-[#E4F0FC] p-5 bg-[#F7FAFE]">
                <Link
                  to="/join"
                  className="flex w-full items-center justify-center rounded-xl bg-[#1746B8] px-4 py-3 text-sm font-semibold text-white hover:bg-[#172B55] transition-colors"
                >
                  Join Our Movement
                </Link>
                <div className="mt-3 flex items-center justify-center gap-2 text-xs text-[#172B55]/65">
                  <EndlessKnotIcon className="w-4 h-4" color="#1746B8" />
                  <span>Dignity for Every Generation.</span>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
