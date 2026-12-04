import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SITE_IMAGES } from '../data/siteContent';
import type { PageId } from '../types';
import { SafePhoto } from '../components/EditorialMedia';
import { PageBanner } from '../components/PageBanner';

interface GetInvolvedPageProps {
  onNavigate: (page: PageId) => void;
}

const WAYS_TO_JOIN = [
  {
    index: '01',
    title: 'Volunteer Your Time & Care',
    description:
      'Assist with mobile pop-up setup, packing and discreet delivery for The Kosher Box, book cataloguing at Zichron Shloimy Library, or welcoming guests at Seniors Sisterhood.',
    roleValue: 'Volunteer (Events, Library, Kosher Box, Outreach)',
  },
  {
    index: '02',
    title: 'Share a Skill or Facilitate',
    description:
      'Lead an art session, culinary demonstration, oral history circle, or skills workshop—celebrating Mizrahi, Sephardi, and Ashkenazi knowledge and inclusive learning.',
    roleValue: 'Workshop Facilitator / Cultural Contributor',
  },
  {
    index: '03',
    title: 'Contribute Books or Judaica',
    description:
      'Donate Jewish heritage books, children’s titles, or archival pieces to Zichron Shloimy Library, or gently cared-for holiday items to L/New Judaica Gemach.',
    roleValue: 'In-Kind Contributor (Books / Judaica)',
  },
  {
    index: '04',
    title: 'Partner With an Accessible Venue',
    description:
      'Community leagues, libraries, synagogues, schools, and local Edmonton spaces can partner with our mobile model to host welcoming, barrier-free gatherings.',
    roleValue: 'Community or Accessible Venue Partner',
  },
];

export function GetInvolvedPage({ onNavigate }: GetInvolvedPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState(WAYS_TO_JOIN[0].roleValue);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageBanner
        kicker="Get Involved"
        title="There Is a Place for Your Time, Voice and Talents"
        subtitle="YES KOSHER FRIENDSHIP thrives because community members—including women, youth, seniors, and people with disabilities—step forward as volunteers, contributors, and neighbourhood partners."
        meta="Inclusive Volunteer Roles · Flexible Schedules · Metropolitan Edmonton"
      />

      {/* Four Ways to Get Involved */}
      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WAYS_TO_JOIN.map((way) => (
              <div
                key={way.index}
                className="bg-white border border-[#181A20]/10 rounded-lg p-7 sm:p-8 flex flex-col"
              >
                <p className="text-xs font-medium text-[#8C6829] tabular-nums">{way.index}.</p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#181A20]">{way.title}</h2>
                <p className="mt-3 text-sm sm:text-[15px] text-[#3E434E] leading-relaxed flex-1">
                  {way.description}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setRole(way.roleValue);
                      setSubmitted(false);
                      document
                        .getElementById('volunteer-form')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-sm font-semibold text-[#1D3E6E] hover:text-[#132A4D] underline-offset-4 hover:underline cursor-pointer"
                  >
                    Select this pathway →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Volunteer & Partner Application */}
      <section id="volunteer-form" className="bg-[#F2EFE9] border-b border-[#181A20]/10 scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SafePhoto
                src={SITE_IMAGES.edmontonVenue}
                alt="Welcoming accessible community hall in Edmonton hosting an intergenerational gathering."
                aspectClass="aspect-[4/3]"
                className="rounded-lg border border-[#181A20]/10"
              />
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#181A20]">
                  Accessible Volunteering for Everyone
                </h2>
                <p className="mt-3 text-sm text-[#3E434E] leading-relaxed">
                  We structure seated, remote, and flexible contributor roles so people with
                  disabilities, caregivers, students, and older adults can participate comfortably
                  and meaningfully.
                </p>
                <p className="mt-4 text-sm text-[#3E434E]">
                  Prefer to make a financial gift?{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('support')}
                    className="font-semibold text-[#1D3E6E] hover:underline cursor-pointer"
                  >
                    Visit Support Our Work
                  </button>
                  .
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-[#181A20]/10 rounded-lg p-7 sm:p-9">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#181A20]">
                  Volunteer, Contribute or Partner
                </h2>
                <p className="mt-2 text-sm text-[#646A76]">
                  Complete the form below and our team in Edmonton will follow up to explore the
                  best fit.
                </p>

                {submitted ? (
                  <div className="mt-8 py-8 text-center space-y-4">
                    <CheckCircle2 className="w-11 h-11 text-[#3C5242] mx-auto" aria-hidden="true" />
                    <h3 className="font-serif text-2xl text-[#181A20]">
                      Thank You for Stepping Forward
                    </h3>
                    <p className="text-sm text-[#3E434E] max-w-md mx-auto leading-relaxed">
                      We appreciate your interest, {fullName}. A member of our community team will
                      connect with you soon regarding <strong>{role}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setEmail('');
                        setPhone('');
                        setNotes('');
                      }}
                      className="mt-2 px-5 py-2.5 rounded-md border border-[#181A20]/20 text-sm font-semibold text-[#181A20] hover:bg-[#FAF9F6] cursor-pointer"
                    >
                      Submit Another Form
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div>
                      <label htmlFor="gi-role" className="block text-sm font-medium text-[#181A20]">
                        How Would You Like to Get Involved?
                      </label>
                      <select
                        id="gi-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                      >
                        {WAYS_TO_JOIN.map((w) => (
                          <option key={w.index} value={w.roleValue}>
                            {w.roleValue}
                          </option>
                        ))}
                        <option value="Board / Advisory & Community Leadership">
                          Board / Advisory & Community Leadership
                        </option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="gi-name"
                          className="block text-sm font-medium text-[#181A20]"
                        >
                          Full Name
                        </label>
                        <input
                          id="gi-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="gi-email"
                          className="block text-sm font-medium text-[#181A20]"
                        >
                          Email Address
                        </label>
                        <input
                          id="gi-email"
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
                        htmlFor="gi-phone"
                        className="block text-sm font-medium text-[#181A20]"
                      >
                        Phone Number (Optional)
                      </label>
                      <input
                        id="gi-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(780) 000-0000"
                        className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="gi-notes"
                        className="block text-sm font-medium text-[#181A20]"
                      >
                        Availability, Interests or Accessibility Preferences
                      </label>
                      <textarea
                        id="gi-notes"
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share what excites you, whether you prefer in-person or remote roles, or any accommodations we can provide..."
                        className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-3 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] cursor-pointer min-h-[44px]"
                    >
                      Submit Interest
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
