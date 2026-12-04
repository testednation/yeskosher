import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { GIVING_TIERS, SERVICES, SITE_IMAGES } from '../data/siteContent';
import type { PageId } from '../types';
import { SafePhoto } from '../components/EditorialMedia';
import { PageBanner } from '../components/PageBanner';

interface SupportPageProps {
  onNavigate: (page: PageId) => void;
}

export function SupportPage({ onNavigate }: SupportPageProps) {
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedAmount, setSelectedAmount] = useState<number>(72);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [designation, setDesignation] = useState<string>('Where Needed Most (All Six Services)');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [tributeNote, setTributeNote] = useState('');
  const [pledged, setPledged] = useState(false);

  const effectiveAmount =
    customAmount.trim() !== '' && Number(customAmount) > 0
      ? Number(customAmount)
      : selectedAmount;

  const activeTier = GIVING_TIERS.find((t) => t.amount === effectiveAmount);

  const handlePledgeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !donorEmail.trim() || effectiveAmount <= 0) return;
    setPledged(true);
  };

  return (
    <div>
      <PageBanner
        kicker="Support Our Work"
        title="Invest in Opportunity, Culture and Community"
        subtitle="Your generosity sustains barrier-free workshops, dignified kosher food parcels, heritage archiving, youth arts, shared Judaica, and seniors circles across Metropolitan Edmonton."
        meta="Federally Incorporated · Registered Canadian Charity · Official Canadian Charitable Tax Receipts Issued for Eligible Donations"
      />

      {/* Interactive Giving & Pledge Section */}
      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Interactive Donation Pledge Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#181A20]/10 rounded-lg p-7 sm:p-9">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#181A20]">
                  Make a Charitable Gift
                </h2>
                <p className="mt-2 text-sm text-[#646A76]">
                  Choose a giving frequency, amount, and program designation to record your support
                  and receive charitable donation instructions and tax receipt details.
                </p>

                {pledged ? (
                  <div className="mt-8 py-8 text-center space-y-4">
                    <CheckCircle2 className="w-11 h-11 text-[#3C5242] mx-auto" aria-hidden="true" />
                    <h3 className="font-serif text-2xl text-[#181A20]">
                      Thank You for Your Generosity, {donorName}
                    </h3>
                    <p className="text-sm text-[#3E434E] max-w-md mx-auto leading-relaxed">
                      Your{' '}
                      <strong className="tabular-nums">
                        ${effectiveAmount} CAD ({frequency === 'monthly' ? 'Monthly' : 'One-Time'})
                      </strong>{' '}
                      support pledge designated to <strong>{designation}</strong> has been recorded.
                      We will send confirmation and official Canadian charitable receipt details to{' '}
                      <strong>{donorEmail}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setPledged(false);
                        setDonorName('');
                        setDonorEmail('');
                        setTributeNote('');
                      }}
                      className="mt-2 px-5 py-2.5 rounded-md border border-[#181A20]/20 text-sm font-semibold text-[#181A20] hover:bg-[#FAF9F6] cursor-pointer"
                    >
                      Make Another Contribution
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePledgeSubmit} className="mt-6 space-y-6">
                    {/* Frequency Segmented Control */}
                    <div>
                      <span className="block text-sm font-medium text-[#181A20] mb-2">
                        Gift Frequency
                      </span>
                      <div className="inline-flex p-1 bg-[#F2EFE9] rounded-lg">
                        <button
                          type="button"
                          onClick={() => setFrequency('one-time')}
                          className={`px-4 py-2 rounded-md text-sm font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                            frequency === 'one-time'
                              ? 'bg-white text-[#1D3E6E] shadow-xs'
                              : 'text-[#3E434E] hover:text-[#181A20]'
                          }`}
                        >
                          One-Time Gift
                        </button>
                        <button
                          type="button"
                          onClick={() => setFrequency('monthly')}
                          className={`px-4 py-2 rounded-md text-sm font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                            frequency === 'monthly'
                              ? 'bg-white text-[#1D3E6E] shadow-xs'
                              : 'text-[#3E434E] hover:text-[#181A20]'
                          }`}
                        >
                          Monthly Supporter
                        </button>
                      </div>
                    </div>

                    {/* Suggested Amounts */}
                    <div>
                      <span className="block text-sm font-medium text-[#181A20] mb-2">
                        Select Amount (CAD)
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {GIVING_TIERS.map((tier) => {
                          const isSelected = customAmount === '' && selectedAmount === tier.amount;
                          return (
                            <button
                              key={tier.amount}
                              type="button"
                              onClick={() => {
                                setSelectedAmount(tier.amount);
                                setCustomAmount('');
                              }}
                              className={`py-3 px-3 rounded-md border text-center font-semibold text-base tabular-nums cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-[#1D3E6E] text-white border-[#1D3E6E]'
                                  : 'bg-[#FAF9F6] text-[#181A20] border-[#181A20]/15 hover:border-[#1D3E6E]'
                              }`}
                            >
                              {tier.label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-3">
                        <label
                          htmlFor="custom-amount"
                          className="block text-xs font-medium text-[#646A76]"
                        >
                          Or enter a custom amount (CAD)
                        </label>
                        <input
                          id="custom-amount"
                          type="number"
                          min="5"
                          step="1"
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          placeholder="Other amount (e.g. 54, 108, 500)"
                          className="mt-1 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20] tabular-nums"
                        />
                      </div>

                      {activeTier && (
                        <p className="mt-3 text-xs sm:text-sm text-[#3E434E] bg-[#F2EFE9] px-4 py-3 rounded-md">
                          <strong className="text-[#181A20]">{activeTier.program}:</strong>{' '}
                          {activeTier.impact}
                        </p>
                      )}
                    </div>

                    {/* Program Designation */}
                    <div>
                      <label
                        htmlFor="gift-designation"
                        className="block text-sm font-medium text-[#181A20]"
                      >
                        Direct My Support To
                      </label>
                      <select
                        id="gift-designation"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                      >
                        <option>Where Needed Most (All Six Services)</option>
                        {SERVICES.map((s) => (
                          <option key={s.slug} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Donor Information */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="donor-name"
                          className="block text-sm font-medium text-[#181A20]"
                        >
                          Full Name (for Tax Receipt)
                        </label>
                        <input
                          id="donor-name"
                          type="text"
                          required
                          value={donorName}
                          onChange={(e) => setDonorName(e.target.value)}
                          placeholder="Your full legal name"
                          className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="donor-email"
                          className="block text-sm font-medium text-[#181A20]"
                        >
                          Email Address
                        </label>
                        <input
                          id="donor-email"
                          type="email"
                          required
                          value={donorEmail}
                          onChange={(e) => setDonorEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="tribute-note"
                        className="block text-sm font-medium text-[#181A20]"
                      >
                        Honour or Memorial Dedication (Optional)
                      </label>
                      <input
                        id="tribute-note"
                        type="text"
                        value={tributeNote}
                        onChange={(e) => setTributeNote(e.target.value)}
                        placeholder="In honour of or in memory of..."
                        className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-7 py-3.5 rounded-md bg-[#1D3E6E] text-white text-sm sm:text-base font-semibold hover:bg-[#132A4D] cursor-pointer min-h-[46px] tabular-nums"
                    >
                      Record ${effectiveAmount} CAD {frequency === 'monthly' ? 'Monthly ' : ''}
                      Support Pledge
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right: Impact Story & Other Ways to Give */}
            <div className="lg:col-span-5 space-y-8">
              <SafePhoto
                src={SITE_IMAGES.kosherBox}
                alt="A kosher community food box with freshly baked challah, olive oil, pomegranates, vegetables, and herbs."
                aspectClass="aspect-[4/3]"
                className="rounded-lg border border-[#181A20]/10"
                caption="Community gifts directly sustain practical support like The Kosher Box, heritage preservation, and accessible workshops."
              />

              <div className="border-t border-[#181A20]/12 pt-6 space-y-6">
                <h3 className="font-serif text-2xl font-medium text-[#181A20]">
                  Other Ways to Support Our Work
                </h3>

                <div className="space-y-4 text-sm text-[#3E434E] leading-relaxed">
                  <div>
                    <h4 className="font-sans font-semibold text-[#181A20]">
                      In-Kind Books & Judaica
                    </h4>
                    <p className="mt-1">
                      Donate Jewish heritage volumes for Zichron Shloimy Library or new and gently
                      used ceremonial items for L/New Judaica Gemach.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-[#181A20]">
                      Workshop & Micro-Grant Sponsorships
                    </h4>
                    <p className="mt-1">
                      Community foundations, families, and Edmonton businesses can sponsor a Youth
                      — J-HARTS series, Seniors Sisterhood gathering, or seed a Community
                      Micro-Grant.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-[#181A20]">
                      Cheque, E-Transfer & Tribute Gifts
                    </h4>
                    <p className="mt-1">
                      Prefer to donate offline or establish a tribute gift? Reach out directly and
                      we will gladly assist with charitable receipting details.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-5 py-2.5 rounded-md border border-[#181A20]/20 text-sm font-semibold text-[#181A20] hover:bg-white cursor-pointer"
                >
                  Contact Us About Giving
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
