import React, { useState } from 'react';
import {
  ArrowRight,
  Plane,
  Ship,
  FlaskConical,
  CheckCircle2,
  Truck,
  HardHat,
  Recycle,
} from 'lucide-react';
import { ParallaxHero, ImageCurtain } from '../components/Motion';
import { withBase } from '../utils/url';

const PRODUCT_SLATE = [
  {
    id: 'saf',
    code: 'FRACTION 01 · PRIMARY CORE',
    name: 'Aviation Fuel (SAF)',
    standard: 'ASTM D7566 · ReFuelEU',
    anchor: '#product-saf',
  },
  {
    id: 'diesel',
    code: 'FRACTION 02 · HEAVY DISTILLATE',
    name: 'Synthetic Diesel',
    standard: 'EN15940 · ASTM D975',
    anchor: '#product-diesel',
  },
  {
    id: 'naphtha',
    code: 'FRACTION 03 · LIGHT FRACTION',
    name: 'Synthetic Naphtha',
    standard: 'Fossil-Free Chemical Feedstock',
    anchor: '#product-naphtha',
  },
];

export const ProductsPage: React.FC = () => {
  const [selectedSlate, setSelectedSlate] = useState<string>('saf');

  const scrollToProduct = (id: string, anchor: string) => {
    setSelectedSlate(id);
    const el = document.querySelector(anchor);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* SCREEN 1: HERO SECTION (100vh) */}
      <ParallaxHero
        imageSrc="/images/local/jet-engine-tarmac.jpg"
        imageAlt="Close-up of a commercial jet engine turbine on the tarmac"
        imagePosition="object-[36%_50%]"
        overlayClassName="bg-gradient-to-r from-[#021329]/92 via-[#042141]/74 to-[#042141]/25"
      >
        <div className="max-w-3xl">
          <h1 className="enter-item font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-[60px]">
            Multi-Sector Decarbonization Fuels.
          </h1>

          <p className="enter-item enter-delay-1 mt-6 max-w-2xl text-[17px] leading-[1.6] text-white/90 sm:text-[18px]">
            While our primary mandate is decarbonizing global aviation, our modeled 10,000 BPD
            Fischer-Tropsch synthesis yields a diversified slate of drop-in fuels engineered for
            the world’s hardest-to-abate transport and chemical sectors.
          </p>

          <div className="enter-item enter-delay-2 mt-9 flex flex-wrap items-center gap-3">
            {PRODUCT_SLATE.map((item) => {
              const active = selectedSlate === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToProduct(item.id, item.anchor)}
                  className={active ? 'btn-primary' : 'btn-secondary'}
                >
                  <span>{item.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </ParallaxHero>

      {/* SCREEN 2: SUSTAINABLE AVIATION FUEL (SAF) — Text Left, Pure Photo Right */}
      <section
        id="product-saf"
        className="flex min-h-[100svh] scroll-mt-20 items-center bg-white py-20 lg:h-[100vh] lg:py-20"
      >
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pr-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#042141] text-[#DAA752]">
                  <Plane className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#245B32]">
                  Primary Commercial Revenue Driver
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[42px]">
                SAF: The Future of Flight.
              </h2>

              <p className="mt-4 text-[16px] leading-[1.64] text-[#162638]">
                Planned as a premium synthetic kerosene engineered to cut lifecycle greenhouse gas
                emissions by up to 100% compared to conventional fossil Jet A-1.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 border-y border-[#042141]/12 py-5 sm:gap-4">
                <div>
                  <p className="whitespace-nowrap font-mono text-[17px] font-semibold text-[#245B32] tabular-nums sm:text-2xl">
                    Up to 100%
                  </p>
                  <p className="mt-1 text-[13px] text-[#455568]">Lifecycle GHG Cut</p>
                </div>
                <div>
                  <p className="whitespace-nowrap font-mono text-[17px] font-semibold text-[#042141] tabular-nums sm:text-2xl">
                    D7566
                  </p>
                  <p className="mt-1 text-[13px] text-[#455568]">ASTM Aviation Spec</p>
                </div>
                <div>
                  <p className="whitespace-nowrap font-mono text-[17px] font-semibold text-[#7D5615] tabular-nums sm:text-2xl">
                    0 Mods
                  </p>
                  <p className="mt-1 text-[13px] text-[#455568]">Engine &amp; Airport Ready</p>
                </div>
              </div>

              <div className="mt-6 space-y-3.5">
                <div className="rounded-sm border border-[#042141]/14 bg-[#F6F7F5] p-5">
                  <div className="flex items-center gap-2 font-semibold text-[#042141]">
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#245B32]" aria-hidden="true" />
                    <h3>Drop-In Ready</h3>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#162638]">
                    Complies with strict international ASTM D7566 aviation fuel standards,
                    requiring zero modifications to aircraft engines or airport refueling networks.
                  </p>
                </div>

                <div className="rounded-sm border border-[#042141]/14 bg-[#F6F7F5] p-5">
                  <div className="flex items-center gap-2 font-semibold text-[#042141]">
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#7D5615]" aria-hidden="true" />
                    <h3>Regulatory Compliance</h3>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#162638]">
                    Structured to give global airline consortiums a fixed-volume pathway to meet
                    the EU’s ReFuelEU Aviation blending mandates.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageCurtain
                src="/images/local/aircraft-wing-sky.jpg"
                alt="Commercial airplane wing slicing through a clear blue sky above clouds"
                aspectClass="aspect-[4/4.2]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 3: SYNTHETIC DIESEL — Text Left, Pure Cargo Ship Photo Right */}
      <section
        id="product-diesel"
        className="flex min-h-[100svh] scroll-mt-20 items-center border-y border-[#042141]/12 bg-[#F6F7F5] py-20 lg:h-[100vh] lg:py-20"
      >
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pr-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#042141] text-[#DAA752]">
                  <Ship className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#455568]">
                  Heavier Hydrocarbon Distillate
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[42px]">
                Synthetic Diesel: Decarbonizing Heavy Industry.
              </h2>

              <p className="mt-4 text-[16px] leading-[1.64] text-[#162638]">
                Upgraded from the heavier synthesis fraction into an ultra-low-emission diesel,
                free of sulfur and aromatics, ready to drop directly into heavy industrial fleets.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  { icon: <Truck className="h-4 w-4" aria-hidden="true" />, label: 'Heavy Trucking' },
                  { icon: <HardHat className="h-4 w-4" aria-hidden="true" />, label: 'Mining Operations' },
                  { icon: <Ship className="h-4 w-4" aria-hidden="true" />, label: 'Maritime Shipping' },
                ].map((sector) => (
                  <span
                    key={sector.label}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#042141]/18 bg-white px-3.5 py-2 font-mono text-[12px] font-medium text-[#042141]"
                  >
                    <span className="text-[#7D5615]">{sector.icon}</span>
                    {sector.label}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-3.5">
                <div className="rounded-sm border border-[#042141]/14 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-[#042141]">The Heavy Freight Solution</h3>
                    <span className="font-mono text-[11.5px] font-semibold text-[#245B32]">
                      EN15940 · ASTM D975
                    </span>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#162638]">
                    Modeled free of sulfur and aromatics, acting as a direct drop-in replacement
                    for conventional fossil diesel under global fuel standards.
                  </p>
                </div>

                <div className="rounded-sm border border-[#042141]/14 bg-white p-5">
                  <h3 className="font-semibold text-[#042141]">Immediate Fleet Impact</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#162638]">
                    Enables hard-to-electrify trucking, Namibian mining haulage, and maritime
                    logistics to decarbonize immediately without replacing existing fleets.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageCurtain
                src="/images/local/cargo-ship-sea.jpg"
                alt="Commercial cargo vessels sailing across open ocean waters"
                aspectClass="aspect-[4/3.4]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 4: SYNTHETIC NAPHTHA — Text Left, Pure Lab Glassware Photo Right */}
      <section
        id="product-naphtha"
        className="flex min-h-[100svh] scroll-mt-20 items-center bg-white py-20 lg:h-[100vh] lg:py-20"
      >
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pr-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#245B32] text-white">
                  <FlaskConical className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#245B32]">
                  Lightest Liquid Hydrocarbon Fraction
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[42px]">
                Synthetic Naphtha: Green Chemical Feedstock.
              </h2>

              <p className="mt-4 text-[16px] leading-[1.64] text-[#162638]">
                The lightest liquid fraction planned in our refining slate delivers both a premium
                fossil-free export stream and commercial yield flexibility.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-sm border border-[#042141]/14 bg-[#F6F7F5] p-5">
                  <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#7D5615]">
                    Pathway A · Global Export
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#042141]">
                    Petrochemical Foundation
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#162638]">
                    Exported as a fossil-free feedstock for manufacturing sustainable plastics,
                    resins, and next-generation industrial materials.
                  </p>
                </div>

                <div className="rounded-sm border border-[#245B32]/30 bg-[#F2F9F3] p-5">
                  <p className="flex items-center gap-1.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#245B32]">
                    <Recycle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pathway B · Internal Loop</span>
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#042141]">
                    Operational Agility
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#162638]">
                    Contracted via off-take with chemical manufacturers or recycled directly back
                    into refining to maximize primary SAF output.
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <a href={withBase('/investors/#inquiry')} className="btn-primary">
                  <span>Request Off-Take Briefing</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageCurtain
                src="/images/generated/product-naphtha-lab.jpg"
                alt="Crystal-clear water-white synthetic liquid hydrocarbon fuel in borosilicate laboratory glassware"
                aspectClass="aspect-[4/3.3]"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
