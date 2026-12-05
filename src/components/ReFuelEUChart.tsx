import React, { useState } from 'react';

interface Milestone {
  year: string;
  totalSaf: number;
  eSaf: number;
  note: string;
}

const MILESTONES: Milestone[] = [
  {
    year: '2025',
    totalSaf: 2,
    eSaf: 0,
    note: 'Initial EU airport SAF blending mandate takes legal effect across member states.',
  },
  {
    year: '2030',
    totalSaf: 6,
    eSaf: 1.2,
    note: 'Legally binding Synthetic Aviation Fuel (e-SAF) sub-mandate begins at 1.2% (2030 to 2031 average).',
  },
  {
    year: '2032',
    totalSaf: 6,
    eSaf: 2.0,
    note: 'Synthetic sub-mandate steps up to a fixed 2.0% floor for 2032 to 2034.',
  },
  {
    year: '2035',
    totalSaf: 20,
    eSaf: 5.0,
    note: 'Total SAF triples to 20% with 5.0% strictly reserved for synthetic aviation fuels.',
  },
  {
    year: '2040',
    totalSaf: 34,
    eSaf: 10.0,
    note: '10% synthetic e-SAF sub-mandate drives multi-million-tonne annual structural demand.',
  },
  {
    year: '2045',
    totalSaf: 42,
    eSaf: 15.0,
    note: 'Synthetic kerosene reaches 15% of EU jet fuel supply alongside strict penalties.',
  },
  {
    year: '2050',
    totalSaf: 70,
    eSaf: 35.0,
    note: '70% total SAF mandate, with synthetic e-SAF accounting for half of all required SAF.',
  },
];

export const ReFuelEUChart: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(3);
  const active = MILESTONES[selectedIdx];

  return (
    <div
      className={`rounded-sm border p-6 sm:p-7 ${
        dark
          ? 'border-white/18 bg-[#021329] text-white'
          : 'border-[#042141]/14 bg-white text-[#042141]'
      }`}
    >
      <div className="flex flex-col justify-between gap-4 border-b border-current/15 pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#DAA752]">
            Regulation (EU) 2023/2405
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">
            ReFuelEU Aviation Mandate Trajectory
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.08em]">
          <span className="inline-flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-[2px] ${dark ? 'bg-white/30' : 'bg-[#042141]/25'}`}
            />
            <span className={dark ? 'text-white/85' : 'text-[#455568]'}>Total SAF Blend</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#CA9238]" />
            <span className={dark ? 'text-[#DAA752]' : 'text-[#042141]'}>
              Synthetic e-SAF Sub-Mandate
            </span>
          </span>
        </div>
      </div>

      {/* Interactive Bar Visualization — Renders immediately at rest (zero scroll-reveal wait) */}
      <div className="mt-7 grid grid-cols-7 items-end gap-2 sm:gap-3" style={{ height: '220px' }}>
        {MILESTONES.map((m, idx) => {
          const isSelected = idx === selectedIdx;
          const totalHeightPct = Math.max(8, (m.totalSaf / 75) * 100);
          const eSafHeightPct = m.eSaf > 0 ? Math.max(6, (m.eSaf / 75) * 100) : 0;

          return (
            <button
              key={m.year}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-pressed={isSelected}
              className="group flex h-full min-h-[44px] flex-col items-center justify-end transition-transform duration-200 hover:-translate-y-1"
              aria-label={`${m.totalSaf}% ${m.year}, ${m.eSaf}% Synthetic e-SAF`}
            >
              <span
                className={`mb-2 font-mono text-[11.5px] font-semibold tabular-nums transition-colors ${
                  isSelected
                    ? 'text-[#DAA752]'
                    : dark
                      ? 'text-white/75 group-hover:text-white'
                      : 'text-[#455568] group-hover:text-[#042141]'
                }`}
              >
                {m.totalSaf}%
              </span>

              <div className="relative flex w-full max-w-[52px] flex-1 items-end justify-center">
                <div
                  style={{ height: `${totalHeightPct}%` }}
                  className={`relative w-full overflow-hidden rounded-t-[2px] transition-all duration-200 ${
                    isSelected
                      ? dark
                        ? 'bg-white/30 ring-1 ring-[#DAA752]'
                        : 'bg-[#042141]/20 ring-1 ring-[#CA9238]'
                      : dark
                        ? 'bg-white/16 group-hover:bg-white/24'
                        : 'bg-[#042141]/12 group-hover:bg-[#042141]/18'
                  }`}
                >
                  {m.eSaf > 0 && (
                    <div
                      style={{ height: `${(eSafHeightPct / totalHeightPct) * 100}%` }}
                      className={`absolute inset-x-0 bottom-0 transition-colors ${
                        isSelected ? 'bg-[#CA9238]' : 'bg-[#CA9238]/85 group-hover:bg-[#CA9238]'
                      }`}
                    />
                  )}
                </div>
              </div>

              <span
                className={`mt-2.5 border-t-2 pt-1.5 font-mono text-[11.5px] font-semibold tabular-nums transition-colors ${
                  isSelected
                    ? 'border-[#DAA752] text-[#DAA752]'
                    : dark
                      ? 'border-transparent text-white/75'
                      : 'border-transparent text-[#455568]'
                }`}
              >
                {m.year}
              </span>
            </button>
          );
        })}
      </div>

      {/* Single-Line Milestone Readout Bar */}
      <div
        className={`mt-5 flex flex-col justify-between gap-4 rounded-sm border p-4 sm:flex-row sm:items-center ${
          dark ? 'border-white/15 bg-[#042141]' : 'border-[#042141]/14 bg-[#F6F7F5]'
        }`}
      >
        <div className="flex shrink-0 items-center gap-4">
          <div className="shrink-0">
            <p className="whitespace-nowrap font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] opacity-80">
              Milestone
            </p>
            <p className="font-mono text-2xl font-semibold text-[#DAA752] tabular-nums">
              {active.year}
            </p>
          </div>
          <div className="h-9 w-px shrink-0 bg-current opacity-20" />
          <div className="shrink-0">
            <p className="whitespace-nowrap font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] opacity-80">
              Total / e-SAF
            </p>
            <p className="whitespace-nowrap font-mono text-lg font-semibold tabular-nums">
              {active.totalSaf}%{' '}
              <span className="text-[13px] text-[#72C96F]">
                ({active.eSaf > 0 ? `${active.eSaf}% synthetic` : 'bio-SAF phase-in'})
              </span>
            </p>
          </div>
        </div>
        <p className={`max-w-sm text-[13.5px] leading-snug ${dark ? 'text-white/85' : 'text-[#162638]'}`}>
          {active.note}
        </p>
      </div>
    </div>
  );
};
