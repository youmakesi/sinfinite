import { useMemo, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  CATEGORY,
  CHANNEL_LOOP,
  COMMON_LAW_MARK,
  DAW_DOLL,
  FOUNDER,
  FOUNDATION,
  HARDWARE_TIERS,
  MASCOT_TRADE_DRESS,
  PARTNER_ASK,
  TAGLINE,
  hardwareTier,
  paybackLabel,
  phaseLabel,
  projectTrackA,
  projectTrackB,
  trackADefaults,
  trackBPresets,
  usd,
  type HardwareId,
  type TrackAInputs,
  type TrackBInputs,
} from "@/lib/deal";

const LIVE = "https://perchance.org/sinfinite";
const POE = "https://poe.com/Sinfinite";
const YOUMAKE = "https://www.youmake.ai/";
const DEMO = "https://www.youtube.com/watch?v=rhKupZ3Hvto";
const CHANNEL = "https://www.youtube.com/@DroidShane";
const MAIL = "admin@youmake.ai";

const CONTROL =
  "The founder retains majority operational and voting control, domain ownership si.youmake.ai, and strategic direction.";

const DISCLAIMER =
  "Illustrative only. The model uses your inputs, not company results. This page is not an offer to sell securities. Formal questions go to admin@youmake.ai.";

function clamp(n: number, min: number, max: number) {
  if (Number.isNaN(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function mailHref(subject: string, body: string) {
  return `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Brief() {
  const [tierId, setTierId] = useState<HardwareId>("core");
  const [track, setTrack] = useState<"license" | "seed">("seed");
  const [a, setA] = useState<TrackAInputs>(trackADefaults);
  const [b, setB] = useState<TrackBInputs>(trackBPresets.base);
  const [preset, setPreset] = useState<"cautious" | "base" | "upside" | null>("base");

  const tier = hardwareTier(tierId);

  const license = useMemo(() => projectTrackA(a), [a]);
  const seed = useMemo(() => projectTrackB(b), [b]);

  function applyTier(id: HardwareId) {
    const next = hardwareTier(id);
    setTierId(id);
    setPreset(null);
    setA((prev) => ({ ...prev, bom: next.bom, wholesale: next.wholesale }));
    setB((prev) => ({ ...prev, bom: next.bom, wholesale: next.wholesale }));
  }

  function patchB(patch: Partial<TrackBInputs>) {
    setPreset(null);
    setB((prev) => ({ ...prev, ...patch }));
  }

  const shelfTake = tier.shelf > 0 ? (tier.shelf - b.wholesale) / tier.shelf : 0;

  const letter =
    track === "license"
      ? [
          "Sinfinite Companion — illustrative licensing note",
          "",
          `${CATEGORY}. ${TAGLINE}`,
          "Track A · Toy manufacturer license",
          tier.button,
          tier.studio,
          `Est. BOM ${usd(tier.bom, true)}`,
          `Wholesale ${usd(a.wholesale, true)} · royalty ${a.royalty}% · ${a.units.toLocaleString("en-US")} units`,
          `Royalty per unit ${usd(license.royaltyUnit, true)} · year royalty ${usd(license.royalty)}`,
          `Advance against royalties ${usd(a.advance)} · unrecouped ${usd(license.unrecouped)}`,
          `Manufacturer keeps ${usd(license.partner)} after BOM, landed cost, and royalty.`,
          "",
          `Mark. ${COMMON_LAW_MARK}`,
          `Trade dress. ${MASCOT_TRADE_DRESS}`,
          "",
          `Control. ${CONTROL}`,
          "",
          `Partners. ${PARTNER_ASK}`,
          "",
          DISCLAIMER,
        ].join("\n")
      : [
          "Sinfinite Companion — illustrative term sheet",
          "",
          `${CATEGORY}. ${TAGLINE}`,
          "Track B · Seed hardware run",
          tier.button,
          tier.studio,
          `Est. BOM ${usd(tier.bom, true)}`,
          `Capital ${usd(b.capital)} · batch ${b.batch.toLocaleString("en-US")} · sell-through ${b.sellThrough}%`,
          `Wholesale ${usd(b.wholesale, true)} · BOM ${usd(b.bom, true)} · landed ${usd(b.landed, true)} · launch spend ${usd(b.opex)}`,
          `Recoup sweep ${b.recoup}% of positive hardware contribution plus companion subscriptions, until principal is returned.`,
          `Then a ${b.residual}% residual on hardware-line profit. Subscriptions after payback stay with the founder.`,
          `On these inputs, payback is ${paybackLabel(seed.months)}.`,
          `Year-1 partner ${usd(seed.years[0]?.partner ?? 0)} · founder ${usd(seed.years[0]?.founder ?? 0)} · principal left ${usd(seed.years[0]?.remaining ?? b.capital)}.`,
          "",
          `Mark. ${COMMON_LAW_MARK}`,
          `Trade dress. ${MASCOT_TRADE_DRESS}`,
          "",
          `Control. ${CONTROL}`,
          "",
          `Partners. ${PARTNER_ASK}`,
          "",
          "Review the live platform: https://perchance.org/sinfinite",
          "",
          DISCLAIMER,
        ].join("\n");

  const href = mailHref(
    track === "license" ? "Sinfinite Companion licensing note" : "Sinfinite Companion term sheet",
    letter,
  );

  const partnerHref = mailHref(
    "DAW & DOLL — partnership",
    [
      `${CATEGORY}. ${TAGLINE}`,
      "",
      DAW_DOLL,
      "",
      FOUNDER,
      tier.button,
      tier.studio,
      "",
      PARTNER_ASK,
      "",
      `Control. ${CONTROL}`,
      "",
      DISCLAIMER,
    ].join("\n"),
  );

  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3 md:px-8">
          <a href="#top" className="flex items-center gap-3">
            <img src="/favicon.svg" alt="" className="size-8" />
            <span className="text-sm font-semibold tracking-wide">DAW & DOLL</span>
          </a>
          <p className="hidden text-xs tracking-wide text-muted lg:block">{TAGLINE}</p>
          <nav className="ml-auto hidden items-center gap-2 md:flex">
            <a
              href={LIVE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-cyan px-4 text-sm font-semibold text-cyan-ink"
            >
              Review the live platform
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={href}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold"
            >
              <Mail className="size-4" aria-hidden="true" />
              Send a term sheet
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-end gap-10 px-5 py-12 md:grid-cols-2 md:px-8 md:py-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan">
              {CATEGORY}
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-none text-ink md:text-6xl">
              {TAGLINE}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{DAW_DOLL}</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink">{tier.studio}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={LIVE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-cyan px-5 text-sm font-semibold text-cyan-ink"
              >
                Review the live platform
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#deal"
                className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-semibold"
              >
                Run the deal math
              </a>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              <Stat k="Shelf target" v={usd(tier.shelf, true)} />
              <Stat k="Est. factory BOM" v={usd(tier.bom, true)} />
              <Stat k="Recoup sweep" v="70%" />
              <Stat k="Software IP" v="100%" />
            </dl>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-line bg-card">
            <img
              src="/media/concept-desk.jpg"
              alt="Concept render of a matte-black Sinfinite desk toy on a creator desk, tethered to a laptop by a braided USB-C cable"
              className="aspect-video w-full object-cover"
            />
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-xs text-muted">
              <span className="font-semibold uppercase tracking-widest text-ink">
                3D hardware concept visualization
              </span>
              <span>Not a manufactured unit</span>
            </figcaption>
          </figure>
        </section>

        <section className="border-y border-line bg-card">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-[16rem_1fr] md:px-8">
            <div className="mx-auto w-full max-w-64 overflow-hidden rounded-2xl border border-line bg-bg">
              <video
                src="/media/sinfinite-live.mp4"
                poster="/media/mascot-ref.jpg"
                autoPlay
                muted
                loop
                playsInline
                className="aspect-square w-full object-cover"
                aria-label="Loop from the live Sinfinite mascot on Perchance"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-violet">
                Working foundation · already public
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight">
                The mouth already follows the voice.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                {FOUNDER} Sinfinite on Perchance is the live browser engine behind DAW & DOLL: upload audio or chat, the mascot mouth tracks the voice, and you can download an MP4. Heavy synthesis stays in the browser, so the $29.99 desk piece does not need an onboard AI chip.
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-ink sm:grid-cols-2">
                {FOUNDATION.map((item) => (
                  <li key={item} className="border-l-2 border-cyan pl-3">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink">
                Live generator:{" "}
                <a
                  href={LIVE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-cyan underline decoration-cyan/40 underline-offset-4"
                >
                  perchance.org/sinfinite
                </a>
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                <li>
                  <a href={DEMO} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    YouTube demo
                  </a>
                </li>
                <li>
                  <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    @DroidShane
                  </a>
                </li>
                <li>
                  <a href={YOUMAKE} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    youmake.ai
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-[18rem_1fr] md:px-8">
          <figure className="mx-auto w-full max-w-72 overflow-hidden rounded-2xl border border-line bg-card">
            <video
              src="/media/mascot-mockup.mp4"
              poster="/media/mascot-mockup.jpg"
              controls
              playsInline
              preload="metadata"
              className="w-full bg-bg"
              aria-label="AI mockup of Mascot Si lip-syncing in a studio outfit. The clip ends on YOUMAKE.SI. Not a manufactured unit."
            />
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-xs text-muted">
              <span className="font-semibold uppercase tracking-widest text-ink">AI mockup</span>
              <span>Not a manufactured unit</span>
            </figcaption>
          </figure>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan">Character reel</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight">The outfit changes. The mascot stays.</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              This generated clip is DAW & DOLL in one pass. Mascot Si wears a swappable studio outfit — headphones, crown antennas, a mixer chest, and jacket patches for Sinfinite and DroidShane — and lip-syncs a track. The end card reads YOUMAKE.SI. It is an AI mockup, not the $29.99 desk companion, the Bluetooth unit, or the walking robot.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14 md:px-8">
          <h2 className="font-serif text-3xl">The breakdown</h2>
          <div className="mt-6 grid gap-2" role="tablist" aria-label="Hardware roadmap">
            {HARDWARE_TIERS.map((item) => {
              const on = item.id === tier.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => applyTier(item.id)}
                  className={
                    on
                      ? "min-h-11 rounded-2xl border border-cyan bg-cyan px-4 py-3 text-left text-sm font-semibold text-cyan-ink"
                      : "min-h-11 rounded-2xl border border-line px-4 py-3 text-left text-sm font-semibold text-ink"
                  }
                >
                  {item.button}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-sm font-semibold text-cyan">Est. BOM: {usd(tier.bom, true)}</p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink">{tier.studio}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Card n="01" title="The product" body={tier.specs} />
            <Card n="02" title="The loop" body={CHANNEL_LOOP} />
            <Card n="03" title="The cost" body={tier.cost} />
          </div>

          <div className="mt-10 grid gap-8 border-t border-line pt-10 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">Already in hand</h3>
              <ul className="mt-4 grid gap-3 text-sm leading-relaxed">
                <li>{FOUNDER}</li>
                <li>
                  Established common-law trademark and trade dress protection in AI/software with active paying users on Poe (<a href={POE} className="text-cyan underline underline-offset-4" target="_blank" rel="noopener noreferrer">poe.com/Sinfinite</a>), backed by dated commercial records and direct control of <a href={YOUMAKE} className="text-cyan underline underline-offset-4" target="_blank" rel="noopener noreferrer">youmake.ai</a> properties.
                </li>
                <li>{MASCOT_TRADE_DRESS}</li>
                <li>Live Google Play listing (YouMake AI Apps) and working multi-tenant creator platform.</li>
                <li>
                  Live Sinfinite™ AI lip-sync & voice engine (<a href={LIVE} className="text-cyan underline underline-offset-4" target="_blank" rel="noopener noreferrer">perchance.org/sinfinite</a>) with active creator demos on YouTube (<a href={CHANNEL} className="text-cyan underline underline-offset-4" target="_blank" rel="noopener noreferrer">@DroidShane</a>).
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">What a partner is licensing</h3>
              <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-muted">
                <li>DAW & DOLL, the mascot trade dress, and the three-tier hardware spec.</li>
                <li>A studio that already runs in the browser. The manufacturer does not build the app.</li>
                <li>Founder keeps creative direction, IP ownership, and the YouMake platform. A partner scales distribution and the hardware line.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="deal" className="scroll-mt-20 bg-paper text-paper-ink">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-cyan-deep">
                  Partnership models
                </p>
                <h2 className="mt-2 font-serif text-4xl">Illustrative terms</h2>
              </div>
              <div className="flex rounded-full border border-paper-line p-1" role="tablist" aria-label="Partnership track">
                <Tab on={track === "license"} onClick={() => setTrack("license")}>
                  A · License
                </Tab>
                <Tab on={track === "seed"} onClick={() => setTrack("seed")}>
                  B · Seed run
                </Tab>
              </div>
            </div>

            {track === "license" ? (
              <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="grid gap-6">
                  <p className="max-w-xl text-sm leading-relaxed text-paper-muted">
                    License the DAW & DOLL mascot and the companion spec to a toy partner. Royalty is a
                    percent of wholesale. An advance is paid up front and earned out against
                    that royalty. The brief’s stated band is 8–12%. Founder creative direction and IP stay put.
                  </p>
                  <Field
                    label="Wholesale the line receives"
                    value={a.wholesale}
                    min={8}
                    max={900}
                    step={0.01}
                    format={(n) => usd(n, true)}
                    onChange={(wholesale) => setA({ ...a, wholesale })}
                  />
                  <Field
                    label="Royalty"
                    hint="Stated band is 8–12% of wholesale."
                    value={a.royalty}
                    min={6}
                    max={16}
                    step={0.5}
                    format={(n) => `${n}%`}
                    onChange={(royalty) => setA({ ...a, royalty })}
                  />
                  <Field
                    label="Units sold"
                    value={a.units}
                    min={1000}
                    max={250000}
                    step={1000}
                    format={(n) => n.toLocaleString("en-US")}
                    onChange={(units) => setA({ ...a, units })}
                  />
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field
                      label="Factory BOM"
                      value={a.bom}
                      min={3}
                      max={400}
                      step={0.05}
                      format={(n) => usd(n, true)}
                      onChange={(bom) => setA({ ...a, bom })}
                    />
                    <Field
                      label="Landed extras"
                      hint="Pack, freight, duty, assembly."
                      value={a.landed}
                      min={0}
                      max={8}
                      step={0.05}
                      format={(n) => usd(n, true)}
                      onChange={(landed) => setA({ ...a, landed })}
                    />
                  </div>
                  <Field
                    label="Advance against royalties"
                    value={a.advance}
                    min={0}
                    max={100000}
                    step={1000}
                    format={(n) => usd(n)}
                    onChange={(advance) => setA({ ...a, advance })}
                  />
                </div>
                <aside className="grid content-start gap-4">
                  <Result
                    k="Founder cash, this volume"
                    v={usd(license.founderCash)}
                    note={
                      license.unrecouped > 0
                        ? `${usd(license.unrecouped)} of the advance is still unearned.`
                        : "Advance is earned out inside this volume."
                    }
                  />
                  <Result k="Royalty per unit" v={usd(license.royaltyUnit, true)} note={`${usd(license.royalty)} before any advance timing.`} />
                  <Result
                    k="Manufacturer keeps"
                    v={usd(license.partner)}
                    note={`${usd(license.partnerUnit, true)} per unit after BOM, landed cost, and royalty.`}
                    loss={license.partner < 0}
                  />
                </aside>
              </div>
            ) : (
              <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="grid gap-6">
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Assumption preset">
                    {(
                      [
                        ["cautious", "Cautious"],
                        ["base", "Base case"],
                        ["upside", "Upside"],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setPreset(id);
                          setB({ ...trackBPresets[id], bom: tier.bom, wholesale: tier.wholesale });
                        }}
                        className={
                          preset === id
                            ? "min-h-11 rounded-full bg-paper-ink px-4 text-sm font-semibold text-paper"
                            : "min-h-11 rounded-full border border-paper-line px-4 text-sm font-semibold"
                        }
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-paper-muted">
                    Capital covers tooling and launch, not the batch invoice. The batch is
                    paid from receipts. Shelf target stays {usd(tier.shelf, true)}; retailer spread
                    at this wholesale is {shelfTake >= 0 ? `${Math.round(shelfTake * 100)}%` : "above shelf"}.
                  </p>
                  <Field
                    label="Capital in"
                    hint="Brief range for a first tooling run is $25k–$50k."
                    value={b.capital}
                    min={10000}
                    max={80000}
                    step={1000}
                    format={(n) => usd(n)}
                    onChange={(capital) => patchB({ capital })}
                  />
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field
                      label="Batch built"
                      value={b.batch}
                      min={500}
                      max={40000}
                      step={100}
                      format={(n) => n.toLocaleString("en-US")}
                      onChange={(batch) => patchB({ batch })}
                    />
                    <Field
                      label="Sell-through"
                      value={b.sellThrough}
                      min={20}
                      max={100}
                      step={1}
                      format={(n) => `${n}%`}
                      onChange={(sellThrough) => patchB({ sellThrough })}
                    />
                  </div>
                  <Field
                    label="Wholesale received"
                    value={b.wholesale}
                    min={8}
                    max={900}
                    step={0.01}
                    format={(n) => usd(n, true)}
                    onChange={(wholesale) => patchB({ wholesale })}
                  />
                  <div className="grid gap-6 sm:grid-cols-3">
                    <Field label="BOM" value={b.bom} min={3} max={400} step={0.05} format={(n) => usd(n, true)} onChange={(bom) => patchB({ bom })} />
                    <Field label="Landed" value={b.landed} min={0} max={8} step={0.05} format={(n) => usd(n, true)} onChange={(landed) => patchB({ landed })} />
                    <Field label="Launch spend" value={b.opex} min={0} max={20000} step={250} format={(n) => usd(n)} onChange={(opex) => patchB({ opex })} />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field
                      label="Buyers who subscribe"
                      value={b.attach}
                      min={0}
                      max={60}
                      step={1}
                      format={(n) => `${n}%`}
                      onChange={(attach) => patchB({ attach })}
                    />
                    <Field
                      label="Companion plan, per year"
                      value={b.subPrice}
                      min={0}
                      max={96}
                      step={1}
                      format={(n) => usd(n, true)}
                      onChange={(subPrice) => patchB({ subPrice })}
                    />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field
                      label="Recoup sweep"
                      hint="Share of the sweep base until principal is back."
                      value={b.recoup}
                      min={50}
                      max={90}
                      step={1}
                      format={(n) => `${n}%`}
                      onChange={(recoup) => patchB({ recoup })}
                    />
                    <Field
                      label="Residual after payback"
                      hint="Hardware-line profit only. Brief band is 20–30%."
                      value={b.residual}
                      min={10}
                      max={40}
                      step={1}
                      format={(n) => `${n}%`}
                      onChange={(residual) => patchB({ residual })}
                    />
                  </div>
                </div>

                <aside className="grid content-start gap-4">
                  <Result
                    k="Principal back in"
                    v={paybackLabel(seed.months)}
                    note={
                      seed.months == null
                        ? "The sweep base is zero on these inputs."
                        : `${usd(seed.annualSweep)} a year goes to recoup, from a ${usd(seed.sweepBase)} sweep base.`
                    }
                  />
                  <Result
                    k="Partner, year 1"
                    v={usd(seed.years[0]?.partner ?? 0)}
                    note={`${usd(seed.years[0]?.remaining ?? 0)} of principal still out.`}
                  />
                  <Result
                    k="Founder keeps, year 1"
                    v={usd(seed.years[0]?.founder ?? 0)}
                    note="Includes the hardware result plus the founder’s share of subscriptions."
                    loss={(seed.years[0]?.founder ?? 0) < 0}
                  />
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-paper-line pt-4 text-sm">
                    <Mini k="Units sold" v={Math.round(seed.sold).toLocaleString("en-US")} />
                    <Mini k="Wholesale in" v={usd(seed.receipts)} />
                    <Mini k="Batch cost" v={usd(seed.batchCost)} />
                    <Mini k="Hardware result" v={usd(seed.hardwareNet)} />
                    <Mini k="Subscriptions" v={usd(seed.subs)} />
                    <Mini k="Sweep base" v={usd(seed.sweepBase)} />
                  </dl>
                </aside>
              </div>
            )}

            {track === "seed" && (
              <div className="mt-12">
                <h3 className="font-serif text-2xl">Same batch, four years</h3>
                <p className="mt-2 max-w-2xl text-sm text-paper-muted">
                  Each year repeats this batch. While principal is out, the partner takes the
                  sweep. The year it clears, the rest of that year flips to the residual. After
                  that, residual is hardware profit only.
                </p>
                <ol className="mt-6 grid gap-3 md:grid-cols-4">
                  {seed.years.map((row) => {
                    const max = Math.max(
                      ...seed.years.map((r) => Math.max(r.partner, r.founder, 0)),
                      1,
                    );
                    return (
                      <li key={row.year} className="border-t border-paper-line pt-3">
                        <p className="text-xs font-semibold uppercase tracking-widest text-paper-muted">
                          Year {row.year}
                        </p>
                        <p className="mt-1 text-sm">{phaseLabel(row.phase)}</p>
                        <div className="mt-3 grid gap-1.5" aria-hidden="true">
                          <Bar width={Math.max(0, row.partner) / max} tone="ink" />
                          <Bar width={Math.max(0, row.founder) / max} tone="cyan" />
                        </div>
                        <p className="mt-3 text-sm tabular-nums">
                          Partner {usd(row.partner)}
                        </p>
                        <p className={`text-sm tabular-nums ${row.founder < 0 ? "text-loss" : ""}`}>
                          Founder {usd(row.founder)}
                        </p>
                        <p className="text-xs tabular-nums text-paper-muted">
                          Left {usd(row.remaining)}
                        </p>
                      </li>
                    );
                  })}
                </ol>
                <p className="mt-3 flex flex-wrap gap-4 text-xs text-paper-muted">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-2 w-4 bg-paper-ink" /> Partner
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-2 w-4 bg-cyan-deep" /> Founder
                  </span>
                </p>
              </div>
            )}

            <div className="mt-12 grid gap-4 border-t border-paper-line pt-8 md:grid-cols-3">
              <Term
                n="01"
                title="Recoup"
                body="70% of net hardware contribution and companion-tier subscription revenue goes to the partner until 100% of principal is returned. The sliders above are the live version of that sentence."
              />
              <Term
                n="02"
                title="Residual"
                body="After payback the sweep ends. It flips to a passive share of hardware-line profit, proposed at 20–30%. Companion subscriptions after payback stay with the founder."
              />
              <Term n="03" title="Control" body={CONTROL} />
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={LIVE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-paper-ink px-5 text-sm font-semibold"
              >
                Review the live platform
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={href}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper-ink px-5 text-sm font-semibold text-paper"
              >
                <Mail className="size-4" aria-hidden="true" />
                Send a term sheet
              </a>
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-paper-muted">{DISCLAIMER}</p>
            <p className="mt-2 max-w-3xl text-xs leading-relaxed text-paper-muted">
              Visuals are pre-production concept renders. Wholesale, not the {usd(tier.shelf, true)} shelf
              price, is what the line receives. A hardware loss is not billed to the partner.
              Definitions travel with the note sent to {MAIL}.
            </p>
          </div>
        </section>

        <section id="partners" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
            <div className="rounded-3xl border border-cyan bg-card px-6 py-10 md:px-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet">Partnership</p>
              <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight md:text-5xl">{PARTNER_ASK}</h2>
              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
                {FOUNDER} {CONTROL}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={partnerHref}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-cyan px-5 text-sm font-semibold text-cyan-ink"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Talk to the founder
                </a>
                <a
                  href={LIVE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-5 text-sm font-semibold"
                >
                  Review the live platform
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">{DISCLAIMER}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="bg-bg px-3 py-3">
      <dt className="text-xs text-muted">{k}</dt>
      <dd className="mt-1 font-serif text-2xl tabular-nums">{v}</dd>
    </div>
  );
}

function Card({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <article className="rounded-2xl border border-line bg-card p-5">
      <p className="text-xs font-semibold tracking-widest text-cyan">{n}</p>
      <h3 className="mt-3 font-serif text-2xl">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
    </article>
  );
}

function Term({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <article>
      <p className="text-xs font-semibold tracking-widest text-cyan-deep">
        {n} — {title}
      </p>
      <p className="mt-2 text-sm leading-relaxed">{body}</p>
    </article>
  );
}

function Tab({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={on}
      onClick={onClick}
      className={
        on
          ? "min-h-11 rounded-full bg-paper-ink px-4 text-sm font-semibold text-paper"
          : "min-h-11 rounded-full px-4 text-sm font-semibold text-paper-ink"
      }
    >
      {children}
    </button>
  );
}

function Field({
  label,
  hint,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
}) {
  const id = label.replace(/\s+/g, "-").toLowerCase();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number(value.toFixed(2))}
          onChange={(e) => onChange(clamp(Number(e.target.value), min, max))}
          className="w-32 bg-transparent text-right font-serif text-2xl tabular-nums outline-none"
          aria-describedby={hint ? `${id}-hint` : undefined}
        />
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(clamp(Number(e.target.value), min, max))}
      />
      <p className="flex justify-between text-xs text-paper-muted">
        <span id={hint ? `${id}-hint` : undefined}>{hint ?? format(min)}</span>
        <span>{format(max)}</span>
      </p>
    </div>
  );
}

function Result({
  k,
  v,
  note,
  loss,
}: {
  k: string;
  v: string;
  note: string;
  loss?: boolean;
}) {
  return (
    <div className="border-t border-paper-line pt-3">
      <p className="text-xs font-semibold uppercase tracking-widest text-paper-muted">{k}</p>
      <p className={`mt-1 font-serif text-4xl tabular-nums ${loss ? "text-loss" : ""}`}>{v}</p>
      <p className="mt-1 text-sm text-paper-muted">{note}</p>
    </div>
  );
}

function Mini({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-paper-muted">{k}</dt>
      <dd className="tabular-nums font-medium">{v}</dd>
    </div>
  );
}

function Bar({ width, tone }: { width: number; tone: "ink" | "cyan" }) {
  return (
    <div className="h-2 bg-paper-line">
      <div
        className={tone === "ink" ? "h-full bg-paper-ink" : "h-full bg-cyan-deep"}
        style={{ width: `${Math.min(100, Math.max(0, width * 100))}%` }}
      />
    </div>
  );
}
