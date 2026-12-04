import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, ShieldCheck } from 'lucide-react';
import type { PageId } from '../types';
import { PageBanner } from '../components/PageBanner';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [accessibilityNote, setAccessibilityNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageBanner
        kicker="Contact"
        title="We Would Love to Hear From You"
        subtitle="Reach out with questions about our six service areas, confidential practical support, volunteering, accessible venue partnerships, donations, or community stories."
        meta="Edmonton, Alberta, Canada · Serving Metropolitan Edmonton · Confidential Inquiries Respected"
      />

      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Contact Information & Confidentiality Commitments */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-medium text-[#181A20]">
                  Connect With YES KOSHER FRIENDSHIP
                </h2>
                <p className="mt-4 text-base text-[#3E434E] leading-relaxed">
                  Because we operate through a mobile, community-based model across Metropolitan
                  Edmonton, the easiest way to connect is through our inquiry form or email. We
                  welcome inquiries from individuals, families, social workers, educators, and
                  community partners.
                </p>
              </div>

              <div className="border-t border-[#181A20]/12 pt-6 space-y-6 text-sm text-[#3E434E]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#1D3E6E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-sans font-semibold text-[#181A20]">
                      Location & Service Area
                    </h3>
                    <p className="mt-1">
                      Edmonton, Alberta, Canada
                      <br />
                      Mobile community-based services across Metropolitan Edmonton
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#1D3E6E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-sans font-semibold text-[#181A20]">General Inquiries</h3>
                    <p className="mt-1">
                      info@yeskosherfriendship.ca
                      <br />
                      <span className="text-xs text-[#646A76]">
                        We aim to reply within 2–3 business days.
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <ShieldCheck
                    className="w-5 h-5 text-[#1D3E6E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-sans font-semibold text-[#181A20]">
                      Dignity & Confidentiality
                    </h3>
                    <p className="mt-1 leading-relaxed">
                      All requests for The Kosher Box food assistance or L/New Judaica Gemach
                      lending are handled privately and with complete respect.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#181A20]/12">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#646A76]">
                  Quick Links
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-sm font-semibold text-[#1D3E6E] hover:underline cursor-pointer"
                  >
                    Our Services
                  </button>
                  <span aria-hidden="true" className="text-[#181A20]/25">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('get-involved')}
                    className="text-sm font-semibold text-[#1D3E6E] hover:underline cursor-pointer"
                  >
                    Volunteer
                  </button>
                  <span aria-hidden="true" className="text-[#181A20]/25">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('support')}
                    className="text-sm font-semibold text-[#1D3E6E] hover:underline cursor-pointer"
                  >
                    Support Our Work
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#181A20]/10 rounded-lg p-7 sm:p-9">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#181A20]">
                  Send an Inquiry
                </h2>
                <p className="mt-2 text-sm text-[#646A76]">
                  Select a topic below so your message reaches the right member of our team.
                </p>

                {submitted ? (
                  <div className="mt-8 py-8 text-center space-y-4">
                    <CheckCircle2 className="w-11 h-11 text-[#3C5242] mx-auto" aria-hidden="true" />
                    <h3 className="font-serif text-2xl text-[#181A20]">Message Received</h3>
                    <p className="text-sm text-[#3E434E] max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out, {name}. Your message regarding{' '}
                      <strong>{topic}</strong> has been received and our Edmonton team will respond
                      to <strong>{email}</strong> shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                        setAccessibilityNote('');
                      }}
                      className="mt-2 px-5 py-2.5 rounded-md border border-[#181A20]/20 text-sm font-semibold text-[#181A20] hover:bg-[#FAF9F6] cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#181A20]"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[#181A20]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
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
                        htmlFor="contact-topic"
                        className="block text-sm font-medium text-[#181A20]"
                      >
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                      >
                        <option>General Inquiry</option>
                        <option>The Kosher Box (Confidential Food Support / Culinary)</option>
                        <option>L/New Judaica Gemach (Borrow or Donate Items)</option>
                        <option>Zichron Shloimy Library & Heritage Archives</option>
                        <option>Youth — J-HARTS or Seniors Sisterhood</option>
                        <option>Community Micro-Grants</option>
                        <option>Volunteering or Accessible Venue Partnership</option>
                        <option>Donations & Charitable Receipts</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#181A20]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can we help or connect with you?"
                        className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-access"
                        className="block text-sm font-medium text-[#181A20]"
                      >
                        Preferred Communication or Accessibility Note (Optional)
                      </label>
                      <input
                        id="contact-access"
                        type="text"
                        value={accessibilityNote}
                        onChange={(e) => setAccessibilityNote(e.target.value)}
                        placeholder="e.g., prefer email over phone, large print materials, best time to reach you"
                        className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-3 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] cursor-pointer min-h-[44px]"
                    >
                      Send Message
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
