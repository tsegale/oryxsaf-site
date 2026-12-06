import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Scale,
  Landmark,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { ParallaxHero, ImageCurtain } from '../components/Motion';
import { ReFuelEUChart } from '../components/ReFuelEUChart';
import { withBase } from '../utils/url';

const CAPITAL_LAYERS = [
  {
    tier: 'Tier 01',
    name: 'Early-Stage Development Funding',
    source: 'Pre-Feasibility · BFS Co-Development',
    tone: 'bg-[#245B32] text-white',
  },
  {
    tier: 'Tier 02',
    name: 'Blended Finance & Climate Vehicles',
    source: 'Global DFIs · Regional Green Hydrogen Mandates',
    tone: 'bg-[#CA9238] text-[#021329]',
  },
  {
    tier: 'Tier 03',
    name: 'Long-Term Institutional Equity',
    source: 'Infrastructure Funds · Sovereign & Strategic Equity',
    tone: 'bg-[#0A2E57] text-white',
  },
  {
    tier: 'Tier 04',
    name: 'Senior Debt Syndication',
    source: 'Target DSCR Protected by Fixed-Volume SAF Off-Take',
    tone: 'bg-[#042141] text-white',
  },
];

const ECOSYSTEM_PARTNERS = [
  {
    tag: 'Upstream Energy',
    title: 'Green Hydrogen Developers',
    image: '/images/generated/namibia-green-hydrogen.jpg',
    imageAlt: 'Coastal Namibian solar and wind green hydrogen infrastructure',
    body: 'Structuring "over-the-fence" supply agreements and acting as a guaranteed domestic off-taker to provide the bankable revenue stream hydrogen developers need for financial close.',
  },
  {
    tag: 'Midstream Delivery',
    title: 'Technology & EPC Partners',
    image: '/images/local/stainless-steel-piping.jpg',
    imageAlt: 'High-precision stainless steel catalytic synthesis piping',
    body: 'Collaborating with tier-one EPC leaders in thermal biomass gasification and reactor integration to lock in rigorous engineering performance guarantees.',
  },
  {
    tag: 'Feedstock Security',
    title: 'Biomass Aggregators',
    image: '/images/local/namibia-savanna-omatako.jpg',
    imageAlt: 'Namibian savannah rangeland biomass restoration',
    body: 'Mandating long-term supply frameworks with established agricultural and logistics consortiums to secure a continuous, sustainable encroacher-bush harvest.',
  },
];

const INQUIRY_TYPES = [
  'Development Funding',
  'Equity Investment',
  'SAF Off-Take',
  'Hydrogen Supply',
  'EPC & Technology Licensing',
  'General Corporate Inquiry',
];

export const InvestorsPage: React.FC = () => {
  const [formState, setFormState] = useState({
    fullName: '',
    organization: '',
    email: '',
    inquiryType: INQUIRY_TYPES[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (window.location.hash === '#inquiry') {
      const el = document.getElementById('inquiry');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* SCREEN 1: HERO SECTION (100vh) */}
      <ParallaxHero
        imageSrc="/images/local/corporate-glass-towers.jpg"
        imageAlt="Modern glass and steel corporate towers rising into a clear sky"
        overlayClassName="bg-gradient-to-r from-[#021329]/92 via-[#042141]/80 to-[#042141]/45"
      >
        <div className="max-w-3xl">
          <h1 className="enter-item font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-[60px]">
            Capitalizing the Future of Clean Flight.
          </h1>

          <p className="enter-item enter-delay-1 mt-6 max-w-2xl text-[17px] leading-[1.6] text-white/90 sm:text-[18px]">
            Operating at the intersection of proven chemical engineering, legislated EU off-take
            markets, and tier-one ESG mandates. We are evaluating strategic partnerships to
            co-develop Project Oryx through Bankable Feasibility Studies (BFS) and Final
            Investment Decision (FID).
          </p>

          <div className="enter-item enter-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <a href="#inquiry" className="btn-primary">
              <span>Initiate Corporate Inquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#offtake" className="btn-secondary">
              <span>Inspect ReFuelEU Demand</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </ParallaxHero>

      {/* SCREEN 2: CAPITAL STRUCTURE & PROJECT FINANCE (100vh) */}
      <section className="flex min-h-[100svh] items-center bg-white py-20 lg:h-[100vh] lg:py-20">
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pr-8">
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[42px]">
                De-Risked Infrastructure Capital Stack.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#162638]">
                Scaling synthetic aviation fuel requires a multi-tiered capital stack structured to
                absorb development funding, blended finance, institutional equity, and senior debt
                syndication.
              </p>

              <div className="mt-7 space-y-2.5">
                {CAPITAL_LAYERS.map((layer) => (
                  <div key={layer.tier} className={`rounded-sm p-4 ${layer.tone}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] opacity-90">
                        {layer.tier}
                      </span>
                      <span className="font-mono text-[11px] opacity-90">{layer.source}</span>
                    </div>
                    <p className="mt-1 font-display text-[16px] font-semibold">{layer.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              {[
                {
                  icon: <Scale className="h-5 w-5 text-[#DAA752]" aria-hidden="true" />,
                  code: 'DSCR Optimization',
                  title: 'Financial Fundamentals',
                  body: 'Prioritizes asset-light upstream supply chains paired with proven midstream Fischer-Tropsch technology to target attractive Debt Service Coverage Ratios (DSCR).',
                },
                {
                  icon: <Landmark className="h-5 w-5 text-[#72C96F]" aria-hidden="true" />,
                  code: 'DFI & Climate Vehicles',
                  title: 'Blended Finance Alignment',
                  body: 'Early-stage development is structured in direct alignment with the investment mandates of global Development Finance Institutions (DFIs) and regional climate vehicles.',
                },
                {
                  icon: <Building2 className="h-5 w-5 text-[#DAA752]" aria-hidden="true" />,
                  code: 'Namibian Industrial Corridors',
                  title: 'Fiscal Optimization',
                  body: 'Targets strategic Namibian industrial corridors leveraging capital allowances, favorable corporate tax frameworks, and manufacturing export-duty exemptions.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-sm border border-[#042141]/14 bg-[#F6F7F5] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#042141]">
                        {card.icon}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#042141]">
                        {card.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#455568]">
                      {card.code}
                    </span>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#162638]">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 3: COMMERCIAL OFF-TAKE SECURITY + REFUELEU CHART (100vh) */}
      <section
        id="offtake"
        className="flex min-h-[100svh] scroll-mt-20 items-center border-y border-white/10 bg-[#042141] py-20 text-white lg:h-[100vh] lg:py-20"
      >
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pr-8">
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px]">
                ReFuelEU Regulated Aviation Market.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-white/88">
                A clean fuel asset is only as bankable as its off-take demand. Our revenue model is
                anchored by binding European Union blending legislation.
              </p>

              <div className="mt-7 space-y-4">
                <div className="rounded-sm border border-white/18 bg-[#021329]/55 p-5">
                  <div className="flex items-center gap-2 font-semibold text-[#DAA752]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    <h3>The ReFuelEU Aviation Mandate</h3>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-white/85">
                    EU law mandates escalating SAF blends at every EU airport, including a strict
                    synthetic aviation fuel sub-mandate scaling from 1.2% in 2030 to 35% by 2050.
                  </p>
                </div>

                <div className="rounded-sm border border-white/18 bg-[#021329]/55 p-5">
                  <div className="flex items-center gap-2 font-semibold text-[#72C96F]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    <h3>Penalty-Backed Revenue Stability</h3>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-white/85">
                    Airlines face severe financial penalties for non-compliance. OryxSAF is
                    structuring fixed-volume, long-term off-take agreements with airline ventures
                    and fuel syndicates to protect future debt lenders.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ReFuelEUChart dark />
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 4: STRATEGIC ECOSYSTEM PARTNERSHIPS (100vh) */}
      <section className="flex min-h-[100svh] items-center border-b border-[#042141]/12 bg-[#F6F7F5] py-20 lg:h-[100vh] lg:py-20">
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[42px]">
                Value-Chain Industrial Partnerships.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[16px] leading-relaxed text-[#162638]">
                Commercial execution integrates tier-one green hydrogen developers, EPC contractors,
                and Namibian biomass aggregators across Southern Africa.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ECOSYSTEM_PARTNERS.map((partner) => (
              <article
                key={partner.title}
                className="group overflow-hidden rounded-sm border border-[#042141]/14 bg-white"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#042141]">
                  <img
                    src={withBase(partner.image)}
                    alt={partner.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#7D5615]">
                    {partner.tag}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#042141]">
                    {partner.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#162638]">
                    {partner.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 5: INVESTOR & PARTNER PORTAL — Text + Photo Left, Form Right (100vh) */}
      <section
        id="inquiry"
        className="flex min-h-[100svh] scroll-mt-20 items-center bg-white py-20 lg:h-[100vh] lg:py-20"
      >
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pr-8">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[42px]">
                Initiate Corporate Inquiry.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#162638]">
                Accepting inquiries from qualified infrastructure funds, DFIs, airline off-takers,
                and tier-one EPC providers regarding BFS co-development and future syndication.
              </p>

              <div className="mt-7">
                <ImageCurtain
                  src="/images/local/namport-walvis-bay.jpg"
                  alt="Walvis Bay deep-water maritime export corridor in Namibia"
                  aspectClass="aspect-[16/10]"
                  className="border border-[#042141]/14"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-sm border border-[#042141]/15 bg-[#F6F7F5] p-6 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#245B32]/15 text-[#245B32]">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <p className="mt-5 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#245B32]">
                      Corporate Inquiry Logged
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#042141]">
                      Thank You, {formState.fullName}
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#162638]">
                      Your <strong className="font-semibold">{formState.inquiryType}</strong>{' '}
                      inquiry for <strong className="font-semibold">{formState.organization}</strong>{' '}
                      has been received by the OryxSAF Energy Development Desk.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({
                          fullName: '',
                          organization: '',
                          email: '',
                          inquiryType: INQUIRY_TYPES[0],
                          message: '',
                        });
                      }}
                      className="btn-secondary mt-7"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#042141]"
                        >
                          Full Name &amp; Title *
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          placeholder="Full Name, Title"
                          value={formState.fullName}
                          onChange={(e) =>
                            setFormState({ ...formState, fullName: e.target.value })
                          }
                          className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#042141]/25 bg-white px-3.5 py-2.5 text-[14.5px] text-[#042141] placeholder:text-[#455568]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="organization"
                          className="block font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#042141]"
                        >
                          Organization / Company *
                        </label>
                        <input
                          id="organization"
                          type="text"
                          required
                          placeholder="Fund, Airline, DFI, or EPC"
                          value={formState.organization}
                          onChange={(e) =>
                            setFormState({ ...formState, organization: e.target.value })
                          }
                          className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#042141]/25 bg-white px-3.5 py-2.5 text-[14.5px] text-[#042141] placeholder:text-[#455568]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="block font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#042141]"
                        >
                          Corporate Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          placeholder="name@company.example"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#042141]/25 bg-white px-3.5 py-2.5 text-[14.5px] text-[#042141] placeholder:text-[#455568]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiryType"
                          className="block font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#042141]"
                        >
                          Inquiry Type *
                        </label>
                        <select
                          id="inquiryType"
                          value={formState.inquiryType}
                          onChange={(e) =>
                            setFormState({ ...formState, inquiryType: e.target.value })
                          }
                          className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#042141]/25 bg-white px-3.5 py-2.5 text-[14.5px] text-[#042141]"
                        >
                          {INQUIRY_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#042141]"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        required
                        placeholder="Share your mandate, off-take volume interest, or co-development scope."
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="mt-1.5 w-full resize-y rounded-sm border border-[#042141]/25 bg-white px-3.5 py-2.5 text-[14.5px] text-[#042141] placeholder:text-[#455568]"
                      />
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                      <span className="font-mono text-[11.5px] text-[#455568]">
                        Institutional correspondence only
                      </span>
                      <button type="submit" className="btn-primary w-full sm:w-auto">
                        <span>Submit Inquiry</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
