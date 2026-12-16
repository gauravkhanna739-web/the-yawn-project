import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavItem {
  label: string;
  href: string;
  id: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'The Book', href: '#the-book', id: 'the-book' },
  { label: 'The Research', href: '#research', id: 'research' },
  { label: 'For Organisations', href: '#organisations', id: 'organisations' },
  { label: 'The Series', href: '#series', id: 'series' },
  { label: 'About the Author', href: '#author', id: 'author' },
  { label: 'Insights', href: '#insights', id: 'insights' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#07151D]/95 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF650D] whitespace-nowrap shrink-0"
          aria-label="THE YAWN SERIES Home"
        >
          <BrandLogo variant="light" compact />
        </a>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 2xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-2 text-[13px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF650D] ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#F04B0A] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#the-book"
            className="hidden sm:inline-flex items-center justify-center bg-orange-brand-gradient px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white shadow-sm hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF650D]"
          >
            Explore the Book
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center h-11 w-11 text-white hover:text-[#FF650D] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF650D]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#07151D] border-t border-white/10 px-6 py-6 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`py-3.5 text-base font-medium flex items-center justify-between transition-colors ${
                    isActive ? 'text-[#FF650D]' : 'text-white/85 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-6 bg-[#F04B0A]" />}
                </a>
              );
            })}
          </nav>
          <div className="mt-6 pt-4 border-t border-white/10">
            <a
              href="#the-book"
              onClick={handleLinkClick}
              className="w-full inline-flex items-center justify-center bg-orange-brand-gradient px-6 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-white"
            >
              Explore the Book
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
