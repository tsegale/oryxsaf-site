import React, { useState } from 'react';
import { Flame, Zap, Droplets } from 'lucide-react';
import { PBtLAnatomyFigure } from './iso/PBtLAnatomyFigure';
import { withBase } from '../utils/url';

interface Stage {
  id: string;
  step: string;
  title: string;
  inputLabel: string;
  outputLabel: string;
  summary: string;
  specs: { label: string; value: string }[];
  image: string;
  imageAlt: string;
}

const STAGES: Stage[] = [
  {
    id: 'gasification',
    step: '01',
    title: 'Thermal Gasification',
    inputLabel: 'Encroacher Woody Biomass',
    outputLabel: 'CO-Rich Biogenic Syngas',
    summary:
      'Organic Namibian encroacher biomass enters an oxygen-starved thermal reactor, extracting concentrated biogenic syngas rich in Carbon Monoxide (CO).',
    specs: [
      { label: 'Feedstock Base', value: 'Non-Food Encroacher Bush' },
      { label: 'Reaction Mode', value: '850 °C Oxygen-Starved' },
      { label: 'Primary Output', value: 'Biogenic CO Syngas' },
    ],
    image: '/images/local/namibia-savanna-omatako.jpg',
    imageAlt: 'Sustainably thinned Namibian savannah biomass rangeland near Omatako Mountains',
  },
  {
    id: 'hydrogen',
    step: '02',
    title: 'Green Hydrogen Integration',
    inputLabel: 'Coastal Electrolytic H₂',
    outputLabel: '2.1:1 Stoichiometric H₂:CO',
    summary:
      'External coastal green hydrogen is injected into the synthesis loop to eliminate carbon loss, locking biogenic carbon into liquid fuel rather than venting CO₂.',
    specs: [
      { label: 'Hydrogen Source', value: 'Co-Located Solar & Wind H₂' },
      { label: 'Stoichiometric Lock', value: 'Eliminates Carbon Venting' },
      { label: 'Yield Advantage', value: 'Maximized Carbon Efficiency' },
    ],
    image: '/images/generated/namibia-green-hydrogen.jpg',
    imageAlt: 'Coastal Namibian solar photovoltaic arrays and wind turbines for green hydrogen',
  },
  {
    id: 'fischer-tropsch',
    step: '03',
    title: 'Fischer-Tropsch Synthesis',
    inputLabel: 'Balanced Syngas + H₂',
    outputLabel: 'ASTM D7566 SAF & Diesel',
    summary:
      'Catalytic reactors synthesize balanced gas into drop-in hydrocarbons while capturing intense exothermic reaction heat to drive internal steam turbines powering the plant.',
    specs: [
      { label: 'Target Capacity', value: '10,000 Barrels / Day' },
      { label: 'Thermal Power Loop', value: 'Internal Steam Turbines' },
      { label: 'Fuel Compliance', value: 'ASTM D7566 / ReFuelEU' },
    ],
    image: '/images/local/stainless-steel-piping.jpg',
    imageAlt: 'Precision modular stainless-steel catalytic reactor piping',
  },
];

export const PBtLProcessFlow: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STAGES[activeIdx];

  return (
    <div className="space-y-8">
      {/* Top Row: Live Interactive Isometric Anatomy Test Rig (Signature Moment) */}
      <PBtLAnatomyFigure activeIdx={activeIdx} onSelectPhase={setActiveIdx} />

      {/* Bottom Row: Synchronized Stage Specification Split (Text Left, Real Photo Right) */}
      <div className="overflow-hidden rounded-sm border border-[#042141]/14 bg-white">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#245B32]">
                {activeIdx === 0 && <Flame className="h-4 w-4 text-[#7D5615]" aria-hidden="true" />}
                {activeIdx === 1 && <Zap className="h-4 w-4 text-[#245B32]" aria-hidden="true" />}
                {activeIdx === 2 && <Droplets className="h-4 w-4 text-[#7D5615]" aria-hidden="true" />}
                <span>
                  {current.inputLabel} → {current.outputLabel}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-semibold text-[#042141] sm:text-3xl">
                Step {current.step}: {current.title}
              </h3>

              <p className="mt-4 text-[16px] leading-relaxed text-[#162638]">{current.summary}</p>
            </div>

            <div className="mt-7 grid gap-4 border-t border-[#042141]/12 pt-5 sm:grid-cols-3">
              {current.specs.map((spec) => (
                <div key={spec.label}>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#455568]">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-[14.5px] font-semibold text-[#042141]">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="min-h-[260px] overflow-hidden bg-[#021329] lg:col-span-6 lg:min-h-[320px]">
            <img
              src={withBase(current.image)}
              alt={current.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
