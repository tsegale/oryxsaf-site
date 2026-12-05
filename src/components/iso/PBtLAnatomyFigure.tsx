import React, { useMemo, useRef, useEffect } from 'react';
import * as k from './iso-kit';
import { Solid, Line, Dots, FaceText } from './draw';
import { follow, useInView, useStillness } from './live';
import './iso.css';

export interface PBtLPhaseSpec {
  id: string;
  label: string;
  carbonEfficiency: number; // 0.34 -> 0.68 -> 0.92
  plungerStroke: number; // 0 -> 12 -> 24 world units
  readout: string;
  subReadout: string;
}

export const PBTL_MODEL: PBtLPhaseSpec[] = [
  {
    id: 'gasification',
    label: '01 Gasification',
    carbonEfficiency: 0.34,
    plungerStroke: 0,
    readout: '850 °C · CO Syngas · 34% BtL Base',
    subReadout: 'Oxygen-starved thermal gasification',
  },
  {
    id: 'hydrogen',
    label: '02 Green H₂ Lock',
    carbonEfficiency: 0.68,
    plungerStroke: 12,
    readout: '2.1:1 H₂:CO · Zero CO₂ Vent · 68%',
    subReadout: 'Coastal electrolytic H₂ stoichiometric lock',
  },
  {
    id: 'fischer-tropsch',
    label: '03 FT Synthesis',
    carbonEfficiency: 0.92,
    plungerStroke: 22,
    readout: '10,000 BPD · 92% Carbon · ASTM D7566',
    subReadout: 'Catalytic hydrocarbons + steam power loop',
  },
];

const WIDTH = 660;
const HEIGHT = 400;

type Pt2 = [number, number];
type Pt3 = [number, number, number];

// Bench & Assembly World Coordinates
const PLATE: k.Plan = { x: -136, y: -64, w: 272, d: 128, r: 8 };
const PLATE_H = 11;
const FOOT_H = 5;

const GASIFIER: Pt2 = [-84, -8];
const GASIFIER_R = 22;

const MIXER_BASE: k.Plan = { x: -24, y: -27, w: 48, d: 38, r: 3 };
const MIXER_CENTER: Pt2 = [0, -8];

const REACTOR: Pt2 = [84, -10];
const REACTOR_R = 21;

const DIAL: Pt2 = [84, 34];
const DIAL_R = 20;
const DIAL_Z = 78;
const DIAL_H = 9;
const DIAL_TOP = DIAL_Z + DIAL_H;

const P = k.fitProjection(
  [
    ...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0),
    [GASIFIER[0], GASIFIER[1], 92],
    [MIXER_CENTER[0], MIXER_CENTER[1], 96],
    [REACTOR[0], REACTOR[1], 98],
    [DIAL[0] + DIAL_R + 4, DIAL[1] + DIAL_R + 4, DIAL_TOP + 2],
  ],
  WIDTH,
  HEIGHT,
  { pad: 26, azimuth: 42 }
);

const at = (pt: Pt3) => k.iso(pt, P);
const byDepth = (pts: Pt2[]) =>
  [...pts].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));

function needlePathAt(fraction: number): string {
  // Sweep from -135 deg to +135 deg across the calibrated dial arc
  const angle = (-0.38 + fraction * 0.76) * Math.PI * 2;
  const [x, y] = DIAL;
  return k.lineOnTop(
    [x - Math.sin(angle) * 3.5, y + Math.cos(angle) * 3.5],
    [x + Math.sin(angle) * (DIAL_R - 4.2), y - Math.cos(angle) * (DIAL_R - 4.2)],
    DIAL_TOP + 0.3,
    P
  );
}

interface PBtLAnatomyFigureProps {
  activeIdx: number;
  onSelectPhase: (index: number) => void;
}

export const PBtLAnatomyFigure: React.FC<PBtLAnatomyFigureProps> = ({
  activeIdx,
  onSelectPhase,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const plungerRef = useRef<SVGGElement | null>(null);
  const needleRef = useRef<SVGPathElement | null>(null);
  const readoutRef = useRef<HTMLSpanElement | null>(null);

  const inView = useInView(cardRef);
  const reducedMotion = useStillness();

  // Track user interaction so calm idle tour runs only until pointer/keyboard interaction
  const userTouchedRef = useRef(false);
  const targetIdxRef = useRef(activeIdx);
  const stateRef = useRef({
    eff: PBTL_MODEL[activeIdx].carbonEfficiency,
    stroke: PBTL_MODEL[activeIdx].plungerStroke,
    idleTimer: 0,
  });

  useEffect(() => {
    targetIdxRef.current = activeIdx;
  }, [activeIdx]);

  // Precompute all 55+ static solid machined parts once
  const geometry = useMemo(() => {
    const feet = byDepth(k.corners(PLATE, 22)).map(([x, y]) => ({
      pad: k.cylinder(x, y, 7.2, -PLATE_H - FOOT_H, 1.8, P, 28),
      neck: k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.8, FOOT_H - 1.8, P, 28),
    }));

    const plateHalo = k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P);
    const plateSlab = k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.5);
    const plateGroove = k.planOutline(k.insetPlan(PLATE, 5), 0, P);
    const plateScrews = k.corners(PLATE, 10);
    const plateScrewRings = plateScrews.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join('');
    const plateScrewDots = plateScrews.map(([x, y]) => at([x, y, 0]));

    // Front stainless ruler strip with major/minor ticks
    const ruler: k.Plan = { x: -116, y: PLATE.y + PLATE.d - 14, w: 232, d: 6.8, r: 1 };
    const rulerSlab = k.slabOf(ruler, 0, 0.7, P, 3);
    const rulerTicks = k.topTicks(ruler.x + 4, ruler.x + ruler.w - 4, 4, 5, ruler.y + 0.8, 0.7, [1.8, 3.5], P);
    const rulerRivets = [at([ruler.x + 2, ruler.y + 3.4, 0.7]), at([ruler.x + ruler.w - 2, ruler.y + 3.4, 0.7])];

    // Bench nameplate at front-left
    const nameplate: k.Plan = { x: -118, y: 24, w: 38, d: 14, r: 1.5 };
    const nameplateSlab = k.slabOf(nameplate, 0, 1.2, P, 3, 0.3);
    const nameplateMatrix = k.topMatrix([nameplate.x + 19, nameplate.y + 7.5], 1.3, P, 'x');
    const nameplateDots = [
      at([nameplate.x + 3.5, nameplate.y + 7, 1.2]),
      at([nameplate.x + nameplate.w - 3.5, nameplate.y + 7, 1.2]),
    ];

    // STAGE 01: Thermal Gasifier Vessel (Left)
    const gasPlinth = k.cylinder(GASIFIER[0], GASIFIER[1], GASIFIER_R + 4.5, 0, 5, P, 40, 0.6);
    const gasBody = k.cylinder(GASIFIER[0], GASIFIER[1], GASIFIER_R, 5, 56, P, 48, 0.8);
    const gasRings = [19, 34, 49].map((z) => k.sideArc(GASIFIER[0], GASIFIER[1], GASIFIER_R, z, P, 28)).join('');
    const gasCollar = k.cylinder(GASIFIER[0], GASIFIER[1], GASIFIER_R + 2.2, 57, 4.5, P, 44, 0.5);
    const gasDome = k.cylinder(GASIFIER[0], GASIFIER[1], 14.5, 61.5, 11, P, 40, 0.7);
    const gasHopper = k.cylinder(GASIFIER[0], GASIFIER[1], 8.2, 72.5, 9, P, 32, 0.5);
    const gasKnurl = k.knurl(GASIFIER[0], GASIFIER[1], 8.2, 75.5, 81.5, 34, P);
    const gasHatch = k.slabOf({ x: GASIFIER[0] - 9, y: GASIFIER[1] + GASIFIER_R - 4, w: 18, d: 6, r: 1.5 }, 9, 14, P, 3, 0.4);
    const gasBoltDots = Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      return at([GASIFIER[0] + Math.cos(a) * (GASIFIER_R + 2.4), GASIFIER[1] + Math.sin(a) * (GASIFIER_R + 2.4), 5]);
    });

    // Bridge Duct 1: Gasifier -> H2 Injection Manifold
    const duct1 = k.slabOf({ x: GASIFIER[0] + GASIFIER_R - 2, y: -12, w: 42, d: 8, r: 2 }, 32, 8, P, 4, 0.5);
    const duct1FlangeA = k.slabOf({ x: GASIFIER[0] + GASIFIER_R - 1, y: -14, w: 4, d: 12, r: 1 }, 30, 12, P, 3, 0.4);
    const duct1FlangeB = k.slabOf({ x: MIXER_BASE.x - 3, y: -14, w: 4, d: 12, r: 1 }, 30, 12, P, 3, 0.4);

    // STAGE 02: Green Hydrogen Injection Manifold (Center, lit calibration heart)
    const mixerSlab = k.slabOf(MIXER_BASE, 0, 10, P, 5, 0.7);
    const mixerGroove = k.planOutline(k.insetPlan(MIXER_BASE, 3.5), 10, P);
    const mixerRails = [-22, 5].map((y) =>
      k.slabOf({ x: MIXER_BASE.x + 4, y, w: MIXER_BASE.w - 8, d: 3.5, r: 0.8 }, 10, 2.5, P, 2, 0.3)
    );
    const mixerChamber = k.cylinder(MIXER_CENTER[0], MIXER_CENTER[1], 14, 12.5, 44, P, 40, 0.7);
    const mixerBands = [24, 36, 48].map((z) => k.sideArc(MIXER_CENTER[0], MIXER_CENTER[1], 14, z, P, 24)).join('');
    const mixerTopCap = k.cylinder(MIXER_CENTER[0], MIXER_CENTER[1], 16, 56.5, 5, P, 40, 0.5);

    // Moving lit H2 Stoichiometric Metering Plunger + Knurled Handwheel (moves along Z)
    const plungerStem = k.cylinder(MIXER_CENTER[0], MIXER_CENTER[1], 4.2, 61.5, 13, P, 24);
    const plungerWheel = k.cylinder(MIXER_CENTER[0], MIXER_CENTER[1], 12.5, 74.5, 4.5, P, 40, 0.5);
    const plungerKnurl = k.knurl(MIXER_CENTER[0], MIXER_CENTER[1], 12.5, 74.5, 79, 44, P);
    const plungerSpoke = k.lineOnTop(
      [MIXER_CENTER[0] - 11, MIXER_CENTER[1]],
      [MIXER_CENTER[0] + 11, MIXER_CENTER[1]],
      79.1,
      P
    );
    const plungerCenterDot = [at([MIXER_CENTER[0], MIXER_CENTER[1], 79.1])];

    // Bridge Duct 2: H2 Mixer -> FT Catalytic Reactor
    const duct2 = k.slabOf({ x: 13, y: -12, w: 53, d: 8, r: 2 }, 36, 8, P, 4, 0.5);
    const duct2FlangeA = k.slabOf({ x: 13, y: -14, w: 4, d: 12, r: 1 }, 34, 12, P, 3, 0.4);
    const duct2FlangeB = k.slabOf({ x: REACTOR[0] - REACTOR_R - 2, y: -14, w: 4, d: 12, r: 1 }, 34, 12, P, 3, 0.4);

    // STAGE 03: Fischer-Tropsch Catalytic Reactor + Exothermic Steam Collars (Right)
    const rxPlinth = k.cylinder(REACTOR[0], REACTOR[1], REACTOR_R + 4.5, 0, 5.5, P, 40, 0.6);
    const rxBody = k.cylinder(REACTOR[0], REACTOR[1], REACTOR_R, 5.5, 68, P, 48, 0.8);
    const rxJacketLower = k.cylinder(REACTOR[0], REACTOR[1], REACTOR_R + 2.6, 20, 9, P, 44, 0.5);
    const rxJacketUpper = k.cylinder(REACTOR[0], REACTOR[1], REACTOR_R + 2.6, 48, 9, P, 44, 0.5);
    const rxCap = k.cylinder(REACTOR[0], REACTOR[1], 15, 73.5, 9, P, 40, 0.6);
    const rxOutlet = k.slabOf({ x: REACTOR[0] - 10, y: REACTOR[1] + REACTOR_R - 3, w: 20, d: 16, r: 2 }, 0, 14, P, 4, 0.5);

    // Calibrated Radial Dial Gauge Mounted Forward-Right on Instrument Post
    const dialPost = k.cylinder(DIAL[0], DIAL[1], 3.4, 0, DIAL_Z, P, 24);
    const dialPostBase = k.cylinder(DIAL[0], DIAL[1], 8, 0, 4.5, P, 28, 0.4);
    const dialArm = k.slabOf({ x: DIAL[0] - 3, y: REACTOR[1] + REACTOR_R - 2, w: 6, d: DIAL[1] - (REACTOR[1] + REACTOR_R) + 2, r: 1.5 }, 60, 4.5, P, 3, 0.4);
    const dialBody = k.cylinder(DIAL[0], DIAL[1], DIAL_R, DIAL_Z, DIAL_H, P, 64, 0.8);
    const dialKnurl = k.knurl(DIAL[0], DIAL[1], DIAL_R, DIAL_TOP - 3.2, DIAL_TOP, 76, P, 0.3);
    const dialBezelRing = k.ring(DIAL[0], DIAL[1], DIAL_R - 2.3, DIAL_TOP, P, 64);
    const dialTicks = k.radialTicks(DIAL[0], DIAL[1], DIAL_R - 3.1, 40, 5, DIAL_TOP, [1.4, 3.0], P);
    const dialHubRing = k.ring(DIAL[0], DIAL[1], 1.8, DIAL_TOP, P, 16);
    const dialLabelMatrix = k.topMatrix([DIAL[0], DIAL[1] + 9.2], DIAL_TOP, P, 'x');

    // Connecting signal telemetry wire from H2 manifold to Dial post
    const telemetryWire = k.pathOf(
      [
        at([MIXER_CENTER[0] + 10, MIXER_BASE.y + MIXER_BASE.d, 3]),
        at([MIXER_CENTER[0] + 10, DIAL[1], 3]),
        at([DIAL[0] - 8, DIAL[1], 3]),
      ],
      false
    );
    const telemetryDots = [
      at([MIXER_CENTER[0] + 10, MIXER_BASE.y + MIXER_BASE.d, 3]),
      at([DIAL[0] - 8, DIAL[1], 3]),
    ];

    return {
      feet,
      plateHalo,
      plateSlab,
      plateGroove,
      plateScrewRings,
      plateScrewDots,
      rulerSlab,
      rulerTicks,
      rulerRivets,
      nameplateSlab,
      nameplateMatrix,
      nameplateDots,
      gasPlinth,
      gasBody,
      gasRings,
      gasCollar,
      gasDome,
      gasHopper,
      gasKnurl,
      gasHatch,
      gasBoltDots,
      duct1,
      duct1FlangeA,
      duct1FlangeB,
      mixerSlab,
      mixerGroove,
      mixerRails,
      mixerChamber,
      mixerBands,
      mixerTopCap,
      plungerStem,
      plungerWheel,
      plungerKnurl,
      plungerSpoke,
      plungerCenterDot,
      duct2,
      duct2FlangeA,
      duct2FlangeB,
      rxPlinth,
      rxBody,
      rxJacketLower,
      rxJacketUpper,
      rxCap,
      rxOutlet,
      dialPostBase,
      dialPost,
      dialArm,
      dialBody,
      dialKnurl,
      dialBezelRing,
      dialTicks,
      dialHubRing,
      dialLabelMatrix,
      telemetryWire,
      telemetryDots,
    };
  }, []);

  // Calm exponential animation loop (runs only while onscreen, pauses under reduced motion)
  useEffect(() => {
    const applyPose = (eff: number, stroke: number, idx: number) => {
      if (plungerRef.current) {
        plungerRef.current.setAttribute('transform', k.translateAlong(P, [0, 0, stroke * 0.45]));
      }
      if (needleRef.current) {
        needleRef.current.setAttribute('d', needlePathAt(eff));
      }
      if (readoutRef.current) {
        readoutRef.current.textContent = PBTL_MODEL[idx].readout;
      }
    };

    const currentSpec = PBTL_MODEL[targetIdxRef.current];
    if (reducedMotion || !inView) {
      stateRef.current.eff = currentSpec.carbonEfficiency;
      stateRef.current.stroke = currentSpec.plungerStroke;
      applyPose(currentSpec.carbonEfficiency, currentSpec.plungerStroke, targetIdxRef.current);
      return;
    }

    let frameId = 0;
    let prev = performance.now();

    const tick = (now: number) => {
      const rawDt = (now - prev) / 1000;
      const dt = Number.isFinite(rawDt) ? Math.max(0, Math.min(rawDt, 1 / 30)) : 0;
      prev = now;

      // Subtle continuous idle tour every 4.2s until the visitor clicks/keys a stage
      if (!userTouchedRef.current) {
        stateRef.current.idleTimer += dt;
        if (stateRef.current.idleTimer > 4.2) {
          stateRef.current.idleTimer = 0;
          const next = (targetIdxRef.current + 1) % PBTL_MODEL.length;
          targetIdxRef.current = next;
          onSelectPhase(next);
        }
      }

      const goal = PBTL_MODEL[targetIdxRef.current];
      const nextEff = follow(stateRef.current.eff, goal.carbonEfficiency, 6.5, dt);
      const nextStroke = follow(stateRef.current.stroke, goal.plungerStroke, 7.5, dt);
      stateRef.current.eff = Number.isFinite(nextEff) ? nextEff : goal.carbonEfficiency;
      stateRef.current.stroke = Number.isFinite(nextStroke) ? nextStroke : goal.plungerStroke;

      applyPose(stateRef.current.eff, stateRef.current.stroke, targetIdxRef.current);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, reducedMotion, onSelectPhase]);

  const handleStep = (idx: number) => {
    userTouchedRef.current = true;
    targetIdxRef.current = idx;
    onSelectPhase(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleStep((activeIdx + 1) % PBTL_MODEL.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStep((activeIdx + PBTL_MODEL.length - 1) % PBTL_MODEL.length);
    }
  };

  const activeSpec = PBTL_MODEL[activeIdx];

  return (
    <div ref={cardRef} className="iso oryx-iso-theme block">
      <div
        className="overflow-hidden rounded-sm border border-white/15 bg-[#021329] p-5 text-white sm:p-7"
        tabIndex={0}
        role="region"
        aria-label="Interactive isometric PBtL Synthesis Test Rig diagram. Use Left and Right arrow keys or buttons to cycle phases."
        onKeyDown={handleKeyDown}
      >
        <div className="iso-stage">
          <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/12 pb-3 font-mono text-[12px] uppercase tracking-[0.14em] text-white/75">
            <span>Fig 01</span>
            <span className="font-semibold text-white">PBtL Synthesis Rig</span>
          </div>

          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="iso-svg mx-auto block h-auto max-h-[420px] w-full max-w-[760px]"
            role="img"
            aria-label="Isometric schematic of the OryxSAF 10,000 BPD Power-and-Biomass-to-Liquid bench rig showing Thermal Gasifier, Green Hydrogen Injection Manifold with sliding metering valve, and Fischer-Tropsch Reactor with live yield dial gauge."
            onClick={() => handleStep((activeIdx + 1) % PBTL_MODEL.length)}
            style={{ cursor: 'pointer' }}
          >
            {/* 1. Bench Shadow Halo & Isolator Feet */}
            <path className="iso-halo" d={geometry.plateHalo} />
            {geometry.feet.map((foot, idx) => (
              <React.Fragment key={idx}>
                <Solid paths={foot.pad} tone="lo" />
                <Solid paths={foot.neck} tone="mid" />
              </React.Fragment>
            ))}

            {/* 2. Surface Plate, Groove, Screws, Ruler & Nameplate */}
            <Solid paths={geometry.plateSlab} tone="mid" />
            <Line d={geometry.plateGroove} tone="lo" />
            <Line d={geometry.plateScrewRings} tone="lo" />
            <Dots points={geometry.plateScrewDots} size={0.5} />

            <Solid paths={geometry.rulerSlab} tone="lo" crease="none" />
            <Line d={geometry.rulerTicks.minor} tone="lo" />
            <Line d={geometry.rulerTicks.major} tone="mid" />
            <Dots points={geometry.rulerRivets} size={0.45} />

            <Solid paths={geometry.nameplateSlab} tone="lo" />
            <FaceText transform={geometry.nameplateMatrix} size={3.1} tone="mid" anchor="middle">
              PBTL-10K
            </FaceText>
            <Dots points={geometry.nameplateDots} size={0.45} />

            {/* 3. Stage 01 — Thermal Biomass Gasifier (Left) */}
            <Solid paths={geometry.gasPlinth} tone="mid" />
            <Dots points={geometry.gasBoltDots} size={0.45} tone="lo" />
            <Solid paths={geometry.gasBody} tone={activeIdx === 0 ? 'hi' : 'mid'} crease="lo" />
            <Line d={geometry.gasRings} tone="lo" />
            <Solid paths={geometry.gasHatch} tone="mid" />
            <Solid paths={geometry.gasCollar} tone="mid" />
            <Solid paths={geometry.gasDome} tone="mid" />
            <Solid paths={geometry.gasHopper} tone={activeIdx === 0 ? 'hi' : 'mid'} />
            <Line d={geometry.gasKnurl} tone="lo" />

            {/* Bridge Duct 1 */}
            <Solid paths={geometry.duct1FlangeA} tone="mid" />
            <Solid paths={geometry.duct1} tone="mid" />
            <Solid paths={geometry.duct1FlangeB} tone="mid" />

            {/* 4. Stage 02 — Green Hydrogen Injection Manifold (Center, Lit Metering Valve) */}
            <Solid paths={geometry.mixerSlab} tone="mid" />
            <Line d={geometry.mixerGroove} tone="faint" />
            {geometry.mixerRails.map((rail, i) => (
              <Solid key={i} paths={rail} tone="mid" />
            ))}
            <Solid paths={geometry.mixerChamber} tone={activeIdx === 1 ? 'hi' : 'mid'} crease="lo" />
            <Line d={geometry.mixerBands} tone="lo" />
            <Solid paths={geometry.mixerTopCap} tone="mid" />

            {/* Live Moving Lit H2 Metering Plunger + Knurled Handwheel */}
            <g
              ref={plungerRef}
              data-part="plunger"
              transform={k.translateAlong(P, [0, 0, activeSpec.plungerStroke * 0.45])}
            >
              <Solid paths={geometry.plungerStem} tone="hi" lit />
              <Solid paths={geometry.plungerWheel} tone="hi" lit />
              <Line d={geometry.plungerKnurl} tone="lo" />
              <Line d={geometry.plungerSpoke} tone="lit" />
              <Dots points={geometry.plungerCenterDot} size={0.6} tone="hi" />
            </g>

            {/* Bridge Duct 2 */}
            <Solid paths={geometry.duct2FlangeA} tone="mid" />
            <Solid paths={geometry.duct2} tone="mid" />
            <Solid paths={geometry.duct2FlangeB} tone="mid" />

            {/* Telemetry Wire connecting H2 Manifold to Dial Post */}
            <Line d={geometry.telemetryWire} tone="mid" />
            <Dots points={geometry.telemetryDots} size={0.55} tone="hi" />

            {/* 5. Stage 03 — Fischer-Tropsch Catalytic Reactor (Right) */}
            <Solid paths={geometry.rxPlinth} tone="mid" />
            <Solid paths={geometry.rxBody} tone={activeIdx === 2 ? 'hi' : 'mid'} crease="lo" />
            <Solid paths={geometry.rxJacketLower} tone="mid" />
            <Solid paths={geometry.rxJacketUpper} tone="mid" />
            <Solid paths={geometry.rxCap} tone={activeIdx === 2 ? 'hi' : 'mid'} />
            <Solid paths={geometry.rxOutlet} tone="mid" />

            {/* 6. Precision Radial Dial Gauge + Live-Sweeping Lit Needle */}
            <Solid paths={geometry.dialPostBase} tone="mid" />
            <Solid paths={geometry.dialPost} tone="mid" crease="none" />
            <Solid paths={geometry.dialArm} tone="mid" />
            <Solid paths={geometry.dialBody} tone="hi" crease="lo" />
            <Line d={geometry.dialKnurl} tone="lo" />
            <Line d={geometry.dialBezelRing} tone="lo" />
            <Line d={geometry.dialTicks.minor} tone="lo" />
            <Line d={geometry.dialTicks.major} tone="mid" />
            <Line d={geometry.dialHubRing} tone="mid" />
            <FaceText transform={geometry.dialLabelMatrix} size={2.6} tone="lo" anchor="middle">
              BPD
            </FaceText>
            <path
              ref={needleRef}
              data-part="needle"
              className="iso-line"
              data-tone="lit"
              data-free="start"
              d={needlePathAt(activeSpec.carbonEfficiency)}
              style={{ strokeWidth: 1.35 }}
            />
          </svg>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-3.5 font-mono text-[12px]">
            <span className="text-white/70">Click rig or press ← → to step phases</span>
            <span ref={readoutRef} className="font-semibold text-[#DAA752] tabular-nums">
              {activeSpec.readout}
            </span>
          </div>
        </div>
      </div>

      {/* Synchronized Tactile Phase Controls beneath the Instrument Card */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="PBtL Synthesis Phases">
          {PBTL_MODEL.map((phase, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleStep(idx)}
                className={`inline-flex min-h-[44px] items-center rounded-sm border px-4 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.985] ${
                  isSelected
                    ? 'border-[#CA9238] bg-[#CA9238] text-[#021329] hover:bg-[#DAA752]'
                    : 'border-[#042141]/20 bg-white text-[#042141] hover:border-[#042141] hover:bg-[#042141] hover:text-white'
                }`}
              >
                {phase.label}
              </button>
            );
          })}
        </div>
        <p className="font-mono text-[12px] text-[#455568]">{activeSpec.subReadout}</p>
      </div>
    </div>
  );
};
