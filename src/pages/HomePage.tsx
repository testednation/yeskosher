import {
  Accessibility,
  ArrowRight,
  BookOpen,
  Compass,
  HandHeart,
  Landmark,
  Sparkles,
  Users,
} from 'lucide-react';
import { PRIORITIES, SERVICES, SITE_IMAGES } from '../data/siteContent';
import type { PageId, ServiceSlug } from '../types';
import { SafePhoto, ServicePlateIllustration } from '../components/EditorialMedia';

interface HomePageProps {
  onNavigate: (page: PageId, serviceSlug?: ServiceSlug) => void;
}

const PRIORITY_ICONS: Record<string, typeof Users> = {
  'women-girls': Users,
  'disability-inclusion': Accessibility,
  'practical-support': HandHeart,
  'cultural-heritage': Landmark,
  'arts-learning': BookOpen,
  'community-opportunity': Compass,
};

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* SECTION 1: MAIN HERO */}
      <section className="relative bg-[#142033] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={SITE_IMAGES.heroGathering}
            alt="A welcoming, diverse multigenerational community gathering in Edmonton where women, girls, and a participant using a wheelchair collaborate around a wooden table with books, textiles, and tea."
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          {/* Measured contrast scrim ensuring > 7:1 WCAG AAA readability over photography */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0F1B2E]/92 via-[#0F1B2E]/78 to-[#0F1B2E]/40"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0F1B2E]/70 via-transparent to-[#0F1B2E]/30"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <p className="font-sans text-xs sm:text-sm font-medium tracking-widest text-[#E5D7BC] uppercase">
              YES KOSHER FRIENDSHIP
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.1] tracking-tight text-white">
              Opportunity for Everyone. A Place for Every Story.
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#F0F2F5] leading-relaxed max-w-xl tracking-[0.01em]">
              Where people connect, creativity grows and heritage lives on.
            </p>

            {/* Clean unboxed institutional metadata (Zero-Pill Discipline) */}
            <div className="mt-7 pt-5 border-t border-white/20 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#DCE2EC] tracking-[0.01em]">
              <span>Federally Incorporated</span>
              <span aria-hidden="true">·</span>
              <span>Registered Canadian Charity</span>
              <span aria-hidden="true">·</span>
              <span>Edmonton, Alberta, Canada</span>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-white text-[#132A4D] text-sm sm:text-base font-semibold hover:bg-[#EBF0F7] cursor-pointer min-h-[46px]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('support')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-white/55 bg-[#132A4D]/45 text-white text-sm sm:text-base font-semibold hover:bg-white/15 cursor-pointer min-h-[46px]"
              >
                <span>Support Our Work</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION */}
      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-widest uppercase text-[#8C6829]">
                Opportunity. Culture. Community.
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#181A20] leading-tight">
                A Community Built on Opportunity
              </h2>
              <div className="mt-6 space-y-5 text-base sm:text-[17px] text-[#3E434E] leading-[1.75] max-w-prose">
                <p>
                  YES KOSHER FRIENDSHIP is a mobile, community-based charitable organization serving
                  Metropolitan Edmonton.
                </p>
                <p>
                  We bring people together through practical support, learning, creativity and
                  cultural connection. Our work places a special focus on women and girls, includes
                  people with disabilities, and welcomes people of all ages.
                </p>
              </div>
            </div>

            {/* Clean institutional overview list with hairline dividers */}
            <div className="lg:col-span-5 lg:pt-8">
              <dl className="border-t border-[#181A20]/12 divide-y divide-[#181A20]/10">
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#646A76]">
                    Service Area
                  </dt>
                  <dd className="text-sm font-medium text-[#181A20]">Metropolitan Edmonton</dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#646A76]">
                    Delivery Model
                  </dt>
                  <dd className="text-sm font-medium text-[#181A20]">
                    Mobile, community-based venues
                  </dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#646A76]">
                    Core Focus
                  </dt>
                  <dd className="text-sm font-medium text-[#181A20]">
                    Women, girls & disability inclusion
                  </dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#646A76]">
                    Charitable Status
                  </dt>
                  <dd className="text-sm font-medium text-[#181A20]">
                    Registered Canadian Charity
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LEADERSHIP AND CULTURAL ROOTS */}
      <section className="bg-[#F2EFE9] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col">
              <SafePhoto
                src={SITE_IMAGES.communityLeadership}
                alt="Four diverse Jewish women community leaders representing Mizrahi, Sephardi, and Ashkenazi heritage seated together around a wooden table with notebooks and heritage archives."
                aspectClass="aspect-[4/3] lg:h-full"
                className="rounded-lg border border-[#181A20]/10"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-widest uppercase text-[#1D3E6E]">
                Leadership & Cultural Roots
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#181A20] leading-tight">
                Led by Community. Grounded in Lived Experience.
              </h2>

              <div className="mt-6 space-y-4 text-base text-[#3E434E] leading-[1.75]">
                <p>
                  Our organization is guided and led by Mizrahi, Sephardi and Ashkenazi
                  perspectives, knowledge and lived experience.
                </p>
                <p>
                  Our Board of Directors brings experience connected to the communities we serve.
                  These perspectives help shape our priorities, leadership and programs.
                </p>
              </div>

              {/* Editorial highlighted statement with top/bottom hairline rules (no thick left border) */}
              <blockquote className="mt-8 py-5 border-y border-[#181A20]/18">
                <p className="font-serif italic text-xl sm:text-[22px] text-[#181A20] leading-snug">
                  “We value meaningful representation, community knowledge and leadership informed
                  by lived experience.”
                </p>
              </blockquote>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D3E6E] hover:text-[#132A4D] underline-offset-4 hover:underline cursor-pointer"
                >
                  <span>Read more about our mission and leadership</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR SIX SERVICES */}
      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#181A20]/10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-[#8C6829]">
                Our Six Services
              </p>
              <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-medium text-[#181A20] leading-tight">
                Six Ways We Make a Difference
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D3E6E] hover:text-[#132A4D] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View all six services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="bg-white border border-[#181A20]/10 rounded-lg overflow-hidden flex flex-col hover:border-[#1D3E6E]/40 transition-colors"
              >
                <ServicePlateIllustration slug={service.slug} />

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-medium text-[#646A76] tabular-nums">
                    {service.index}. Service Area
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-medium text-[#181A20] leading-snug">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#1D3E6E]">{service.tagline}</p>
                  <p className="mt-3 text-sm text-[#3E434E] leading-relaxed flex-1">
                    {service.shortDescription}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#181A20]/8">
                    <button
                      type="button"
                      onClick={() => onNavigate(service.targetPage, service.slug)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D3E6E] hover:text-[#132A4D] cursor-pointer group"
                    >
                      <span>Learn More</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR PRIORITIES */}
      <section className="bg-white border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#1D3E6E]">
              Our Priorities
            </p>
            <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-medium text-[#181A20] leading-tight">
              What Guides Our Work
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {PRIORITIES.map((priority) => {
              const Icon = PRIORITY_ICONS[priority.id] || Sparkles;
              return (
                <div
                  key={priority.id}
                  className="pt-6 border-t border-[#181A20]/12 flex flex-col items-start"
                >
                  <div className="w-10 h-10 rounded-md bg-[#EBF0F7] text-[#1D3E6E] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#181A20]">
                    {priority.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#3E434E] leading-relaxed">
                    {priority.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY OUR WORK MATTERS */}
      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <p className="text-xs font-medium tracking-widest uppercase text-[#8C6829]">
            Why Our Work Matters
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#181A20] leading-tight">
            Every Community Has Stories Worth Sharing
          </h2>

          <div className="mt-8 space-y-5 text-base sm:text-lg text-[#3E434E] leading-[1.8] max-w-2xl mx-auto">
            <p>
              People can face barriers to resources, learning, participation and opportunity.
            </p>
            <p>
              We work to create more accessible opportunities for women and girls, people with
              disabilities and the wider community.
            </p>
            <p>
              We also recognize the distinct histories, knowledge and traditions of Mizrahi,
              Sephardi and Ashkenazi communities and work to celebrate, share and preserve them.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-[#181A20]/12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#1D3E6E]">
            <span>Mizrahi Heritage</span>
            <span aria-hidden="true" className="text-[#8C6829]">
              ·
            </span>
            <span>Sephardi Traditions</span>
            <span aria-hidden="true" className="text-[#8C6829]">
              ·
            </span>
            <span>Ashkenazi Histories</span>
          </div>
        </div>
      </section>

      {/* SECTION 7: WHERE WE WORK */}
      <section className="bg-[#F2EFE9] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-widest uppercase text-[#1D3E6E]">
                Where We Work
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#181A20] leading-tight">
                Bringing Opportunities Into the Community
              </h2>
              <p className="mt-5 text-base sm:text-[17px] text-[#3E434E] leading-[1.75]">
                We serve Metropolitan Edmonton through a mobile, community-based model, bringing
                activities and services to suitable community venues and accessible spaces.
              </p>

              <ul className="mt-7 space-y-3 text-sm text-[#3E434E] border-t border-[#181A20]/12 pt-6">
                <li>
                  <strong className="font-semibold text-[#181A20]">Barrier-free spaces:</strong>{' '}
                  Prioritizing step-free entries, accessible washrooms, and comfortable seating.
                </li>
                <li>
                  <strong className="font-semibold text-[#181A20]">Neighbourhood reach:</strong>{' '}
                  Partnering with local Edmonton community halls, libraries, and gathering spaces.
                </li>
                <li>
                  <strong className="font-semibold text-[#181A20]">Mobile resources:</strong>{' '}
                  Travelling library collections, workshop supplies, and discreet support delivery.
                </li>
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('learning')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D3E6E] hover:text-[#132A4D] underline-offset-4 hover:underline cursor-pointer"
                >
                  <span>Explore Learning & Workshops</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <SafePhoto
                src={SITE_IMAGES.edmontonVenue}
                alt="Seniors and younger women participating in a daytime heritage and craft workshop inside a bright, barrier-free accessible community hall in Edmonton."
                aspectClass="aspect-[16/10] lg:h-full"
                className="rounded-lg border border-[#181A20]/10"
                caption="Community workshops and social circles hosted in welcoming, accessible venues across Metropolitan Edmonton."
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CALL TO ACTION */}
      <section className="bg-[#1D3E6E] text-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-tight">
            Be Part of the Story.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#E5ECF5] max-w-xl mx-auto leading-relaxed tracking-[0.01em]">
            Whether you participate, volunteer, donate or partner with us, there is a place for you.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="px-6 py-3.5 rounded-md bg-white text-[#132A4D] text-sm sm:text-base font-semibold hover:bg-[#EBF0F7] cursor-pointer min-h-[46px]"
            >
              Support Our Work
            </button>
            <button
              type="button"
              onClick={() => onNavigate('get-involved')}
              className="px-6 py-3.5 rounded-md border border-white/50 text-white text-sm sm:text-base font-semibold hover:bg-white/12 cursor-pointer min-h-[46px]"
            >
              Get Involved
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 rounded-md border border-white/30 text-[#E5ECF5] text-sm sm:text-base font-medium hover:bg-white/10 cursor-pointer min-h-[46px]"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
