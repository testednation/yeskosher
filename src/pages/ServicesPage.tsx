import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/siteContent';
import type { PageId, ServiceSlug } from '../types';
import { SafePhoto, ServicePlateIllustration } from '../components/EditorialMedia';
import { PageBanner } from '../components/PageBanner';

interface ServicesPageProps {
  focusedService?: ServiceSlug | null;
  onNavigate: (page: PageId) => void;
}

export function ServicesPage({ focusedService, onNavigate }: ServicesPageProps) {
  useEffect(() => {
    if (focusedService) {
      const target = document.getElementById(`service-${focusedService}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [focusedService]);

  const jumpToService = (slug: ServiceSlug) => {
    const el = document.getElementById(`service-${slug}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <PageBanner
        kicker="Our Services"
        title="Six Ways We Make a Difference"
        subtitle="From heritage preservation and dignified kosher food support to youth arts, seniors circles, shared Judaica, and grassroots micro-grants, our six core service areas serve Metropolitan Edmonton through accessible community venues."
        meta="Mobile Community-Based Delivery · Accessible Spaces · Confidential Support Available"
      />

      {/* Quick Jump Navigation Bar */}
      <div className="bg-white border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#646A76] mr-2">
              Jump to Service:
            </span>
            {SERVICES.map((service) => (
              <button
                key={service.slug}
                type="button"
                onClick={() => jumpToService(service.slug)}
                className="px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium text-[#1D3E6E] bg-[#FAF9F6] border border-[#181A20]/12 hover:bg-[#EBF0F7] hover:border-[#1D3E6E]/30 cursor-pointer whitespace-nowrap"
              >
                {service.index}. {service.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Six Service Sections */}
      <div className="divide-y divide-[#181A20]/10">
        {SERVICES.map((service, index) => {
          const isAlternate = index % 2 === 1;
          return (
            <section
              key={service.slug}
              id={`service-${service.slug}`}
              className={`scroll-mt-24 ${isAlternate ? 'bg-[#F2EFE9]' : 'bg-[#FAF9F6]'}`}
            >
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isAlternate ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {service.photo ? (
                      <SafePhoto
                        src={service.photo}
                        alt={service.photoAlt || service.name}
                        aspectClass="aspect-[4/3]"
                        className="rounded-lg border border-[#181A20]/10"
                      />
                    ) : (
                      <div className="rounded-lg overflow-hidden border border-[#181A20]/10 bg-white">
                        <ServicePlateIllustration slug={service.slug} />
                      </div>
                    )}
                    <div className="mt-5 pt-4 border-t border-[#181A20]/10">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#646A76]">
                        Who It Serves
                      </p>
                      <p className="mt-1 text-sm text-[#3E434E] leading-relaxed">
                        {service.whoItServes}
                      </p>
                    </div>
                  </div>

                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isAlternate ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="text-xs font-medium tracking-widest uppercase text-[#8C6829] tabular-nums">
                      Service {service.index} of 06
                    </p>
                    <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#181A20] leading-tight">
                      {service.name}
                    </h2>
                    <p className="mt-2 font-serif italic text-lg text-[#1D3E6E]">
                      {service.tagline}
                    </p>

                    <p className="mt-5 text-base text-[#3E434E] leading-[1.8]">
                      {service.fullDescription}
                    </p>

                    <div className="mt-7">
                      <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#646A76]">
                        Key Offerings & Focus
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm sm:text-[15px] text-[#181A20]">
                        {service.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1D3E6E] shrink-0"
                            />
                            <span className="leading-relaxed text-[#3E434E]">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-6 border-t border-[#181A20]/10">
                      <p className="text-sm text-[#3E434E]">
                        <strong className="font-semibold text-[#181A20]">How to participate:</strong>{' '}
                        {service.howToAccess}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        {service.slug === 'community-micro-grants' ? (
                          <button
                            type="button"
                            onClick={() => onNavigate('micro-grants')}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] cursor-pointer min-h-[42px]"
                          >
                            <span>Explore Micro-Grants Initiative</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onNavigate('contact')}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] cursor-pointer min-h-[42px]"
                          >
                            <span>Inquire or Request Access</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onNavigate('support')}
                          className="px-5 py-2.5 rounded-md border border-[#181A20]/20 text-[#181A20] text-sm font-semibold hover:bg-white cursor-pointer min-h-[42px]"
                        >
                          Support This Service
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
