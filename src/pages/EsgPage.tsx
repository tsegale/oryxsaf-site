import React from 'react';
import { ArrowRight, Sprout, Droplets, Trees, ShieldCheck, Landmark } from 'lucide-react';
import { ParallaxHero, ImageCurtain } from '../components/Motion';
import { withBase } from '../utils/url';

const SDG_CARDS = [
  {
    code: 'SDG 13',
    title: 'Climate Action',
    icon: '/images/sdg/E_SDG_Icons-13.jpg',
    labelColor: '#245B32',
    summary:
      'Targeting 100% drop-in Sustainable Aviation Fuel (SAF) to displace fossil Jet A-1 across the world’s hardest-to-abate transport sector.',
    metric: 'Direct Jet A-1 Displacement',
  },
  {
    code: 'SDG 15',
    title: 'Life on Land',
    icon: '/images/sdg/E_SDG_Icons-15.jpg',
    labelColor: '#245B32',
    summary:
      'Upstream encroacher-bush harvesting combats desertification and halts biodiversity loss by restoring degraded Namibian rangelands.',
    metric: 'Rangeland & Aquifer Recharge',
  },
  {
    code: 'SDG 8',
    title: 'Decent Work & Economic Growth',
    icon: '/images/sdg/E_SDG_Icons-08.jpg',
    labelColor: '#7F1534',
    summary:
      'Drives decentralized job creation, combining specialized coastal engineering careers with hundreds of rural inland biomass supply-chain jobs.',
    metric: 'Coastal + Rural Jobs',
  },
  {
    code: 'SDG 7',
    title: 'Affordable & Clean Energy',
    icon: '/images/sdg/E_SDG_Icons-07.jpg',
    labelColor: '#7D5615',
    summary:
      'Serves as an anchor domestic off-taker for utility-scale green hydrogen, catalyzing Southern Africa’s localized clean-energy economy.',
    metric: 'Anchor Green H₂ Demand',
  },
];

const RESTORATION_CYCLE = [
  {
    step: '01',
    icon: <Trees className="h-5 w-5 text-[#7D5615]" aria-hidden="true" />,
    title: 'Invasive Bush Encroachment',
    text: 'Millions of hectares across Namibia are choked by invasive woody bush, depleting aquifers and grazing capacity.',
  },
  {
    step: '02',
    icon: <Sprout className="h-5 w-5 text-[#245B32]" aria-hidden="true" />,
    title: 'Selective Sustainable Harvest',
    text: 'Non-food encroacher biomass is harvested to feed our thermal gasifiers with zero arable land conflict.',
  },
  {
    step: '03',
    icon: <Droplets className="h-5 w-5 text-[#245B32]" aria-hidden="true" />,
    title: 'Active Savannah Regeneration',
    text: 'Controlled bush thinning recharges groundwater tables and rehabilitates open native wildlife habitats.',
  },
];

export const EsgPage: React.FC = () => {
  return (
    <>
      {/* SCREEN 1: HERO SECTION (100vh) */}
      <ParallaxHero
        imageSrc="/images/local/namibia-savanna-omatako.jpg"
        imageAlt="Sweeping healthy green Namibian savannah after bush thinning near Omatako Mountains"
        imagePosition="object-center"
        overlayClassName="bg-gradient-to-r from-[#021329]/88 via-[#042141]/58 to-[#042141]/18"
      >
        <div className="max-w-3xl">
          <h1 className="enter-item font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-[60px]">
            Beyond Carbon Neutrality.{' '}
            <span className="text-[#72C96F]">Active Regeneration.</span>
          </h1>

          <p className="enter-item enter-delay-1 mt-6 max-w-2xl text-[17px] leading-[1.6] text-white/92 sm:text-[18px]">
            Decarbonization is only half of our mandate. We are structuring a Namibian clean-fuels
            supply chain that actively heals rangelands, recharges groundwater, and delivers
            measurable institutional ESG impact.
          </p>

          <div className="enter-item enter-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <a href="#rangeland" className="btn-primary">
              <span>Explore Rangeland Restoration</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={withBase('/investors/')} className="btn-secondary">
              <span>Review Governance Standards</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </ParallaxHero>

      {/* SCREEN 2: RANGELAND RESTORATION — Pure Dual Namibian Oryx Photos + 3-Step Cycle */}
      <section id="rangeland" className="scroll-mt-20 bg-white py-20 lg:min-h-[100vh] lg:py-20">
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[42px]">
                Turning an Ecological Crisis into Clean Energy.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[16px] leading-relaxed text-[#162638]">
                Rather than using arable farmland for food-competing energy crops, OryxSAF targets
                invasive woody bush across Namibia, converting active rangeland rehabilitation into
                biogenic aviation fuel feedstock.
              </p>
            </div>
          </div>

          {/* Pixel-Aligned Dual Authentic Namibian Oryx Spread (Zero Captions) */}
          <div className="mt-10 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <ImageCurtain
                src="/images/local/oryx-namibia-portrait.jpg"
                alt="Namibian Oryx standing in open wildflower savannah grassland under blue sky"
                aspectClass="aspect-[16/10] md:aspect-auto md:h-[340px] lg:h-[380px]"
              />
            </div>
            <div className="md:col-span-6">
              <ImageCurtain
                src="/images/local/oryx-herd-namibia.jpg"
                alt="Herd of Namibian Oryx grazing across healthy open grassland"
                aspectClass="aspect-[16/10] md:aspect-auto md:h-[340px] lg:h-[380px]"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {RESTORATION_CYCLE.map((item) => (
              <div
                key={item.step}
                className="rounded-sm border border-[#042141]/14 bg-[#F6F7F5] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-white shadow-xs">
                    {item.icon}
                  </span>
                  <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#455568]">
                    Phase {item.step}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#042141]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#162638]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 3: UN SUSTAINABLE DEVELOPMENT GOAL ALIGNMENT (100vh) */}
      <section className="flex min-h-[100svh] items-center border-y border-[#042141]/12 bg-[#F6F7F5] py-20 lg:h-[100vh] lg:py-20">
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[42px]">
                Measurable UN SDG Impact Alignment.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[16px] leading-relaxed text-[#162638]">
                Project Oryx integrates four core UN SDGs, structuring a bankable ESG asset built
                to meet climate fund and development finance institution criteria.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SDG_CARDS.map((sdg) => (
              <div
                key={sdg.code}
                className="flex flex-col gap-5 rounded-sm border border-[#042141]/14 bg-white p-6 sm:flex-row sm:items-start"
              >
                <div className="shrink-0">
                  <img
                    src={withBase(sdg.icon)}
                    alt={`${sdg.code}: ${sdg.title}`}
                    loading="lazy"
                    className="h-24 w-24 rounded-sm object-cover shadow-sm sm:h-28 sm:w-28"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em]"
                      style={{ color: sdg.labelColor }}
                    >
                      {sdg.code}
                    </span>
                    <span className="rounded-sm bg-[#F6F7F5] px-2.5 py-1 font-mono text-[11px] font-medium text-[#162638]">
                      {sdg.metric}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#042141]">
                    {sdg.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#162638]">{sdg.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 4: GOVERNANCE & BLENDED FINANCE — Text Left, Namibia Renewables Photo Right (100vh) */}
      <section className="flex min-h-[100svh] items-center bg-[#042141] py-20 text-white lg:h-[100vh] lg:py-20">
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pr-8">
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px]">
                Institutional Standards &amp; ESG Governance.
              </h2>

              <p className="mt-5 text-[16px] leading-[1.66] text-white/88">
                From pre-feasibility through conceptual design, OryxSAF Energy aligns its desktop
                ESG frameworks with global project-finance standards, positioning Project Oryx for
                climate equity, green hydrogen mandates, and sovereign wealth funds.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-sm border border-white/18 bg-[#021329]/55 p-5">
                  <ShieldCheck className="h-6 w-6 text-[#72C96F]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    Equator Principles (EP4)
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/80">
                    Environmental and social risk frameworks embedded from early conceptualization.
                  </p>
                </div>

                <div className="rounded-sm border border-white/18 bg-[#021329]/55 p-5">
                  <Landmark className="h-6 w-6 text-[#DAA752]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    IFC Performance Standards
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/80">
                    Aligned with IFC sustainability criteria for DFI and blended capital mandates.
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <a href={withBase('/investors/')} className="btn-primary">
                  <span>Review Capital Structure</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageCurtain
                src="/images/generated/namibia-green-hydrogen.jpg"
                alt="Southern Africa coastal renewable solar and wind infrastructure along the Namibian Atlantic coast"
                aspectClass="aspect-[16/10.5]"
                className="border border-white/15"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
