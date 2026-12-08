export type TrackAInputs = {
  wholesale: number;
  royalty: number;
  units: number;
  bom: number;
  landed: number;
  advance: number;
};

export type TrackBInputs = {
  capital: number;
  batch: number;
  sellThrough: number;
  wholesale: number;
  bom: number;
  landed: number;
  opex: number;
  attach: number;
  subPrice: number;
  recoup: number;
  residual: number;
};

export type YearRow = {
  year: number;
  partner: number;
  founder: number;
  remaining: number;
  phase: "recoup" | "split" | "residual" | "shortfall";
};

export type TrackAResult = {
  cogs: number;
  royaltyUnit: number;
  royalty: number;
  founderCash: number;
  unrecouped: number;
  partnerUnit: number;
  partner: number;
};

export type TrackBResult = {
  sold: number;
  receipts: number;
  batchCost: number;
  hardwareNet: number;
  subs: number;
  sweepBase: number;
  annualSweep: number;
  months: number | null;
  years: YearRow[];
};

export const SHELF = 29.99;

export type HardwareId = "core" | "pro" | "walker";

export type HardwareTier = {
  id: HardwareId;
  button: string;
  shelf: number;
  bom: number;
  wholesale: number;
  specs: string;
  studio: string;
  cost: string;
};

export const HARDWARE_TIERS: HardwareTier[] = [
  {
    id: "core",
    button: "$29.99 — Core Desk Companion (Phase 1: Immediate Licensing / Seed Run)",
    shelf: 29.99,
    bom: 5.5,
    wholesale: 14.99,
    specs:
      "4-inch matte-black vinyl/ABS shell, rounded-square OLED face, ESP32 chip, built-in speaker, microSD slot, and USB-C tether. Offloads all AI voice and lip-sync rendering to the browser on Sinfinite™.",
    studio:
      "The $29.99 entry desk companion plugs into a laptop or phone running DAW & DOLL. Mascot Si sings the track; the browser does the rendering.",
    cost: "Voice and lip-sync render in the browser. The toy is a screen, a speaker, and a cable — illustratively about $5.50 of factory parts — not a cloud GPU in a plastic shell.",
  },
  {
    id: "pro",
    button: "$129.99 — Pro Wireless Companion (Phase 2: Wireless Upgrade)",
    shelf: 129.99,
    bom: 24,
    wholesale: 64.99,
    specs:
      "Dual-mode Bluetooth 5.3 + Wi-Fi, internal rechargeable Li-ion battery, upgraded AMOLED screen, onboard MEMS mic array for hands-free wake, and single-axis motorized head tilt/bob for cord-free desk interaction.",
    studio:
      "The $129.99 Bluetooth model pairs wirelessly with the DAW & DOLL mobile or web app to sing and lip-sync tracks in real time.",
    cost: "Illustrative factory BOM about $24.00. The radio, battery, microphone, and tilt motor are on the unit. The studio still renders the voice and the mouth.",
  },
  {
    id: "walker",
    button: "$1,299.99 — Autonomous Walker (Phase 3: Flagship Robotics Partnership)",
    shelf: 1299.99,
    bom: 320,
    wholesale: 649.99,
    specs:
      "Full articulated limbs/mobility, servo actuators, depth camera/SLAM room navigation, auto-return charging dock, and edge NPU compute enabling autonomous roaming, visual object lookup, and physical companion behaviors.",
    studio:
      "The $1,299.99 autonomous mobile walking robot adds onboard processing and lookup, so Mascot Si can leave the desk and still belong to the same studio.",
    cost: "Illustrative factory BOM about $320.00. Limbs, navigation, the dock, and onboard compute are a flagship partnership phase, not the Phase 1 bill of materials.",
  },
];

export function hardwareTier(id: HardwareId): HardwareTier {
  return HARDWARE_TIERS.find((tier) => tier.id === id) ?? HARDWARE_TIERS[0];
}

export const trackADefaults: TrackAInputs = {
  wholesale: 14.99,
  royalty: 10,
  units: 40000,
  bom: 5.5,
  landed: 3.25,
  advance: 15000,
};

export const trackBPresets = {
  cautious: {
    capital: 45000,
    batch: 3000,
    sellThrough: 55,
    wholesale: 13.5,
    bom: 5.5,
    landed: 4,
    opex: 6000,
    attach: 6,
    subPrice: 36,
    recoup: 70,
    residual: 20,
  },
  base: {
    capital: 35000,
    batch: 5000,
    sellThrough: 80,
    wholesale: 14.99,
    bom: 5.5,
    landed: 3.25,
    opex: 4000,
    attach: 12,
    subPrice: 36,
    recoup: 70,
    residual: 25,
  },
  upside: {
    capital: 35000,
    batch: 12000,
    sellThrough: 90,
    wholesale: 16,
    bom: 5.5,
    landed: 2.75,
    opex: 5000,
    attach: 22,
    subPrice: 48,
    recoup: 70,
    residual: 20,
  },
} as const satisfies Record<string, TrackBInputs>;

export function projectTrackA(i: TrackAInputs): TrackAResult {
  const cogs = i.bom + i.landed;
  const royaltyUnit = i.wholesale * (i.royalty / 100);
  const royalty = royaltyUnit * i.units;
  const founderCash = Math.max(i.advance, royalty);
  const unrecouped = Math.max(0, i.advance - royalty);
  const partnerUnit = i.wholesale - cogs - royaltyUnit;
  const partner = partnerUnit * i.units;
  return { cogs, royaltyUnit, royalty, founderCash, unrecouped, partnerUnit, partner };
}

export function projectTrackB(i: TrackBInputs): TrackBResult {
  const sold = i.batch * (i.sellThrough / 100);
  const unitCogs = i.bom + i.landed;
  const receipts = sold * i.wholesale;
  const batchCost = i.batch * unitCogs;
  const hardwareNet = receipts - batchCost - i.opex;
  const subs = sold * (i.attach / 100) * i.subPrice;
  const positiveHardware = Math.max(0, hardwareNet);
  const sweepBase = positiveHardware + subs;
  const annualSweep = sweepBase * (i.recoup / 100);
  const residualRate = i.residual / 100;
  const loss = Math.min(0, hardwareNet);

  const years: YearRow[] = [];
  let remaining = i.capital;

  for (let year = 1; year <= 4; year++) {
    if (sweepBase <= 0 || annualSweep <= 0) {
      years.push({
        year,
        partner: 0,
        founder: hardwareNet + subs,
        remaining,
        phase: "shortfall",
      });
      continue;
    }

    if (remaining <= 0.5) {
      const partner = positiveHardware * residualRate;
      years.push({
        year,
        partner,
        founder: hardwareNet + subs - partner,
        remaining: 0,
        phase: "residual",
      });
      continue;
    }

    const repaid = Math.min(remaining, annualSweep);
    const frac = repaid / annualSweep;
    const founderRecoup = sweepBase * frac - repaid;
    const rest = 1 - frac;
    const hardwareRest = positiveHardware * rest;
    const partnerResidual = hardwareRest * residualRate;
    const founderRest = hardwareRest + subs * rest - partnerResidual;
    remaining = Math.max(0, remaining - repaid);
    years.push({
      year,
      partner: repaid + partnerResidual,
      founder: founderRecoup + founderRest + loss,
      remaining,
      phase: rest > 0.001 ? "split" : "recoup",
    });
  }

  const months = annualSweep > 0 ? (i.capital / annualSweep) * 12 : null;
  return { sold, receipts, batchCost, hardwareNet, subs, sweepBase, annualSweep, months, years };
}

export function usd(n: number, cents = false): string {
  const digits = cents || (Math.abs(n) > 0 && Math.abs(n) < 100) ? 2 : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
}

export function paybackLabel(months: number | null): string {
  if (months == null || !Number.isFinite(months)) return "Does not repay";
  if (months < 1) return "Under a month";
  const total = Math.round(months);
  const y = Math.floor(total / 12);
  const m = total % 12;
  if (y === 0) return `${m} mo`;
  if (m === 0) return y === 1 ? "1 yr" : `${y} yr`;
  return `${y} yr ${m} mo`;
}

export function phaseLabel(phase: YearRow["phase"]): string {
  if (phase === "recoup") return "Recoup";
  if (phase === "split") return "Recoup, then residual";
  if (phase === "residual") return "Residual";
  return "No sweep";
}

/** Common-law position only. Do not describe the mark as a federal registration. */
export const COMMON_LAW_MARK =
  "Established common-law trademark and trade dress protection in AI/software with active paying users on Poe (poe.com/Sinfinite), backed by dated commercial records and direct control of youmake.ai properties.";

export const MASCOT_TRADE_DRESS =
  "Protected Mascot Identity: The Sinfinite™ matte-black robot character (cyan eyes, teal waveform mouth, purple antenna, and purple chest emblem) is the official visual identifier and trade dress of our live, monetized AI engine, preventing third-party duplication of the physical toy's likeness.";

export const CHANNEL_LOOP =
  "Every physical unit is an offline billboard for DAW & DOLL. Out-of-the-box QR onboarding opens the live free lip-sync studio (perchance.org/sinfinite), the monetized Fable 5.2 bot (poe.com/Sinfinite), and youmake.ai — and binds the buyer to the same beats, stems, and mascot they just heard.";

export const CATEGORY = "DAW & DOLL";

export const TAGLINE = "Music On The Fly With Mascot Si";

export const DAW_DOLL =
  "DAW & DOLL is an interactive talking-head music studio. Creators build custom mascots and multi-character entourages, like Build-A-Bear on the fly, and bind every beat, vocal stem, and audio loop to swappable outfits, accessories, and real-time lip-sync.";

export const FOUNDER =
  "Shane Alan Kanode built the working foundation under DroidShane and YouMake AI.";

export const FOUNDATION = [
  "Live browser engine",
  "Five-point facial morph calibration",
  "Stop-motion sequencing",
  "Multi-tier voice synthesis",
  "Established common-law trademark",
] as const;

export const PARTNER_ASK =
  "The founder is actively seeking strategic partners, developers, or licensing allies to integrate commercial music generation APIs, scale distribution, and manufacture the hardware tiers while preserving founder creative direction and IP ownership.";

