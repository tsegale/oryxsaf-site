import React from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Compass, Globe2, Anchor } from 'lucide-react';
import { ParallaxHero, ImageCurtain } from '../components/Motion';
import { withBase } from '../utils/url';
import {
  SynthesisPillarIcon,
  DropInPillarIcon,
  CircularEcologyPillarIcon,
} from '../components/BrandIcons';

const CORE_PILLARS = [
  {
    number: '01',
    title: 'Next-Gen Synthesis',
    subtitle: 'PBtL Carbon Maximization',
    description:
      'Proprietary integration of thermal biomass gasification and Fischer-Tropsch chemistry to maximize carbon capture and fuel conversion.',
    image: '/images/local/stainless-steel-piping.jpg',
    imageAlt: 'Stainless-steel industrial synthesis piping',
    icon: <SynthesisPillarIcon className="h-12 w-12 shrink-0" />,
    link: '/technology/',
  },
  {
    number: '02',
    title: 'Drop-In Ready',
    subtitle: 'Global Aviation Standards',
    description:
      'Producing synthetic fuels fully compliant with strict international ASTM aviation standards and European ReFuelEU mandates.',
    image: '/images/local/jet-engine-tarmac.jpg',
    imageAlt: 'Commercial jet engine turbine on airport tarmac',
    icon: <DropInPillarIcon className="h-12 w-12 shrink-0" />,
    link: '/products/',
  },
  {
    number: '03',
    title: 'Circular Ecology',
    subtitle: 'Active Savannah Regeneration',
    description:
      'Utilizing sustainably harvested, non-food-competing biomass to actively restore ecosystems while producing high-value fuel.',
    image: '/images/local/namibia-savanna-omatako.jpg',
    imageAlt: 'Restored Namibian savannah at Omatako Mountains after bush thinning',
    icon: <CircularEcologyPillarIcon className="h-12 w-12 shrink-0" />,
    link: '/esg/',
  },
];

export const HomePage: React.FC = () => {
  return (
    <>
      {/* SCREEN 1: FULL-BLEED HERO (100vh) */}
      <ParallaxHero
        imageSrc="/images/generated/hero-airliner-ascend.jpg"
        imageAlt="Modern commercial airliner ascending into a clear bright blue sky"
        imagePosition="object-[68%_45%]"
      >
        <h1 className="enter-item font-display text-3xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-[64px]">
          Fueling the Future of Zero-Emission Flight.
        </h1>

        <p className="enter-item enter-delay-1 mt-5 max-w-xl text-[16px] leading-[1.6] text-white/90 sm:text-[18px]">
          OryxSAF Energy develops commercial-scale 10,000 BPD Power-and-Biomass-to-Liquid plants
          along Namibia’s Walvis Bay corridor, converting biogenic carbon and green hydrogen into
          ASTM D7566 drop-in sustainable aviation fuel.
        </p>

        <div className="enter-item enter-delay-2 mt-7 flex flex-wrap items-center gap-3.5 sm:mt-9">
          <a href={withBase('/technology/')} className="btn-primary">
            <span>Explore Our Technology</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a href={withBase('/investors/')} className="btn-secondary">
            <span>View Investor Opportunities</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Quiet calibrated flight-corridor horizon sweep (paused under reduced-motion) */}
        <div
          className="enter-item enter-delay-3 mt-10 flex max-w-md items-center gap-4 text-[12px] font-mono tracking-[0.08em] text-white/75"
          aria-hidden="true"
        >
          <span>10,000 BPD</span>
          <div className="relative h-[2px] flex-1 overflow-hidden bg-white/20">
            <div className="horizon-pulse h-full w-1/3 bg-[#DAA752]" />
          </div>
          <span>ASTM D7566</span>
        </div>
      </ParallaxHero>

      {/* SCREEN 2: THE AVIATION DECARBONIZATION IMPERATIVE — Top-Aligned 6/6 Split */}
      <section className="flex min-h-[100svh] items-center bg-white py-20 lg:h-[100vh] lg:py-20">
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* Left Column: Text */}
            <div className="lg:col-span-6 lg:pr-8">
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[44px]">
                The World Cannot Wait. Neither Can Aviation.
              </h2>

              <p className="mt-5 text-[16px] leading-[1.66] text-[#162638]">
                Global aviation faces an immediate, legislative mandate to decarbonize, while
                agricultural biofuels remain constrained by land-use and food-security limits.
                OryxSAF engineers synthetic aviation fuels that drop straight into existing fleets.
              </p>

              <div className="mt-6 space-y-3.5 border-t border-[#042141]/12 pt-6">
                {[
                  {
                    title: 'Zero Aircraft Modifications',
                    detail: 'Direct ASTM D7566 drop-in fuel engineered for current jet engines.',
                  },
                  {
                    title: 'Global Refueling Infrastructure',
                    detail: 'Immediate compatibility with existing airport pipelines and hydrants.',
                  },
                  {
                    title: 'Non-Food Biogenic Feedstock',
                    detail: 'Invasive encroacher woody bush paired with coastal green hydrogen.',
                  },
                ].map((point) => (
                  <div key={point.title} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#245B32]" aria-hidden="true" />
                    <p className="text-[16px] leading-snug text-[#162638]">
                      <strong className="font-semibold text-[#042141]">{point.title}:</strong>{' '}
                      {point.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a href={withBase('/products/')} className="btn-secondary">
                  <span>Inspect Fuel Specifications</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Dual Clean Editorial Photos (Zero Captions, Zero Repeats) */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
              <ImageCurtain
                src="/images/local/aircraft-wing-sky.jpg"
                alt="Commercial aircraft wing soaring above clouds in clear blue sky"
                aspectClass="aspect-[3/4]"
              />
              <div className="flex flex-col justify-between gap-6">
                <ImageCurtain
                  src="/images/generated/product-naphtha-lab.jpg"
                  alt="Water-white synthetic aviation fuel hydrocarbons in borosilicate laboratory glassware"
                  aspectClass="aspect-[4/3]"
                />
                <div className="rounded-sm border border-[#042141]/14 bg-[#F6F7F5] p-6">
                  <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D5615]">
                    ReFuelEU Mandate Floor
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold text-[#042141] tabular-nums">
                    35% Synthetic e-SAF
                  </p>
                  <p className="mt-2 text-[16px] leading-snug text-[#162638]">
                    Binding European aviation share required by 2050 under Regulation (EU)
                    2023/2405.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 3: OUR CORE PILLARS — Equal-Edge 3-Column Showcase (100vh) */}
      <section className="flex min-h-[100svh] items-center border-y border-[#042141]/12 bg-[#F6F7F5] py-20 lg:h-[100vh] lg:py-20">
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[42px]">
                Sustainable Aviation Fuel Pillars.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[16px] leading-relaxed text-[#162638]">
                Three integrated engineering and ecological advantages connecting Namibian biomass
                restoration directly to commercial aviation decarbonization.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CORE_PILLARS.map((pillar) => (
              <a
                key={pillar.title}
                href={withBase(pillar.link)}
                className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#042141]/14 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CA9238] hover:shadow-[0_18px_40px_rgba(4,33,65,0.09)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#042141]">
                  <img
                    src={withBase(pillar.image)}
                    alt={pillar.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3.5">
                    {pillar.icon}
                    <div>
                      <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#245B32]">
                        {pillar.number} · {pillar.subtitle}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-semibold text-[#042141]">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 flex-1 text-[16px] leading-relaxed text-[#162638]">
                    {pillar.description}
                  </p>

                  <div className="mt-5 flex min-h-[44px] items-center justify-between border-t border-[#042141]/12 pt-3 font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#042141] transition-colors group-hover:text-[#7D5615]">
                    <span>Read {pillar.title}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 4: FLAGSHIP DEVELOPMENT CALLOUT — Text Left, Namibia Mosaic Right (100vh) */}
      <section className="flex min-h-[100svh] items-center bg-[#042141] py-20 text-white lg:h-[100vh] lg:py-20">
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pr-8">
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px]">
                Project Oryx: Namibian Coastal Blueprint.
              </h2>

              <p className="mt-5 text-[16px] leading-[1.66] text-white/88">
                From natural capital to global markets: our inaugural commercial-scale PBtL asset
                combines Namibian biogenic carbon, coastal green hydrogen potential, and direct
                deep-water Atlantic export lanes.
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3.5">
                  <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#72C96F]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Namibian Biomass Feedstock
                    </h3>
                    <p className="mt-0.5 text-[16px] text-white/82">
                      Sustainably harvested encroacher bush restoring degraded Namibian rangelands.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-[#DAA752]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Namibia Green Hydrogen Fuel Supply
                    </h3>
                    <p className="mt-0.5 text-[16px] text-white/82">
                      Co-located near coastal solar and wind corridors as a bankable H₂ off-taker.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Anchor className="mt-0.5 h-5 w-5 shrink-0 text-[#DAA752]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Walvis Bay Aviation Fuel Port
                    </h3>
                    <p className="mt-0.5 text-[16px] text-white/82">
                      Walvis Bay deep-water port access serving European aviation hubs directly.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <a href={withBase('/technology/#project-oryx')} className="btn-primary">
                  <span>Explore Project Oryx</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid gap-4 lg:col-span-6">
              <ImageCurtain
                src="/images/local/namport-walvis-bay.jpg"
                alt="Aerial drone view of Namport deep-water maritime port in Walvis Bay, Namibia"
                aspectClass="aspect-[16/9.2]"
                className="border border-white/15"
              />
              <div className="grid grid-cols-2 gap-4">
                <ImageCurtain
                  src="/images/generated/namibia-green-hydrogen.jpg"
                  alt="Coastal Namibian solar photovoltaic arrays and wind turbines for green hydrogen"
                  aspectClass="aspect-[16/10]"
                  className="border border-white/15"
                />
                <ImageCurtain
                  src="/images/local/oryx-namibia-portrait.jpg"
                  alt="Namibian Oryx standing on open savannah grassland"
                  aspectClass="aspect-[16/10]"
                  className="border border-white/15"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
