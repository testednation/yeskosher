import type { PageId } from '../types';
import { BrandMark } from './EditorialMedia';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="bg-[#181A20] text-[#FAF9F6] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-14 border-b border-white/12">
          {/* Organization identity column */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 text-left cursor-pointer group"
            >
              <BrandMark className="w-11 h-11 p-0.5 shrink-0" />
              <span className="font-serif text-lg font-semibold tracking-wide text-white group-hover:text-[#E5D7BC] transition-colors">
                YES KOSHER FRIENDSHIP
              </span>
            </button>
            <p className="mt-4 font-serif italic text-lg text-[#E5D7BC]">
              Opportunity. Culture. Community.
            </p>
            <p className="mt-4 text-sm text-[#D1D5DD] leading-relaxed max-w-md tracking-[0.01em]">
              A mobile, community-based charitable organization serving Metropolitan Edmonton through
              practical support, learning, creativity, and cultural connection.
            </p>
            <div className="mt-6 text-xs text-[#A3AAB8] space-y-1.5 tracking-[0.01em]">
              <p>Federally Incorporated · Registered Canadian Charity</p>
              <p>Edmonton, Alberta, Canada · Service Area: Metropolitan Edmonton</p>
            </div>
          </div>

          {/* Explore column */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#A3AAB8] uppercase">
              Organization & Programs
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E5E7EB]">
              {(
                [
                  ['home', 'Home'],
                  ['about', 'About Us'],
                  ['services', 'Our Services'],
                  ['learning', 'Learning & Workshops'],
                  ['projects', 'Projects & Opportunities'],
                  ['micro-grants', 'Community Micro-Grants'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="hover:text-white underline-offset-4 hover:underline cursor-pointer text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Support column */}
          <div className="lg:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#A3AAB8] uppercase">
              Connect & Participate
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E5E7EB]">
              {(
                [
                  ['news', 'News & Events'],
                  ['get-involved', 'Get Involved'],
                  ['support', 'Support Our Work'],
                  ['contact', 'Contact Us'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="hover:text-white underline-offset-4 hover:underline cursor-pointer text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-xs text-[#A3AAB8] leading-relaxed">
                Accessible venues · Special focus on women & girls · Disability-inclusive community spaces.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('support')}
                className="mt-4 px-5 py-2.5 rounded-md bg-white text-[#181A20] text-sm font-semibold hover:bg-[#EBF0F7] cursor-pointer min-h-[42px]"
              >
                Support Our Work
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#9AA2B1]">
          <p>© {new Date().getFullYear()} YES KOSHER FRIENDSHIP. All rights reserved.</p>
          <p>Edmonton, Alberta, Canada · Opportunity. Culture. Community.</p>
        </div>
      </div>
    </footer>
  );
}
