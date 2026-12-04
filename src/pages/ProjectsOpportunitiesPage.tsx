import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROJECT_PATHWAYS } from '../data/siteContent';
import type { PageId } from '../types';
import { PageBanner } from '../components/PageBanner';

interface ProjectsOpportunitiesPageProps {
  onNavigate: (page: PageId) => void;
}

export function ProjectsOpportunitiesPage({ onNavigate }: ProjectsOpportunitiesPageProps) {
  const [selectedPathway, setSelectedPathway] = useState(PROJECT_PATHWAYS[0].title);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [goals, setGoals] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageBanner
        kicker="Projects & Opportunities"
        title="Building Skills, Confidence and Meaningful Pathways"
        subtitle="Practical training, mentorship, and community-based project opportunities designed to expand participation and employment readiness—especially for women, girls, youth, and people with disabilities."
        meta="Skills Training · Mentorship · Accessible Contributor Roles · Metropolitan Edmonton"
      />

      {/* Core Approach */}
      <section className="bg-[#FAF9F6] border-b border-[#181A20]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#181A20] leading-tight">
              Opening Doors to Real-World Experience
            </h2>
            <p className="mt-5 text-base sm:text-[17px] text-[#3E434E] leading-[1.8]">
              Many capable community members—particularly women re-entering the workforce, youth
              seeking early mentorship, and people with disabilities—encounter unnecessary systemic
              barriers when pursuing training and employment. Through hands-on community projects
              connected to our six service areas, YES KOSHER FRIENDSHIP builds practical stepping
              stones toward leadership, creative enterprise, and meaningful work.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECT_PATHWAYS.map((pathway) => (
              <article
                key={pathway.id}
                className="bg-white border border-[#181A20]/10 rounded-lg p-7 sm:p-8 flex flex-col"
              >
                <div className="flex items-center justify-between gap-4 text-xs text-[#646A76]">
                  <span className="tabular-nums font-medium">{pathway.index}. Pathway</span>
                  <span className="text-[#8C6829] font-medium">{pathway.focus}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#181A20] leading-snug">
                  {pathway.title}
                </h3>
                <p className="mt-4 text-sm sm:text-[15px] text-[#3E434E] leading-relaxed">
                  {pathway.description}
                </p>

                <ul className="mt-6 pt-5 border-t border-[#181A20]/10 space-y-2.5 text-sm text-[#3E434E] flex-1">
                  {pathway.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1D3E6E] shrink-0"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPathway(pathway.title);
                      setSubmitted(false);
                      document
                        .getElementById('pathway-inquiry')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D3E6E] hover:text-[#132A4D] cursor-pointer"
                  >
                    <span>Express interest in this pathway</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Interest Form */}
      <section id="pathway-inquiry" className="bg-[#F2EFE9] border-b border-[#181A20]/10 scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-widest uppercase text-[#1D3E6E]">
                Connect With Our Team
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-medium text-[#181A20] leading-tight">
                Interested in Training, Mentorship or Employer Partnerships?
              </h2>
              <p className="mt-4 text-base text-[#3E434E] leading-relaxed">
                Whether you are looking to build new skills, mentor a young person, or collaborate
                with us on inclusive community training in Metropolitan Edmonton, we would be glad
                to hear from you.
              </p>
              <div className="mt-7 pt-6 border-t border-[#181A20]/12">
                <p className="text-sm text-[#3E434E]">
                  Looking for small-scale funding to launch your own community project?
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('micro-grants')}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D3E6E] hover:underline cursor-pointer"
                >
                  <span>Explore Community Micro-Grants</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-[#181A20]/10 rounded-lg p-7 sm:p-9">
                {submitted ? (
                  <div className="py-8 text-center space-y-4">
                    <CheckCircle2 className="w-11 h-11 text-[#3C5242] mx-auto" aria-hidden="true" />
                    <h3 className="font-serif text-2xl text-[#181A20]">
                      Your Interest Has Been Received
                    </h3>
                    <p className="text-sm text-[#3E434E] max-w-md mx-auto leading-relaxed">
                      Thank you, {name}. Our Projects & Opportunities coordinator will reach out
                      regarding <strong>{selectedPathway}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setGoals('');
                      }}
                      className="mt-2 px-5 py-2.5 rounded-md border border-[#181A20]/20 text-sm font-semibold text-[#181A20] hover:bg-[#FAF9F6] cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="proj-pathway"
                        className="block text-sm font-medium text-[#181A20]"
                      >
                        Area of Interest
                      </label>
                      <select
                        id="proj-pathway"
                        value={selectedPathway}
                        onChange={(e) => setSelectedPathway(e.target.value)}
                        className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                      >
                        {PROJECT_PATHWAYS.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                        <option value="Employer or Mentorship Partnership">
                          Employer or Mentorship Partnership
                        </option>
                      </select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="proj-name"
                          className="block text-sm font-medium text-[#181A20]"
                        >
                          Full Name
                        </label>
                        <input
                          id="proj-name"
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
                          htmlFor="proj-email"
                          className="block text-sm font-medium text-[#181A20]"
                        >
                          Email Address
                        </label>
                        <input
                          id="proj-email"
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
                        htmlFor="proj-goals"
                        className="block text-sm font-medium text-[#181A20]"
                      >
                        Tell Us About Your Goals, Skills or Accessibility Preferences
                      </label>
                      <textarea
                        id="proj-goals"
                        rows={4}
                        value={goals}
                        onChange={(e) => setGoals(e.target.value)}
                        placeholder="Share what skills you would like to explore, or how you would like to contribute..."
                        className="mt-1.5 w-full px-3.5 py-2.5 rounded-md border border-[#181A20]/20 bg-[#FAF9F6] text-sm text-[#181A20]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-md bg-[#1D3E6E] text-white text-sm font-semibold hover:bg-[#132A4D] cursor-pointer min-h-[44px]"
                    >
                      Send Pathway Inquiry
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
