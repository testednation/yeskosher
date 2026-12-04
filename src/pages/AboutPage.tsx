import { ArrowRight } from 'lucide-react';
import { PRIORITIES, SITE_IMAGES } from '../data/siteContent';
import type { PageId } from '../types';
import { SafePhoto } from '../components/EditorialMedia';
import { PageBanner } from '../components/PageBanner';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <PageBanner
        kicker="About Us"
        title="Opportunity. Culture. Community."
        subtitle="YES KOSHER FRIENDSHIP is a federally incorporated, registered Canadian charity serving Metropolitan Edmonton through practical support, learning, creativity, and cultural connection."
        meta="Federally Incorporated · Registered Canadian Charity · Edmonton, Alberta, Canada"
      />

      {/* Mission & Community Identity */}
      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] text-[#3E434E] leading-[1.8]">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#181A20] leading-tight">
                A Community-Led Charity Built Around Dignity and Belonging
              </h2>
              <p>
                YES KOSHER FRIENDSHIP was established to create welcoming, accessible spaces where
                people across Metropolitan Edmonton can connect, access practical resources, learn
                new skills, and celebrate living cultural traditions.
              </p>
              <p>
                Our charitable work places a dedicated focus on women and girls, actively includes
                people with disabilities as participants and contributors, and welcomes individuals
                and families of every generation—from young artists in J-HARTS to wisdom keepers in
                Seniors Sisterhood.
              </p>
              <p>
                By operating through a mobile, community-based model rather than a single fixed
                address, we bring programs directly into barrier-free, transit-accessible spaces
                across Edmonton neighbourhoods so geography and mobility never become barriers to
                belonging.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#181A20]/10 rounded-lg p-7 sm:p-8">
                <h3 className="font-serif text-xl font-medium text-[#181A20]">
                  Charitable Profile
                </h3>
                <dl className="mt-5 divide-y divide-[#181A20]/10 text-sm">
                  <div className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#646A76]">
                      Legal Status
                    </dt>
                    <dd className="mt-1 text-[#181A20] font-medium">
                      Federally Incorporated · Registered Canadian Charity
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#646A76]">
                      Location & Reach
                    </dt>
                    <dd className="mt-1 text-[#181A20] font-medium">
                      Edmonton, Alberta · Serving Metropolitan Edmonton
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#646A76]">
                      Model of Service
                    </dt>
                    <dd className="mt-1 text-[#181A20] font-medium">
                      Mobile, community-based delivery across accessible local venues
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#646A76]">
                      Governance
                    </dt>
                    <dd className="mt-1 text-[#181A20] font-medium">
                      Guided by a community-rooted Board of Directors informed by lived experience
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Cultural Roots */}
      <section className="bg-[#F2EFE9] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col">
              <SafePhoto
                src={SITE_IMAGES.communityLeadership}
                alt="Diverse Jewish women community leaders representing Mizrahi, Sephardi, and Ashkenazi backgrounds gathered around a sunlit table with notebooks and archives."
                aspectClass="aspect-[4/3] lg:h-full"
                className="rounded-lg border border-[#181A20]/10"
                caption="Community leadership grounded in Mizrahi, Sephardi, and Ashkenazi lived experience."
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-widest uppercase text-[#1D3E6E]">
                Leadership & Heritage
              </p>
              <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-medium text-[#181A20] leading-tight">
                Guided by Mizrahi, Sephardi and Ashkenazi Perspectives
              </h2>
              <div className="mt-5 space-y-4 text-base text-[#3E434E] leading-[1.75]">
                <p>
                  Jewish life in Edmonton is woven from many histories, languages, kitchens, and
                  ancestral memories. YES KOSHER FRIENDSHIP is intentionally guided and led by
                  Mizrahi, Sephardi, and Ashkenazi perspectives, knowledge, and lived experience.
                </p>
                <p>
                  Our Board of Directors brings firsthand connection to the communities we serve—
                  ensuring that our six service areas reflect real neighbourhood needs, authentic
                  cultural representation, and lasting community stewardship.
                </p>
                <p>
                  We believe meaningful inclusion happens when women, girls, elders, and people with
                  disabilities are not merely recipients of charity, but decision-makers, artists,
                  teachers, and partners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values / What Guides Us */}
      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#8C6829]">
              Our Values
            </p>
            <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-medium text-[#181A20]">
              Six Commitments That Shape Every Program
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {PRIORITIES.map((item, idx) => (
              <div key={item.id} className="pt-6 border-t border-[#181A20]/12">
                <p className="text-xs font-medium text-[#646A76] tabular-nums">
                  0{idx + 1}.
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#181A20]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#3E434E] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-[#181A20]/10 flex flex-wrap items-center justify-between gap-6">
            <p className="font-serif text-2xl text-[#181A20]">
              Explore how our values come to life across Metropolitan Edmonton.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] cursor-pointer min-h-[44px]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('get-involved')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#181A20]/20 text-[#181A20] text-sm font-semibold hover:bg-[#F2EFE9] cursor-pointer min-h-[44px]"
              >
                <span>Get Involved</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
