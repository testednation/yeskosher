import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { PageId } from '../types';
import { ServicePlateIllustration } from '../components/EditorialMedia';
import { PageBanner } from '../components/PageBanner';

interface MicroGrantsPageProps {
  onNavigate: (page: PageId) => void;
}

export function MicroGrantsPage({ onNavigate }: MicroGrantsPageProps) {
  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [focusArea, setFocusArea] = useState('Cultural Heritage & Storytelling');
  const [ideaSummary, setIdeaSummary] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !email.trim() || !ideaSummary.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageBanner
        kicker="Community Micro-Grants"
        title="Helping Community Ideas Take Root"
        subtitle="A planned grassroots funding initiative from YES KOSHER FRIENDSHIP designed to support accessible, community-led cultural, learning, and inclusion projects across Metropolitan Edmonton."
        meta="Planned Initiative · Community Consultation & Early Interest Open · Edmonton, Alberta"
      />

      {/* Vision & Initiative Overview */}
      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] text-[#3E434E] leading-[1.8]">
              <p className="text-xs font-medium tracking-widest uppercase text-[#1D3E6E]">
                Why Micro-Grants Matter
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#181A20] leading-tight">
                Backing Practical Ideas From the People Who Know Their Community Best
              </h2>
              <p>
                Traditional grant systems often come with complex jargon, heavy paperwork, and
                barriers that leave out grassroots community members—especially women, girls, youth,
                seniors, and people with disabilities.
              </p>
              <p>
                YES KOSHER FRIENDSHIP is developing our Community Micro-Grants initiative to change
                that dynamic. By pairing modest, flexible financial support with approachable
                mentorship and plain-language guidance, we aim to help local neighbours launch small
                projects that strengthen belonging, preserve heritage, and open accessible
                opportunities in Metropolitan Edmonton.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#181A20]/10 rounded-lg overflow-hidden">
                <ServicePlateIllustration slug="community-micro-grants" />
                <div className="p-6 space-y-3 text-sm text-[#3E434E]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6829]">
                    Initiative Status
                  </p>
                  <p className="font-serif text-xl text-[#181A20]">
                    In Active Development & Fundraising
                  </p>
                  <p className="leading-relaxed">
                    We are currently finalizing plain-language guidelines, gathering community
                    input, and building our seed fund with generous Edmonton donors and partners.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('support')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D3E6E] hover:underline pt-1 cursor-pointer"
                  >
                    <span>Help seed the Micro-Grants fund</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Planned Focus & Guiding Criteria */}
      <section className="bg-white border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#8C6829]">
              Planned Scope
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#181A20]">
              Examples of Community Ideas We Aim to Support
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                index: '01',
                title: 'Heritage & Oral History',
                copy: 'Family recipe booklets, recorded elder interviews, community photo exhibits, or Mizrahi, Sephardi, and Ashkenazi cultural circles.',
              },
              {
                index: '02',
                title: 'Disability-Inclusive Gatherings',
                copy: 'Sensory-friendly holiday afternoons, adaptive arts supplies, accessible signage, or peer-led community workshops.',
              },
              {
                index: '03',
                title: 'Women & Youth Initiatives',
                copy: 'Girl-led creative zines, skill-sharing circles, coding or craft meetups, and small mentorship gatherings.',
              },
              {
                index: '04',
                title: 'Neighbourhood Care & Learning',
                copy: 'Pop-up book clubs, multilingual welcome resources, intergenerational tea circles, and practical kosher cooking demos.',
              },
            ].map((item) => (
              <div key={item.index} className="pt-6 border-t border-[#181A20]/12">
                <p className="text-xs font-medium text-[#646A76] tabular-nums">{item.index}.</p>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#181A20]">{item.title}</h3>
                <p className="mt-2.5 text-sm text-[#3E434E] leading-relaxed">{item.copy}</p>
              </div>
            ))}
          </div>

          {/* Planned Process Timeline */}
          <div className="mt-16 pt-12 border-t border-[#181A20]/10">
            <h3 className="font-serif text-2xl font-medium text-[#181A20]">
              How Our Accessible Application Process Is Being Designed
            </h3>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1D3E6E]">
                  Step 1 · Plain-Language Idea Share
                </p>
                <p className="mt-2 text-sm text-[#3E434E] leading-relaxed">
                  Submit a short written, audio, or conversational overview of your idea—no formal
                  grant-writing background required.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1D3E6E]">
                  Step 2 · Community-Led Review
                </p>
                <p className="mt-2 text-sm text-[#3E434E] leading-relaxed">
                  Proposals will be reviewed by community members grounded in lived experience,
                  prioritizing inclusion, accessibility, and neighbourhood benefit.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1D3E6E]">
                  Step 3 · Micro-Grant & Light Support
                </p>
                <p className="mt-2 text-sm text-[#3E434E] leading-relaxed">
                  Selected ideas receive modest seed funding plus optional help with venue
                  connections, accessibility checklists, and sharing the event.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Early Expression of Interest Form */}
      <section className="bg-[#F2EFE9] border-b border-[#181A20]/10">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-medium tracking-widest uppercase text-[#1D3E6E]">
              Early Expression of Interest
            </p>
            <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-medium text-[#181A20]">
              Have a Community Idea? Share It With Us
            </h2>
            <p className="mt-4 text-base text-[#3E434E] leading-relaxed">
              Sign up to be notified as soon as Community Micro-Grants guidelines open, or share a
              brief sketch of the idea you would like to bring to Metropolitan Edmonton.
            </p>
          </div>

          <div className="mt-10 bg-white border border-[#181A20]/10 rounded-lg p-7 sm:p-10">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-11 h-11 text-[#3C5242] mx-auto" aria-hidden="true" />
                <h3 className="font-serif text-2xl text-[#181A20]">
                  Thank You for Sharing Your Idea
                </h3>
                <p className="text-sm text-[#3E434E] max-w-md mx-auto leading-relaxed">
                  We have recorded your early expression of interest, {applicantName}. You will be
                  among the first to receive plain-language guidelines when the inaugural
                  Community Micro-Grants cycle opens.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setApplicantName('');
                    setEmail('');
                    setIdeaSummary('');
                  }}
                  className="mt-2 px-5 py-2.5 rounded-md border border-[#181A20]/20 text-sm font-semibold text-[#181A20] hover:bg-[#FAF9F6] cursor-pointer"
                >
                  Submit Another Idea
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="mg-name"
                      className="block text-sm font-medium text-[#181A20]"
                    >
                      Your Name or Group Name
                    </label>
                    <input
                      id="mg-name"
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Full name or community group"
                      className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mg-email"
                      className="block text-sm font-medium text-[#181A20]"
                    >
                      Email Address
                    </label>
                    <input
                      id="mg-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mg-focus"
                    className="block text-sm font-medium text-[#181A20]"
                  >
                    Primary Theme
                  </label>
                  <select
                    id="mg-focus"
                    value={focusArea}
                    onChange={(e) => setFocusArea(e.target.value)}
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                  >
                    <option>Cultural Heritage & Storytelling</option>
                    <option>Disability Inclusion & Accessibility</option>
                    <option>Women & Girls Leadership / Arts</option>
                    <option>Intergenerational or Seniors Connection</option>
                    <option>Practical Community Support & Learning</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="mg-idea"
                    className="block text-sm font-medium text-[#181A20]"
                  >
                    Briefly Describe Your Idea
                  </label>
                  <textarea
                    id="mg-idea"
                    rows={4}
                    required
                    value={ideaSummary}
                    onChange={(e) => setIdeaSummary(e.target.value)}
                    placeholder="Who would this project welcome in Metropolitan Edmonton, and what do you hope it creates?"
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] cursor-pointer min-h-[44px]"
                >
                  Register Early Interest
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
