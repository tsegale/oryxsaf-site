import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Anchor, Zap, Gauge } from 'lucide-react';
import { ParallaxHero, ImageCurtain } from '../components/Motion';
import { PBtLProcessFlow } from '../components/PBtLProcessFlow';
import { withBase } from '../utils/url';

const DEVELOPMENT_STAGES = [
  { stage: '01', name: 'Concept Note & Pre-Feasibility', status: 'Active Focus', active: true },
  { stage: '02', name: 'Bankable Feasibility (BFS)', status: 'Co-Development', active: false },
  { stage: '03', name: 'Final Investment Decision (FID)', status: 'Syndication Target', active: false },
  { stage: '04', name: 'Commercial 10,000 BPD Plant', status: 'Utility Scale', active: false },
];

export const TechnologyPage: React.FC = () => {
  useEffect(() => {
    if (window.location.hash === '#project-oryx') {
      const el = document.getElementById('project-oryx');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      }
    }
  }, []);

  return (
    <>
      {/* SCREEN 1: HERO SECTION (100vh) */}
      <ParallaxHero
        imageSrc="/images/generated/hero-stainless-piping.jpg"
        imageAlt="Gleaming industrial stainless-steel process piping and clean-energy synthesis heat exchangers"
        overlayClassName="bg-gradient-to-r from-[#021329]/92 via-[#042141]/72 to-[#042141]/28"
      >
        <div className="max-w-3xl">
          <h1 className="enter-item font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-[58px]">
            Engineering the Perfect Molecule.{' '}
            <span className="text-[#DAA752]">Structuring the Perfect Asset.</span>
          </h1>

          <p className="enter-item enter-delay-1 mt-6 max-w-2xl text-[17px] leading-[1.6] text-white/90 sm:text-[18px]">
            At OryxSAF Energy, we do not rely on legacy refining. We are architecting a 10,000
            barrel-per-day Power-and-Biomass-to-Liquid (PBtL) facility engineered to maximize
            carbon efficiency and self-power operations through exothermic steam recovery.
          </p>

          <div className="enter-item enter-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <a href="#project-oryx" className="btn-primary">
              <span>Inspect Project Oryx</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={withBase('/products/')} className="btn-secondary">
              <span>View Fuel Slate</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </ParallaxHero>

      {/* SCREEN 2: INTERACTIVE ANATOMY PBTL SYNTHESIS RIG & SPECS */}
      <section className="bg-[#F6F7F5] py-20 lg:min-h-[100vh] lg:py-24">
        <div className="wrap">
          <div className="mb-10 grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[42px]">
                Next-Generation PBtL Synthesis Framework.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[16px] leading-relaxed text-[#162638]">
                Traditional Biomass-to-Liquid processing suffers from severe carbon loss. Injecting
                green hydrogen directly into synthesis locks biogenic carbon into liquid jet fuel
                and dramatically expands total yields.
              </p>
            </div>
          </div>

          <PBtLProcessFlow />
        </div>
      </section>

      {/* SCREEN 3: FLAGSHIP ASSET — PROJECT ORYX (Text Left, Namport Photo Right) */}
      <section id="project-oryx" className="scroll-mt-20 bg-white py-20 lg:min-h-[100vh] lg:py-24">
        <div className="wrap">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* Left Column: Text + Calibrated Green Pillar Badges (Zero one-sided bars) */}
            <div className="lg:col-span-6 lg:pr-6">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#042141] sm:text-4xl lg:text-[44px]">
                Commercial Concept: Project Oryx.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#162638]">
                We are advancing the Project Concept Note and pre-feasibility frameworks along the
                Namibian coast to structure a bankable blueprint for global aviation decarbonization.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  {
                    icon: <Anchor className="h-5 w-5 text-[#245B32]" aria-hidden="true" />,
                    title: 'Strategic Maritime Location',
                    body: 'Planned near deep-water port infrastructure to establish direct export routes to European aviation hubs.',
                  },
                  {
                    icon: <Zap className="h-5 w-5 text-[#245B32]" aria-hidden="true" />,
                    title: 'The Green Hydrogen Nexus',
                    body: 'Co-located near emerging coastal green hydrogen developments as an anchor domestic off-taker accelerating the regional hydrogen economy.',
                  },
                  {
                    icon: <Gauge className="h-5 w-5 text-[#245B32]" aria-hidden="true" />,
                    title: 'Output Target: 10,000 BPD',
                    body: 'Conceptual processing capacity of 10,000 barrels per day yielding ReFuelEU-compliant SAF and ultra-low-emission Synthetic Diesel.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-sm border border-[#042141]/14 bg-[#F6F7F5] p-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#3D8348]/14">
                        {item.icon}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#042141]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#162638]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Pure Caption-Free Namport Aerial Photo + Development Trajectory */}
            <div className="space-y-6 lg:col-span-6">
              <ImageCurtain
                src="/images/local/namport-walvis-bay.jpg"
                alt="Aerial photograph of Namport deep-water port infrastructure in Walvis Bay, Namibia"
                aspectClass="aspect-[16/10]"
                className="border border-[#042141]/14"
              />

              <div className="rounded-sm bg-[#042141] p-6 text-white sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
                  <div>
                    <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#DAA752]">
                      Project Oryx Roadmap
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white">
                      Structured Path to FID
                    </h3>
                  </div>
                  <a href={withBase('/investors/#inquiry')} className="btn-primary">
                    <span>Partner With Us</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {DEVELOPMENT_STAGES.map((item) => (
                    <div
                      key={item.stage}
                      className={`rounded-sm border p-4 ${
                        item.active
                          ? 'border-[#4EA04C] bg-[#3D8348]/25'
                          : 'border-white/15 bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
                        <span className={item.active ? 'text-[#72C96F]' : 'text-[#DAA752]'}>
                          Stage {item.stage}
                        </span>
                        {item.active && (
                          <span className="inline-flex items-center gap-1 text-[#72C96F]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Active
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 font-display text-[15px] font-semibold text-white">
                        {item.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11.5px] text-white/75">{item.status}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
