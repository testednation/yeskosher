import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { MAIN_NAV_ITEMS } from '../data/siteContent';
import type { PageId } from '../types';
import { BrandMark } from './EditorialMedia';

interface SiteHeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const COMPACT_PRIMARY_IDS: PageId[] = ['home', 'about', 'services', 'news', 'get-involved', 'contact'];
const PROGRAM_SUB_ITEMS: { id: PageId; label: string; note: string }[] = [
  { id: 'learning', label: 'Learning & Workshops', note: 'Creative, culinary and heritage sessions' },
  { id: 'projects', label: 'Projects & Opportunities', note: 'Training, skills and employment pathways' },
  { id: 'micro-grants', label: 'Community Micro-Grants', note: 'Helping local ideas take root' },
];

export function SiteHeader({ currentPage, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isProgramSubActive = PROGRAM_SUB_ITEMS.some((item) => item.id === currentPage);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setProgramsOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProgramsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    setProgramsOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#181A20]/10">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:bg-[#1D3E6E] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand Logo & Single-Line Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 text-left shrink-0 whitespace-nowrap group cursor-pointer"
          aria-label="YES KOSHER FRIENDSHIP — Return to Home"
        >
          <BrandMark className="w-10 h-10 shrink-0 border border-[#181A20]/10" />
          <span className="font-serif text-[15px] sm:text-base font-semibold tracking-tight text-[#181A20] group-hover:text-[#1D3E6E] transition-colors whitespace-nowrap">
            YES KOSHER FRIENDSHIP
          </span>
        </button>

        {/* Zone 2A: Full 9-item navigation on wide desktop (>= 1360px) */}
        <nav
          aria-label="Main navigation"
          className="hidden min-[1360px]:flex items-center gap-4 text-[13px] font-medium text-[#3E434E]"
        >
          {MAIN_NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#1D3E6E] font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#1D3E6E]'
                    : 'hover:text-[#181A20] after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#1D3E6E] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 2B: Clean single-line laptop desktop navigation (1024px - 1359px) */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex min-[1360px]:hidden items-center gap-5 text-[13.5px] font-medium text-[#3E434E]"
        >
          {COMPACT_PRIMARY_IDS.slice(0, 3).map((id) => {
            const item = MAIN_NAV_ITEMS.find((n) => n.id === id)!;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#1D3E6E] font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#1D3E6E]'
                    : 'hover:text-[#181A20]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {/* Programs & Initiatives dropdown for medium desktop widths */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setProgramsOpen((prev) => !prev)}
              aria-expanded={programsOpen}
              aria-haspopup="menu"
              className={`flex items-center gap-1 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isProgramSubActive ? 'text-[#1D3E6E] font-semibold' : 'hover:text-[#181A20]'
              }`}
            >
              <span>Programs</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${programsOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {programsOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-72 bg-white border border-[#181A20]/12 shadow-lg rounded-lg py-2 z-50"
              >
                {PROGRAM_SUB_ITEMS.map((sub) => {
                  const active = currentPage === sub.id;
                  return (
                    <button
                      key={sub.id}
                      role="menuitem"
                      type="button"
                      onClick={() => handleLinkClick(sub.id)}
                      className={`w-full text-left px-4 py-2.5 cursor-pointer transition-colors ${
                        active ? 'bg-[#EBF0F7] text-[#1D3E6E]' : 'hover:bg-[#FAF9F6] text-[#181A20]'
                      }`}
                    >
                      <span className="block text-sm font-medium">{sub.label}</span>
                      <span className="block text-xs text-[#646A76] mt-0.5">{sub.note}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {COMPACT_PRIMARY_IDS.slice(3).map((id) => {
            const item = MAIN_NAV_ITEMS.find((n) => n.id === id)!;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#1D3E6E] font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#1D3E6E]'
                    : 'hover:text-[#181A20]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Support Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('support')}
            aria-current={currentPage === 'support' ? 'page' : undefined}
            className={`px-3.5 sm:px-4 py-2 rounded-md text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[40px] ${
              currentPage === 'support'
                ? 'bg-[#132A4D] text-white'
                : 'bg-[#1D3E6E] text-white hover:bg-[#132A4D]'
            }`}
          >
            Support Our Work
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#181A20]/15 text-[#181A20] hover:bg-[#F2EFE9] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Navigation Menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation-panel"
          className="lg:hidden bg-[#FAF9F6] border-t border-[#181A20]/10 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <nav aria-label="Mobile navigation" className="px-4 py-4 flex flex-col divide-y divide-[#181A20]/8">
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left py-3 px-2 text-base min-h-[44px] cursor-pointer transition-colors ${
                    isActive ? 'text-[#1D3E6E] font-semibold' : 'text-[#181A20] hover:text-[#1D3E6E]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 mt-2">
              <button
                type="button"
                onClick={() => handleLinkClick('support')}
                className="w-full py-3 px-4 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] min-h-[44px] cursor-pointer"
              >
                Support Our Work
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
