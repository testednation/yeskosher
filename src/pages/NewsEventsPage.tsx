import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/siteContent';
import type { NewsArticle, PageId } from '../types';
import { SafePhoto } from '../components/EditorialMedia';
import { PageBanner } from '../components/PageBanner';

interface NewsEventsPageProps {
  onNavigate: (page: PageId) => void;
}

const FILTERS = ['All', 'Announcement', 'Upcoming Event', 'Cultural Heritage'] as const;

export function NewsEventsPage({ onNavigate }: NewsEventsPageProps) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const visibleArticles =
    filter === 'All' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((a) => a.category === filter);

  if (selectedArticle) {
    return (
      <article className="bg-[#FAF9F6]">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <button
            type="button"
            onClick={() => setSelectedArticle(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D3E6E] hover:text-[#132A4D] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to News & Events</span>
          </button>

          <div className="mt-8 flex flex-wrap items-center gap-x-2 text-xs text-[#646A76]">
            <span className="font-semibold text-[#8C6829]">{selectedArticle.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{selectedArticle.date}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedArticle.location}</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#181A20] leading-tight">
            {selectedArticle.title}
          </h1>

          <p className="mt-5 text-lg text-[#3E434E] leading-relaxed">{selectedArticle.summary}</p>

          {selectedArticle.photo && (
            <div className="mt-8">
              <SafePhoto
                src={selectedArticle.photo}
                alt={selectedArticle.photoAlt || selectedArticle.title}
                aspectClass="aspect-[16/10]"
                className="rounded-lg border border-[#181A20]/10"
              />
            </div>
          )}

          <div className="mt-10 pt-8 border-t border-[#181A20]/12 space-y-5 text-base sm:text-[17px] text-[#3E434E] leading-[1.85]">
            {selectedArticle.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#181A20]/12 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('get-involved')}
              className="px-5 py-2.5 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] cursor-pointer"
            >
              Get Involved
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 rounded-md border border-[#181A20]/20 text-[#181A20] text-sm font-semibold hover:bg-white cursor-pointer"
            >
              Contact Our Team
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div>
      <PageBanner
        kicker="News & Events"
        title="Announcements, Gatherings and Community Updates"
        subtitle="Stay connected with mobile workshops, seasonal Kosher Box packing days, heritage calls, and organizational updates across Metropolitan Edmonton."
        meta="Metropolitan Edmonton · Accessible Community Gatherings · Open to All"
      />

      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 border-b border-[#181A20]/10">
            <p className="text-sm text-[#646A76]">
              Showing <span className="font-semibold text-[#181A20] tabular-nums">{visibleArticles.length}</span>{' '}
              community {visibleArticles.length === 1 ? 'update' : 'updates'}
            </p>

            <div
              role="tablist"
              aria-label="Filter news and events"
              className="flex flex-wrap gap-1.5 bg-[#F2EFE9] p-1.5 rounded-lg"
            >
              {FILTERS.map((item) => {
                const active = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item)}
                    className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium cursor-pointer whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white text-[#1D3E6E] shadow-xs'
                        : 'text-[#3E434E] hover:text-[#181A20]'
                    }`}
                  >
                    {item === 'All' ? 'All Updates' : `${item}s`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-[#181A20]/10 rounded-lg overflow-hidden flex flex-col hover:border-[#1D3E6E]/40 transition-colors"
              >
                {article.photo && (
                  <SafePhoto
                    src={article.photo}
                    alt={article.photoAlt || article.title}
                    aspectClass="aspect-[16/10]"
                  />
                )}
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#646A76]">
                    <span className="font-semibold text-[#8C6829]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.location}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-2xl font-medium text-[#181A20] leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#3E434E] leading-relaxed flex-1">
                    {article.summary}
                  </p>
                  <div className="mt-6 pt-4 border-t border-[#181A20]/8">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedArticle(article);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D3E6E] hover:text-[#132A4D] cursor-pointer"
                    >
                      <span>Read full update</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
