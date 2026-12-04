import { useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { SITE_IMAGES, WORKSHOPS } from '../data/siteContent';
import type { PageId, WorkshopItem } from '../types';
import { SafePhoto } from '../components/EditorialMedia';
import { PageBanner } from '../components/PageBanner';

interface LearningWorkshopsPageProps {
  onNavigate: (page: PageId) => void;
}

const CATEGORIES = [
  'All',
  'Heritage & Archives',
  'Kosher Culinary Arts',
  'Youth J-HARTS',
  'Arts & Creativity',
  'Intergenerational',
] as const;

export function LearningWorkshopsPage({ onNavigate }: LearningWorkshopsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeWorkshop, setActiveWorkshop] = useState<WorkshopItem | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [rsvpAccess, setRsvpAccess] = useState('');
  const [submittedWorkshops, setSubmittedWorkshops] = useState<Record<string, boolean>>({});

  const filtered =
    selectedCategory === 'All'
      ? WORKSHOPS
      : WORKSHOPS.filter((w) => w.category === selectedCategory);

  const handleRsvpSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activeWorkshop || !rsvpName.trim() || !rsvpEmail.trim()) return;
    setSubmittedWorkshops((prev) => ({ ...prev, [activeWorkshop.id]: true }));
    setRsvpName('');
    setRsvpEmail('');
    setRsvpAccess('');
  };

  return (
    <div>
      <PageBanner
        kicker="Learning & Workshops"
        title="Where Curiosity, Creativity and Heritage Meet"
        subtitle="Hands-on learning circles, kosher culinary demonstrations, archive workshops, and inclusive arts studios brought to accessible community venues across Metropolitan Edmonton."
        meta="Barrier-Free Spaces · Adaptive Materials Provided · Women, Girls, Youth, Seniors & All Ages Welcome"
      />

      {/* Editorial Feature Introduction */}
      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <SafePhoto
                src={SITE_IMAGES.youthArts}
                alt="Teenage girls and youth painting watercolor botanical and geometric heritage patterns together with a mentor in a bright accessible studio."
                aspectClass="aspect-[4/3]"
                className="rounded-lg border border-[#181A20]/10"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#181A20] leading-tight">
                Accessible Learning for Every Generation
              </h2>
              <p className="text-base text-[#3E434E] leading-[1.8]">
                Every workshop we host is designed from the outset for inclusion. We choose
                step-free Edmonton venues, provide adaptive crafting and kitchen tools, offer
                large-print and plain-language learning sheets, and ensure cost never keeps a
                participant from attending.
              </p>
              <p className="text-base text-[#3E434E] leading-[1.8]">
                Our sessions celebrate the richness of Mizrahi, Sephardi, and Ashkenazi art,
                history, literature, and culinary life while creating genuine friendship across
                generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Workshop Directory */}
      <section className="bg-white border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#181A20]/10">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-[#1D3E6E]">
                Workshop Series
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#181A20]">
                Current & Seasonal Offerings
              </h2>
            </div>

            {/* Interactive filter controls (segmented tabs allowed per design guidelines) */}
            <div
              role="tablist"
              aria-label="Filter workshops by category"
              className="flex flex-wrap gap-1.5 bg-[#F2EFE9] p-1.5 rounded-lg"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium cursor-pointer whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white text-[#1D3E6E] shadow-xs'
                        : 'text-[#3E434E] hover:text-[#181A20]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((workshop) => {
              const registered = submittedWorkshops[workshop.id];
              return (
                <article
                  key={workshop.id}
                  className="bg-[#FAF9F6] border border-[#181A20]/10 rounded-lg p-7 flex flex-col"
                >
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#646A76]">
                    <span className="font-medium text-[#8C6829]">{workshop.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{workshop.schedule}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#181A20] leading-snug">
                    {workshop.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-[#1D3E6E]">{workshop.format}</p>

                  <p className="mt-4 text-sm text-[#3E434E] leading-relaxed flex-1">
                    {workshop.description}
                  </p>

                  <dl className="mt-6 pt-4 border-t border-[#181A20]/10 space-y-2 text-xs text-[#3E434E]">
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[#181A20] shrink-0">Participants:</dt>
                      <dd>{workshop.audience}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[#181A20] shrink-0">Accessibility:</dt>
                      <dd>{workshop.accessibility}</dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    {registered ? (
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#3C5242]">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Interest registered — we will share upcoming dates</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveWorkshop(workshop)}
                        className="px-4 py-2.5 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] cursor-pointer min-h-[42px]"
                      >
                        Register Interest
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Suggest a Workshop Callout */}
          <div className="mt-14 pt-10 border-t border-[#181A20]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#181A20]">
                Want to facilitate a skill or host a workshop in your neighbourhood?
              </h3>
              <p className="mt-1.5 text-sm text-[#3E434E]">
                We welcome local artists, cooks, archivists, and accessible venue partners across
                Metropolitan Edmonton.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('get-involved')}
              className="px-5 py-3 rounded-md border border-[#1D3E6E] text-[#1D3E6E] text-sm font-semibold hover:bg-[#EBF0F7] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Partner or Facilitate With Us
            </button>
          </div>
        </div>
      </section>

      {/* Workshop Registration Dialog */}
      {activeWorkshop && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="workshop-modal-title"
          className="fixed inset-0 z-50 bg-[#181A20]/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#181A20]/15 rounded-lg max-w-lg w-full p-6 sm:p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#8C6829]">
                  Workshop Interest Form
                </p>
                <h3
                  id="workshop-modal-title"
                  className="mt-1 font-serif text-2xl font-medium text-[#181A20]"
                >
                  {activeWorkshop.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveWorkshop(null)}
                aria-label="Close registration form"
                className="w-9 h-9 rounded-md flex items-center justify-center text-[#646A76] hover:bg-[#F2EFE9] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {submittedWorkshops[activeWorkshop.id] ? (
              <div className="mt-6 py-6 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#3C5242] mx-auto" aria-hidden="true" />
                <p className="font-serif text-xl text-[#181A20]">Thank you for registering your interest.</p>
                <p className="text-sm text-[#3E434E] leading-relaxed">
                  Our Edmonton program team has noted your interest and any accessibility needs, and
                  will send upcoming Metropolitan Edmonton venue dates soon.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveWorkshop(null)}
                  className="mt-2 px-5 py-2.5 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] cursor-pointer"
                >
                  Return to Workshops
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="ws-name" className="block text-sm font-medium text-[#181A20]">
                    Full Name
                  </label>
                  <input
                    id="ws-name"
                    type="text"
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                  />
                </div>
                <div>
                  <label htmlFor="ws-email" className="block text-sm font-medium text-[#181A20]">
                    Email Address
                  </label>
                  <input
                    id="ws-email"
                    type="email"
                    required
                    value={rsvpEmail}
                    onChange={(e) => setRsvpEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                  />
                </div>
                <div>
                  <label htmlFor="ws-access" className="block text-sm font-medium text-[#181A20]">
                    Accessibility or Accommodation Notes (Optional)
                  </label>
                  <textarea
                    id="ws-access"
                    rows={3}
                    value={rsvpAccess}
                    onChange={(e) => setRsvpAccess(e.target.value)}
                    placeholder="Let us know how we can make this space comfortable and accessible for you (e.g., wheelchair space, large print, sensory needs)."
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                  />
                </div>
                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveWorkshop(null)}
                    className="px-4 py-2.5 rounded-md border border-[#181A20]/20 text-sm font-medium text-[#3E434E] hover:bg-[#F2EFE9] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] cursor-pointer"
                  >
                    Submit Interest
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
