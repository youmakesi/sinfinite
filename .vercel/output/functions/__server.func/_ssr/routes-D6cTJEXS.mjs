import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Mail, r as ArrowUpRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D6cTJEXS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var HARDWARE_TIERS = [
	{
		id: "core",
		button: "$29.99 — Core Desk Companion (Phase 1: Immediate Licensing / Seed Run)",
		shelf: 29.99,
		bom: 5.5,
		wholesale: 14.99,
		specs: "4-inch matte-black vinyl/ABS shell, rounded-square OLED face, ESP32 chip, built-in speaker, microSD slot, and USB-C tether. Offloads all AI voice and lip-sync rendering to the browser on Sinfinite™.",
		studio: "The $29.99 entry desk companion plugs into a laptop or phone running DAW & DOLL. Mascot Si sings the track; the browser does the rendering.",
		cost: "Voice and lip-sync render in the browser. The toy is a screen, a speaker, and a cable — illustratively about $5.50 of factory parts — not a cloud GPU in a plastic shell."
	},
	{
		id: "pro",
		button: "$129.99 — Pro Wireless Companion (Phase 2: Wireless Upgrade)",
		shelf: 129.99,
		bom: 24,
		wholesale: 64.99,
		specs: "Dual-mode Bluetooth 5.3 + Wi-Fi, internal rechargeable Li-ion battery, upgraded AMOLED screen, onboard MEMS mic array for hands-free wake, and single-axis motorized head tilt/bob for cord-free desk interaction.",
		studio: "The $129.99 Bluetooth model pairs wirelessly with the DAW & DOLL mobile or web app to sing and lip-sync tracks in real time.",
		cost: "Illustrative factory BOM about $24.00. The radio, battery, microphone, and tilt motor are on the unit. The studio still renders the voice and the mouth."
	},
	{
		id: "walker",
		button: "$1,299.99 — Autonomous Walker (Phase 3: Flagship Robotics Partnership)",
		shelf: 1299.99,
		bom: 320,
		wholesale: 649.99,
		specs: "Full articulated limbs/mobility, servo actuators, depth camera/SLAM room navigation, auto-return charging dock, and edge NPU compute enabling autonomous roaming, visual object lookup, and physical companion behaviors.",
		studio: "The $1,299.99 autonomous mobile walking robot adds onboard processing and lookup, so Mascot Si can leave the desk and still belong to the same studio.",
		cost: "Illustrative factory BOM about $320.00. Limbs, navigation, the dock, and onboard compute are a flagship partnership phase, not the Phase 1 bill of materials."
	}
];
function hardwareTier(id) {
	return HARDWARE_TIERS.find((tier) => tier.id === id) ?? HARDWARE_TIERS[0];
}
var trackADefaults = {
	wholesale: 14.99,
	royalty: 10,
	units: 4e4,
	bom: 5.5,
	landed: 3.25,
	advance: 15e3
};
var trackBPresets = {
	cautious: {
		capital: 45e3,
		batch: 3e3,
		sellThrough: 55,
		wholesale: 13.5,
		bom: 5.5,
		landed: 4,
		opex: 6e3,
		attach: 6,
		subPrice: 36,
		recoup: 70,
		residual: 20
	},
	base: {
		capital: 35e3,
		batch: 5e3,
		sellThrough: 80,
		wholesale: 14.99,
		bom: 5.5,
		landed: 3.25,
		opex: 4e3,
		attach: 12,
		subPrice: 36,
		recoup: 70,
		residual: 25
	},
	upside: {
		capital: 35e3,
		batch: 12e3,
		sellThrough: 90,
		wholesale: 16,
		bom: 5.5,
		landed: 2.75,
		opex: 5e3,
		attach: 22,
		subPrice: 48,
		recoup: 70,
		residual: 20
	}
};
function projectTrackA(i) {
	const cogs = i.bom + i.landed;
	const royaltyUnit = i.wholesale * (i.royalty / 100);
	const royalty = royaltyUnit * i.units;
	const founderCash = Math.max(i.advance, royalty);
	const unrecouped = Math.max(0, i.advance - royalty);
	const partnerUnit = i.wholesale - cogs - royaltyUnit;
	return {
		cogs,
		royaltyUnit,
		royalty,
		founderCash,
		unrecouped,
		partnerUnit,
		partner: partnerUnit * i.units
	};
}
function projectTrackB(i) {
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
	const years = [];
	let remaining = i.capital;
	for (let year = 1; year <= 4; year++) {
		if (sweepBase <= 0 || annualSweep <= 0) {
			years.push({
				year,
				partner: 0,
				founder: hardwareNet + subs,
				remaining,
				phase: "shortfall"
			});
			continue;
		}
		if (remaining <= .5) {
			const partner = positiveHardware * residualRate;
			years.push({
				year,
				partner,
				founder: hardwareNet + subs - partner,
				remaining: 0,
				phase: "residual"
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
			phase: rest > .001 ? "split" : "recoup"
		});
	}
	return {
		sold,
		receipts,
		batchCost,
		hardwareNet,
		subs,
		sweepBase,
		annualSweep,
		months: annualSweep > 0 ? i.capital / annualSweep * 12 : null,
		years
	};
}
function usd(n, cents = false) {
	const digits = cents || Math.abs(n) > 0 && Math.abs(n) < 100 ? 2 : 0;
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	}).format(n);
}
function paybackLabel(months) {
	if (months == null || !Number.isFinite(months)) return "Does not repay";
	if (months < 1) return "Under a month";
	const total = Math.round(months);
	const y = Math.floor(total / 12);
	const m = total % 12;
	if (y === 0) return `${m} mo`;
	if (m === 0) return y === 1 ? "1 yr" : `${y} yr`;
	return `${y} yr ${m} mo`;
}
function phaseLabel(phase) {
	if (phase === "recoup") return "Recoup";
	if (phase === "split") return "Recoup, then residual";
	if (phase === "residual") return "Residual";
	return "No sweep";
}
/** Common-law position only. Do not describe the mark as a federal registration. */
var COMMON_LAW_MARK = "Established common-law trademark and trade dress protection in AI/software with active paying users on Poe (poe.com/Sinfinite), backed by dated commercial records and direct control of youmake.ai properties.";
var MASCOT_TRADE_DRESS = "Protected Mascot Identity: The Sinfinite™ matte-black robot character (cyan eyes, teal waveform mouth, purple antenna, and purple chest emblem) is the official visual identifier and trade dress of our live, monetized AI engine, preventing third-party duplication of the physical toy's likeness.";
var CHANNEL_LOOP = "Every physical unit is an offline billboard for DAW & DOLL. Out-of-the-box QR onboarding opens the live free lip-sync studio (perchance.org/sinfinite), the monetized Fable 5.2 bot (poe.com/Sinfinite), and youmake.ai — and binds the buyer to the same beats, stems, and mascot they just heard.";
var CATEGORY = "DAW & DOLL";
var TAGLINE = "Music On The Fly With Mascot Si";
var DAW_DOLL = "DAW & DOLL is an interactive talking-head music studio. Creators build custom mascots and multi-character entourages, like Build-A-Bear on the fly, and bind every beat, vocal stem, and audio loop to swappable outfits, accessories, and real-time lip-sync.";
var FOUNDER = "Shane Alan Kanode built the working foundation under DroidShane and YouMake AI.";
var FOUNDATION = [
	"Live browser engine",
	"Five-point facial morph calibration",
	"Stop-motion sequencing",
	"Multi-tier voice synthesis",
	"Established common-law trademark"
];
var PARTNER_ASK = "The founder is actively seeking strategic partners, developers, or licensing allies to integrate commercial music generation APIs, scale distribution, and manufacture the hardware tiers while preserving founder creative direction and IP ownership.";
var LIVE = "https://perchance.org/sinfinite";
var POE = "https://poe.com/Sinfinite";
var YOUMAKE = "https://www.youmake.ai/";
var DEMO = "https://www.youtube.com/watch?v=rhKupZ3Hvto";
var CHANNEL = "https://www.youtube.com/@DroidShane";
var MAIL = "admin@youmake.ai";
var CONTROL = "The founder retains majority operational and voting control, domain ownership si.youmake.ai, and strategic direction.";
var DISCLAIMER = "Illustrative only. The model uses your inputs, not company results. This page is not an offer to sell securities. Formal questions go to admin@youmake.ai.";
function clamp(n, min, max) {
	if (Number.isNaN(n)) return min;
	return Math.min(max, Math.max(min, n));
}
function mailHref(subject, body) {
	return `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function Brief() {
	const [tierId, setTierId] = (0, import_react.useState)("core");
	const [track, setTrack] = (0, import_react.useState)("seed");
	const [a, setA] = (0, import_react.useState)(trackADefaults);
	const [b, setB] = (0, import_react.useState)(trackBPresets.base);
	const [preset, setPreset] = (0, import_react.useState)("base");
	const tier = hardwareTier(tierId);
	const license = (0, import_react.useMemo)(() => projectTrackA(a), [a]);
	const seed = (0, import_react.useMemo)(() => projectTrackB(b), [b]);
	function applyTier(id) {
		const next = hardwareTier(id);
		setTierId(id);
		setPreset(null);
		setA((prev) => ({
			...prev,
			bom: next.bom,
			wholesale: next.wholesale
		}));
		setB((prev) => ({
			...prev,
			bom: next.bom,
			wholesale: next.wholesale
		}));
	}
	function patchB(patch) {
		setPreset(null);
		setB((prev) => ({
			...prev,
			...patch
		}));
	}
	const shelfTake = tier.shelf > 0 ? (tier.shelf - b.wholesale) / tier.shelf : 0;
	const letter = track === "license" ? [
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
		DISCLAIMER
	].join("\n") : [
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
		DISCLAIMER
	].join("\n");
	const href = mailHref(track === "license" ? "Sinfinite Companion licensing note" : "Sinfinite Companion term sheet", letter);
	const partnerHref = mailHref("DAW & DOLL — partnership", [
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
		DISCLAIMER
	].join("\n"));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3 md:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#top",
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/favicon.svg",
							alt: "",
							className: "size-8"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold tracking-wide",
							children: "DAW & DOLL"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden text-xs tracking-wide text-muted lg:block",
						children: TAGLINE
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "ml-auto hidden items-center gap-2 md:flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: LIVE,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-cyan px-4 text-sm font-semibold text-cyan-ink",
							children: ["Review the live platform", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
								className: "size-4",
								"aria-hidden": "true"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href,
							className: "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								className: "size-4",
								"aria-hidden": "true"
							}), "Send a term sheet"]
						})]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "top",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto grid max-w-6xl items-end gap-10 px-5 py-12 md:grid-cols-2 md:px-8 md:py-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-widest text-cyan",
							children: CATEGORY
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 font-serif text-4xl leading-none text-ink md:text-6xl",
							children: TAGLINE
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-xl text-lg leading-relaxed text-muted",
							children: DAW_DOLL
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl text-sm leading-relaxed text-ink",
							children: tier.studio
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: LIVE,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-cyan px-5 text-sm font-semibold text-cyan-ink",
								children: ["Review the live platform", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
									className: "size-4",
									"aria-hidden": "true"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#deal",
								className: "inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-semibold",
								children: "Run the deal math"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									k: "Shelf target",
									v: usd(tier.shelf, true)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									k: "Est. factory BOM",
									v: usd(tier.bom, true)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									k: "Recoup sweep",
									v: "70%"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									k: "Software IP",
									v: "100%"
								})
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "overflow-hidden rounded-2xl border border-line bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/media/concept-desk.jpg",
							alt: "Concept render of a matte-black Sinfinite desk toy on a creator desk, tethered to a laptop by a braided USB-C cable",
							className: "aspect-video w-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
							className: "flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-xs text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold uppercase tracking-widest text-ink",
								children: "3D hardware concept visualization"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Not a manufactured unit" })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-y border-line bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-[16rem_1fr] md:px-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto w-full max-w-64 overflow-hidden rounded-2xl border border-line bg-bg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: "/media/sinfinite-live.mp4",
								poster: "/media/mascot-ref.jpg",
								autoPlay: true,
								muted: true,
								loop: true,
								playsInline: true,
								className: "aspect-square w-full object-cover",
								"aria-label": "Loop from the live Sinfinite mascot on Perchance"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-widest text-violet",
								children: "Working foundation · already public"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 font-serif text-4xl leading-tight",
								children: "The mouth already follows the voice."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 max-w-2xl text-base leading-relaxed text-muted",
								children: [FOUNDER, " Sinfinite on Perchance is the live browser engine behind DAW & DOLL: upload audio or chat, the mascot mouth tracks the voice, and you can download an MP4. Heavy synthesis stays in the browser, so the $29.99 desk piece does not need an onboard AI chip."]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-5 grid gap-2 text-sm text-ink sm:grid-cols-2",
								children: FOUNDATION.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "border-l-2 border-cyan pl-3",
									children: item
								}, item))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 text-sm text-ink",
								children: [
									"Live generator:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: LIVE,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "font-semibold text-cyan underline decoration-cyan/40 underline-offset-4",
										children: "perchance.org/sinfinite"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: DEMO,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "underline underline-offset-4",
										children: "YouTube demo"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: CHANNEL,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "underline underline-offset-4",
										children: "@DroidShane"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: YOUMAKE,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "underline underline-offset-4",
										children: "youmake.ai"
									}) })
								]
							})
						] })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-[18rem_1fr] md:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "mx-auto w-full max-w-72 overflow-hidden rounded-2xl border border-line bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							src: "/media/mascot-mockup.mp4",
							poster: "/media/mascot-mockup.jpg",
							controls: true,
							playsInline: true,
							preload: "metadata",
							className: "w-full bg-bg",
							"aria-label": "AI mockup of Mascot Si lip-syncing in a studio outfit. The clip ends on YOUMAKE.SI. Not a manufactured unit."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
							className: "flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-xs text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold uppercase tracking-widest text-ink",
								children: "AI mockup"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Not a manufactured unit" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-widest text-cyan",
							children: "Character reel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-serif text-4xl leading-tight",
							children: "The outfit changes. The mascot stays."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-2xl text-base leading-relaxed text-muted",
							children: "This generated clip is DAW & DOLL in one pass. Mascot Si wears a swappable studio outfit — headphones, crown antennas, a mixer chest, and jacket patches for Sinfinite and DroidShane — and lip-syncs a track. The end card reads YOUMAKE.SI. It is an AI mockup, not the $29.99 desk companion, the Bluetooth unit, or the walking robot."
						})
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl px-5 py-14 md:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-serif text-3xl",
							children: "The breakdown"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 grid gap-2",
							role: "tablist",
							"aria-label": "Hardware roadmap",
							children: HARDWARE_TIERS.map((item) => {
								const on = item.id === tier.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "tab",
									"aria-selected": on,
									onClick: () => applyTier(item.id),
									className: on ? "min-h-11 rounded-2xl border border-cyan bg-cyan px-4 py-3 text-left text-sm font-semibold text-cyan-ink" : "min-h-11 rounded-2xl border border-line px-4 py-3 text-left text-sm font-semibold text-ink",
									children: item.button
								}, item.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-sm font-semibold text-cyan",
							children: ["Est. BOM: ", usd(tier.bom, true)]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-3xl text-sm leading-relaxed text-ink",
							children: tier.studio
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 grid gap-4 md:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									n: "01",
									title: "The product",
									body: tier.specs
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									n: "02",
									title: "The loop",
									body: CHANNEL_LOOP
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									n: "03",
									title: "The cost",
									body: tier.cost
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 grid gap-8 border-t border-line pt-10 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-semibold uppercase tracking-widest text-muted",
								children: "Already in hand"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-4 grid gap-3 text-sm leading-relaxed",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: FOUNDER }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Established common-law trademark and trade dress protection in AI/software with active paying users on Poe (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: POE,
											className: "text-cyan underline underline-offset-4",
											target: "_blank",
											rel: "noopener noreferrer",
											children: "poe.com/Sinfinite"
										}),
										"), backed by dated commercial records and direct control of ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: YOUMAKE,
											className: "text-cyan underline underline-offset-4",
											target: "_blank",
											rel: "noopener noreferrer",
											children: "youmake.ai"
										}),
										" properties."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: MASCOT_TRADE_DRESS }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Live Google Play listing (YouMake AI Apps) and working multi-tenant creator platform." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Live Sinfinite™ AI lip-sync & voice engine (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: LIVE,
											className: "text-cyan underline underline-offset-4",
											target: "_blank",
											rel: "noopener noreferrer",
											children: "perchance.org/sinfinite"
										}),
										") with active creator demos on YouTube (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: CHANNEL,
											className: "text-cyan underline underline-offset-4",
											target: "_blank",
											rel: "noopener noreferrer",
											children: "@DroidShane"
										}),
										")."
									] })
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-semibold uppercase tracking-widest text-muted",
								children: "What a partner is licensing"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-4 grid gap-3 text-sm leading-relaxed text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "DAW & DOLL, the mascot trade dress, and the three-tier hardware spec." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A studio that already runs in the browser. The manufacturer does not build the app." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Founder keeps creative direction, IP ownership, and the YouMake platform. A partner scales distribution and the hardware line." })
								]
							})] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "deal",
					className: "scroll-mt-20 bg-paper text-paper-ink",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-6xl px-5 py-14 md:px-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-end justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-widest text-cyan-deep",
									children: "Partnership models"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-2 font-serif text-4xl",
									children: "Illustrative terms"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex rounded-full border border-paper-line p-1",
									role: "tablist",
									"aria-label": "Partnership track",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
										on: track === "license",
										onClick: () => setTrack("license"),
										children: "A · License"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
										on: track === "seed",
										onClick: () => setTrack("seed"),
										children: "B · Seed run"
									})]
								})]
							}),
							track === "license" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "max-w-xl text-sm leading-relaxed text-paper-muted",
											children: "License the DAW & DOLL mascot and the companion spec to a toy partner. Royalty is a percent of wholesale. An advance is paid up front and earned out against that royalty. The brief’s stated band is 8–12%. Founder creative direction and IP stay put."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Wholesale the line receives",
											value: a.wholesale,
											min: 8,
											max: 900,
											step: .01,
											format: (n) => usd(n, true),
											onChange: (wholesale) => setA({
												...a,
												wholesale
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Royalty",
											hint: "Stated band is 8–12% of wholesale.",
											value: a.royalty,
											min: 6,
											max: 16,
											step: .5,
											format: (n) => `${n}%`,
											onChange: (royalty) => setA({
												...a,
												royalty
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Units sold",
											value: a.units,
											min: 1e3,
											max: 25e4,
											step: 1e3,
											format: (n) => n.toLocaleString("en-US"),
											onChange: (units) => setA({
												...a,
												units
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-6 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Factory BOM",
												value: a.bom,
												min: 3,
												max: 400,
												step: .05,
												format: (n) => usd(n, true),
												onChange: (bom) => setA({
													...a,
													bom
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Landed extras",
												hint: "Pack, freight, duty, assembly.",
												value: a.landed,
												min: 0,
												max: 8,
												step: .05,
												format: (n) => usd(n, true),
												onChange: (landed) => setA({
													...a,
													landed
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Advance against royalties",
											value: a.advance,
											min: 0,
											max: 1e5,
											step: 1e3,
											format: (n) => usd(n),
											onChange: (advance) => setA({
												...a,
												advance
											})
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
									className: "grid content-start gap-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Result, {
											k: "Founder cash, this volume",
											v: usd(license.founderCash),
											note: license.unrecouped > 0 ? `${usd(license.unrecouped)} of the advance is still unearned.` : "Advance is earned out inside this volume."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Result, {
											k: "Royalty per unit",
											v: usd(license.royaltyUnit, true),
											note: `${usd(license.royalty)} before any advance timing.`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Result, {
											k: "Manufacturer keeps",
											v: usd(license.partner),
											note: `${usd(license.partnerUnit, true)} per unit after BOM, landed cost, and royalty.`,
											loss: license.partner < 0
										})
									]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-2",
											role: "group",
											"aria-label": "Assumption preset",
											children: [
												["cautious", "Cautious"],
												["base", "Base case"],
												["upside", "Upside"]
											].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setPreset(id);
													setB({
														...trackBPresets[id],
														bom: tier.bom,
														wholesale: tier.wholesale
													});
												},
												className: preset === id ? "min-h-11 rounded-full bg-paper-ink px-4 text-sm font-semibold text-paper" : "min-h-11 rounded-full border border-paper-line px-4 text-sm font-semibold",
												children: label
											}, id))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "max-w-xl text-sm leading-relaxed text-paper-muted",
											children: [
												"Capital covers tooling and launch, not the batch invoice. The batch is paid from receipts. Shelf target stays ",
												usd(tier.shelf, true),
												"; retailer spread at this wholesale is ",
												shelfTake >= 0 ? `${Math.round(shelfTake * 100)}%` : "above shelf",
												"."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Capital in",
											hint: "Brief range for a first tooling run is $25k–$50k.",
											value: b.capital,
											min: 1e4,
											max: 8e4,
											step: 1e3,
											format: (n) => usd(n),
											onChange: (capital) => patchB({ capital })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-6 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Batch built",
												value: b.batch,
												min: 500,
												max: 4e4,
												step: 100,
												format: (n) => n.toLocaleString("en-US"),
												onChange: (batch) => patchB({ batch })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Sell-through",
												value: b.sellThrough,
												min: 20,
												max: 100,
												step: 1,
												format: (n) => `${n}%`,
												onChange: (sellThrough) => patchB({ sellThrough })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Wholesale received",
											value: b.wholesale,
											min: 8,
											max: 900,
											step: .01,
											format: (n) => usd(n, true),
											onChange: (wholesale) => patchB({ wholesale })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-6 sm:grid-cols-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
													label: "BOM",
													value: b.bom,
													min: 3,
													max: 400,
													step: .05,
													format: (n) => usd(n, true),
													onChange: (bom) => patchB({ bom })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
													label: "Landed",
													value: b.landed,
													min: 0,
													max: 8,
													step: .05,
													format: (n) => usd(n, true),
													onChange: (landed) => patchB({ landed })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
													label: "Launch spend",
													value: b.opex,
													min: 0,
													max: 2e4,
													step: 250,
													format: (n) => usd(n),
													onChange: (opex) => patchB({ opex })
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-6 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Buyers who subscribe",
												value: b.attach,
												min: 0,
												max: 60,
												step: 1,
												format: (n) => `${n}%`,
												onChange: (attach) => patchB({ attach })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Companion plan, per year",
												value: b.subPrice,
												min: 0,
												max: 96,
												step: 1,
												format: (n) => usd(n, true),
												onChange: (subPrice) => patchB({ subPrice })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-6 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Recoup sweep",
												hint: "Share of the sweep base until principal is back.",
												value: b.recoup,
												min: 50,
												max: 90,
												step: 1,
												format: (n) => `${n}%`,
												onChange: (recoup) => patchB({ recoup })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
												label: "Residual after payback",
												hint: "Hardware-line profit only. Brief band is 20–30%.",
												value: b.residual,
												min: 10,
												max: 40,
												step: 1,
												format: (n) => `${n}%`,
												onChange: (residual) => patchB({ residual })
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
									className: "grid content-start gap-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Result, {
											k: "Principal back in",
											v: paybackLabel(seed.months),
											note: seed.months == null ? "The sweep base is zero on these inputs." : `${usd(seed.annualSweep)} a year goes to recoup, from a ${usd(seed.sweepBase)} sweep base.`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Result, {
											k: "Partner, year 1",
											v: usd(seed.years[0]?.partner ?? 0),
											note: `${usd(seed.years[0]?.remaining ?? 0)} of principal still out.`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Result, {
											k: "Founder keeps, year 1",
											v: usd(seed.years[0]?.founder ?? 0),
											note: "Includes the hardware result plus the founder’s share of subscriptions.",
											loss: (seed.years[0]?.founder ?? 0) < 0
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
											className: "grid grid-cols-2 gap-x-4 gap-y-3 border-t border-paper-line pt-4 text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
													k: "Units sold",
													v: Math.round(seed.sold).toLocaleString("en-US")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
													k: "Wholesale in",
													v: usd(seed.receipts)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
													k: "Batch cost",
													v: usd(seed.batchCost)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
													k: "Hardware result",
													v: usd(seed.hardwareNet)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
													k: "Subscriptions",
													v: usd(seed.subs)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
													k: "Sweep base",
													v: usd(seed.sweepBase)
												})
											]
										})
									]
								})]
							}),
							track === "seed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-12",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-serif text-2xl",
										children: "Same batch, four years"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 max-w-2xl text-sm text-paper-muted",
										children: "Each year repeats this batch. While principal is out, the partner takes the sweep. The year it clears, the rest of that year flips to the residual. After that, residual is hardware profit only."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
										className: "mt-6 grid gap-3 md:grid-cols-4",
										children: seed.years.map((row) => {
											const max = Math.max(...seed.years.map((r) => Math.max(r.partner, r.founder, 0)), 1);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "border-t border-paper-line pt-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs font-semibold uppercase tracking-widest text-paper-muted",
														children: ["Year ", row.year]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 text-sm",
														children: phaseLabel(row.phase)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-3 grid gap-1.5",
														"aria-hidden": "true",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															width: Math.max(0, row.partner) / max,
															tone: "ink"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
															width: Math.max(0, row.founder) / max,
															tone: "cyan"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "mt-3 text-sm tabular-nums",
														children: ["Partner ", usd(row.partner)]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: `text-sm tabular-nums ${row.founder < 0 ? "text-loss" : ""}`,
														children: ["Founder ", usd(row.founder)]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs tabular-nums text-paper-muted",
														children: ["Left ", usd(row.remaining)]
													})
												]
											}, row.year);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-3 flex flex-wrap gap-4 text-xs text-paper-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-2 w-4 bg-paper-ink" }), " Partner"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-2 w-4 bg-cyan-deep" }), " Founder"]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-12 grid gap-4 border-t border-paper-line pt-8 md:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Term, {
										n: "01",
										title: "Recoup",
										body: "70% of net hardware contribution and companion-tier subscription revenue goes to the partner until 100% of principal is returned. The sliders above are the live version of that sentence."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Term, {
										n: "02",
										title: "Residual",
										body: "After payback the sweep ends. It flips to a passive share of hardware-line profit, proposed at 20–30%. Companion subscriptions after payback stay with the founder."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Term, {
										n: "03",
										title: "Control",
										body: CONTROL
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: LIVE,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-paper-ink px-5 text-sm font-semibold",
									children: ["Review the live platform", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
										className: "size-4",
										"aria-hidden": "true"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href,
									className: "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper-ink px-5 text-sm font-semibold text-paper",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
										className: "size-4",
										"aria-hidden": "true"
									}), "Send a term sheet"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-3xl text-sm leading-relaxed text-paper-muted",
								children: DISCLAIMER
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 max-w-3xl text-xs leading-relaxed text-paper-muted",
								children: [
									"Visuals are pre-production concept renders. Wholesale, not the ",
									usd(tier.shelf, true),
									" shelf price, is what the line receives. A hardware loss is not billed to the partner. Definitions travel with the note sent to ",
									MAIL,
									"."
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "partners",
					className: "scroll-mt-20 border-t border-line",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto max-w-6xl px-5 py-16 md:px-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-cyan bg-card px-6 py-10 md:px-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-widest text-violet",
									children: "Partnership"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 max-w-3xl font-serif text-3xl leading-tight md:text-5xl",
									children: PARTNER_ASK
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-5 max-w-3xl text-sm leading-relaxed text-muted",
									children: [
										FOUNDER,
										" ",
										CONTROL
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 flex flex-wrap gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: partnerHref,
										className: "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-cyan px-5 text-sm font-semibold text-cyan-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
											className: "size-4",
											"aria-hidden": "true"
										}), "Talk to the founder"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: LIVE,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-5 text-sm font-semibold",
										children: ["Review the live platform", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
											className: "size-4",
											"aria-hidden": "true"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-6 max-w-3xl text-sm leading-relaxed text-muted",
									children: DISCLAIMER
								})
							]
						})
					})
				})
			]
		})]
	});
}
function Stat({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-bg px-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1 font-serif text-2xl tabular-nums",
			children: v
		})]
	});
}
function Card({ n, title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-2xl border border-line bg-card p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-widest text-cyan",
				children: n
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-3 font-serif text-2xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: body
			})
		]
	});
}
function Term({ n, title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-xs font-semibold tracking-widest text-cyan-deep",
		children: [
			n,
			" — ",
			title
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-2 text-sm leading-relaxed",
		children: body
	})] });
}
function Tab({ on, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		role: "tab",
		"aria-selected": on,
		onClick,
		className: on ? "min-h-11 rounded-full bg-paper-ink px-4 text-sm font-semibold text-paper" : "min-h-11 rounded-full px-4 text-sm font-semibold text-paper-ink",
		children
	});
}
function Field({ label, hint, value, min, max, step, format, onChange }) {
	const id = label.replace(/\s+/g, "-").toLowerCase();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: id,
				className: "text-sm font-medium",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id,
				type: "number",
				inputMode: "decimal",
				min,
				max,
				step,
				value: Number(value.toFixed(2)),
				onChange: (e) => onChange(clamp(Number(e.target.value), min, max)),
				className: "w-32 bg-transparent text-right font-serif text-2xl tabular-nums outline-none",
				"aria-describedby": hint ? `${id}-hint` : void 0
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "range",
			min,
			max,
			step,
			value,
			"aria-label": label,
			onChange: (e) => onChange(clamp(Number(e.target.value), min, max))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex justify-between text-xs text-paper-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				id: hint ? `${id}-hint` : void 0,
				children: hint ?? format(min)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: format(max) })]
		})
	] });
}
function Result({ k, v, note, loss }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-t border-paper-line pt-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-widest text-paper-muted",
				children: k
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-1 font-serif text-4xl tabular-nums ${loss ? "text-loss" : ""}`,
				children: v
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-paper-muted",
				children: note
			})
		]
	});
}
function Mini({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-paper-muted",
		children: k
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "tabular-nums font-medium",
		children: v
	})] });
}
function Bar({ width, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-2 bg-paper-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: tone === "ink" ? "h-full bg-paper-ink" : "h-full bg-cyan-deep",
			style: { width: `${Math.min(100, Math.max(0, width * 100))}%` }
		})
	});
}
var SplitComponent = Brief;
//#endregion
export { SplitComponent as component };
