import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { EASE_EDITORIAL } from './Motion';
import { withBase } from '../utils/url';

export type PageKey = 'home' | 'technology' | 'products' | 'esg' | 'investors';

interface NavItem {
  key: PageKey;
  index: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { key: 'home', index: '01', label: 'Home', href: withBase('/') },
  { key: 'technology', index: '02', label: 'Technology & Projects', href: withBase('/technology/') },
  { key: 'products', index: '03', label: 'Our Products', href: withBase('/products/') },
  { key: 'esg', index: '04', label: 'ESG & Impact', href: withBase('/esg/') },
  { key: 'investors', index: '05', label: 'Investors & Partners', href: withBase('/investors/') },
];

interface LayoutProps {
  activePage: PageKey;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ activePage, children }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentIndex = NAV_ITEMS.findIndex((item) => item.key === activePage);
  const nextPage =
    currentIndex >= 0 && currentIndex < NAV_ITEMS.length - 1
      ? NAV_ITEMS[currentIndex + 1]
      : null;

  return (
    <>
      <header
        className={`nav fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${
          scrolled
            ? 'border-b border-[#042141]/12 bg-white/96 shadow-[0_8px_28px_rgba(4,33,65,0.06)] backdrop-blur-md'
            : 'border-b border-[#042141]/10 bg-white/95 backdrop-blur-md'
        }`}
      >
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>

        <div className="wrap flex h-[76px] items-center justify-between gap-3">
          <a
            href={withBase('/')}
            className="inline-flex min-h-[44px] shrink-0 items-center transition-transform duration-200 hover:scale-[1.03]"
            aria-label="OryxSAF Energy Home"
          >
            <img
              src={withBase('/images/brand/oryxsaf-logo-color.png')}
              alt="OryxSAF Energy"
              className="h-8 w-auto object-contain sm:h-11 lg:h-11"
            />
          </a>

          <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = item.key === activePage;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link inline-flex min-h-[44px] items-center whitespace-nowrap px-2 text-[13px] font-medium tracking-[-0.01em] transition-colors xl:px-3.5 xl:text-[14px] ${
                    isActive
                      ? 'text-[#042141]'
                      : 'text-[#455568] hover:text-[#042141]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a href={withBase('/investors/#inquiry')} className="btn-primary hidden sm:inline-flex">
              <span>Partner With Us</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#042141]/20 text-[#042141] transition-colors hover:bg-[#042141]/5 lg:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
              className="overflow-hidden border-t border-[#042141]/12 bg-white lg:hidden"
            >
              <div className="wrap flex flex-col py-4">
                {NAV_ITEMS.map((item) => {
                  const isActive = item.key === activePage;
                  return (
                    <a
                      key={item.key}
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex min-h-[48px] items-center justify-between border-b border-[#042141]/10 text-[15px] font-medium ${
                        isActive ? 'text-[#042141]' : 'text-[#455568]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-2 w-2 rounded-full bg-[#CA9238]" />}
                    </a>
                  );
                })}
                <a href={withBase('/investors/#inquiry')} className="btn-primary mt-4 w-full">
                  <span>Partner With Us</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content">{children}</main>

      {/* Single-screen institutional closing footer: clean surface, zero wallpaper grid */}
      <footer className="closing flex min-h-[100svh] flex-col justify-between bg-[#021329] py-16 text-white lg:h-[100vh] lg:py-20">
        <div className="wrap flex h-full flex-col justify-between gap-10">
          {/* Top Closing Callout & Key Metrics (Top-Aligned 6/6 Split) */}
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pr-8">
              <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl">
                Ready to build clean aviation infrastructure?
              </h2>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a href={withBase('/investors/#inquiry')} className="btn-primary">
                  <span>Partner With Us</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {nextPage && (
                  <a href={nextPage.href} className="btn-secondary">
                    <span>Read {nextPage.label}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 lg:col-span-6">
              <div>
                <p className="font-mono text-2xl font-semibold text-white tabular-nums">
                  10,000 BPD
                </p>
                <p className="mt-1 text-[16px] text-white/80">Conceptual PBtL plant capacity</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-[#72C96F] tabular-nums">
                  Up to 100%
                </p>
                <p className="mt-1 text-[16px] text-white/80">Lifecycle GHG reduction target</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-white tabular-nums">
                  ASTM D7566
                </p>
                <p className="mt-1 text-[16px] text-white/80">Zero-modification drop-in SAF</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-[#DAA752] tabular-nums">
                  ReFuelEU
                </p>
                <p className="mt-1 text-[16px] text-white/80">Synthetic e-SAF mandate aligned</p>
              </div>
            </div>
          </div>

          {/* Middle Directory (Top-Aligned 6/6 Split) */}
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pr-8">
              <p className="text-[16px] leading-relaxed text-white/85">
                OryxSAF Energy (Pty) Ltd is a Namibian Power-and-Biomass-to-Liquid (PBtL) clean
                fuels developer transforming biogenic carbon and coastal green hydrogen into
                drop-in sustainable aviation fuel for global markets.
              </p>
              <a
                href={withBase('/')}
                className="mt-5 inline-flex min-h-[44px] items-center rounded-sm bg-white px-4 py-2.5"
                aria-label="OryxSAF Energy Home"
              >
                <img
                  src={withBase('/images/brand/oryxsaf-logo-color.png')}
                  alt="OryxSAF Energy"
                  className="h-9 w-auto object-contain"
                />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-6 lg:col-span-6">
              <div>
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#DAA752]">
                  Site Pages
                </p>
                <ul className="mt-2 flex flex-col">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.key}>
                      <a
                        href={item.href}
                        className={`inline-flex min-h-[44px] items-center text-[15px] transition-colors ${
                          item.key === activePage
                            ? 'font-semibold text-[#DAA752]'
                            : 'text-white/85 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#DAA752]">
                  Corridor &amp; Standards
                </p>
                <ul className="mt-4 space-y-2.5 text-[15px] text-white/85">
                  <li>Walvis Bay Coastal Corridor, Namibia</li>
                  <li>Equator Principles (EP4)</li>
                  <li>IFC Performance Standards</li>
                  <li>UN SDGs 7, 8, 13 &amp; 15</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Legal & One-Line Credits */}
          <div className="flex flex-col items-start justify-between gap-4 text-[13.5px] text-white/75 sm:flex-row sm:items-center">
            <p>
              Copyright © 2026 OryxSAF Energy (Pty) Ltd. All Rights Reserved. Photography: Namport,
              Wikimedia Commons, Unsplash &amp; OryxSAF Archive.
            </p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="inline-flex min-h-[44px] items-center text-white/85 transition-colors hover:text-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="inline-flex min-h-[44px] items-center text-white/85 transition-colors hover:text-white"
              >
                Terms of Use
              </button>
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#021329]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-sm border border-[#042141]/15 bg-white p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7D5615]">
                    Corporate Governance
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#042141]">
                    {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#455568] hover:bg-[#042141]/5 hover:text-[#042141]"
                  aria-label="Close legal dialog"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-4 text-[16px] leading-relaxed text-[#162638]">
                {legalModal === 'privacy'
                  ? 'OryxSAF Energy (Pty) Ltd handles corporate inquiries and institutional correspondence in strict accordance with applicable data protection standards. Information submitted via the Investor & Partner Portal is used solely to evaluate development partnerships, off-take arrangements, and project finance inquiries.'
                  : 'Information presented on this website describes the conceptual engineering frameworks, pre-feasibility targets, and commercial development strategy for OryxSAF Energy (Pty) Ltd and Project Oryx. Content is provided for informational purposes only and does not constitute an offer to sell or solicitation of securities.'}
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="btn-primary"
                >
                  Close Dialog
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
