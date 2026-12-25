import type { Metadata } from "next";
import type { StateData } from "@/lib/tax-calculator";

export const SITE_OG_IMAGE = {
  url: "/og-image.svg",
  width: 1200,
  height: 630,
  alt: "BetTaxCalc — Sports Betting Tax Calculator 2026",
} as const;

export function pageSocialMetadata(
  title: string,
  description: string
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "BetTaxCalc",
      title,
      description,
      images: [SITE_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE_OG_IMAGE.url],
    },
  };
}

function formatPercent(rate: number): string {
  const pct = Math.round(rate * 10000) / 100;
  return `${pct}%`;
}

function getStateRateBounds(state: StateData): { min: number; max: number } | null {
  if (state.noIncomeTax || state.taxType === "none") return null;
  if (state.flatRate != null) {
    return { min: state.flatRate, max: state.flatRate };
  }
  if (state.rates.length === 0) return null;
  const rates = state.rates.map((bracket) => bracket.rate);
  return { min: Math.min(...rates), max: Math.max(...rates) };
}

function getShortRateLabel(state: StateData): string {
  const bounds = getStateRateBounds(state);
  if (!bounds) return "No State Tax";
  if (bounds.min === bounds.max) return `${formatPercent(bounds.min)} Flat`;
  return `${formatPercent(bounds.min)}–${formatPercent(bounds.max)}`;
}

const STATE_METADATA_OVERRIDES: Record<
  string,
  { title: string; description: string }
> = {
  "new-york": {
    title: "Free New York Gambling Tax Calculator 2026 | 4%–10.9%",
    description:
      "Free New York gambling tax calculator for 2026. Estimate federal tax plus 4%–10.9% NY rates, and NYC tax for city residents. Includes the 90% loss cap.",
  },
  pennsylvania: {
    title: "Pennsylvania Gambling Tax Calculator 2026 | 3.07% Flat",
    description:
      "Free Pennsylvania gambling tax calculator for 2026. PA uses a 3.07% flat rate on top of federal tax. Instant estimate with the 90% loss cap and W-2G rules.",
  },
  california: {
    title: "California Gambling Tax Calculator 2026 | Up to 12.3%",
    description:
      "Free California gambling tax calculator for 2026. Most winnings face graduated rates up to 12.3%. Sports betting is not legal. Federal tax still applies.",
  },
  texas: {
    title: "Texas Gambling Tax Calculator 2026 | No State Income Tax",
    description:
      "Free Texas gambling tax calculator for 2026. Texas has no state income tax, so winnings are typically taxed federally only. Sports betting is not legal.",
  },
  massachusetts: {
    title: "Massachusetts Gambling Tax Calculator 2026 | 5% Flat",
    description:
      "Free Massachusetts gambling tax calculator for 2026. MA has a 5% flat tax and does not allow state loss deductions. Instant federal and state estimate.",
  },
};

function pickLengthFit(candidates: string[], min: number, max: number): string {
  return (
    candidates.find((candidate) => candidate.length >= min && candidate.length <= max) ??
    candidates.find((candidate) => candidate.length <= max) ??
    candidates[candidates.length - 1]
  );
}

function buildDefaultStateDescription(state: StateData): string {
  const bounds = getStateRateBounds(state);
  const rateBit = !bounds
    ? "No state income tax"
    : bounds.min === bounds.max
      ? `${formatPercent(bounds.min)} flat state tax`
      : `${formatPercent(bounds.min)}–${formatPercent(bounds.max)} state tax`;
  const legalBit = state.sportsBettingLegal
    ? "Sports betting is legal"
    : "Sports betting is not legal";
  const lossBit = state.noIncomeTax
    ? "Federal tax still applies"
    : state.lossDeductionAllowed
      ? "Loss deductions allowed if you itemize"
      : "No state loss deduction";

  const description = pickLengthFit(
    [
      `Free ${state.name} gambling tax calculator for 2026. ${rateBit}. ${legalBit}. ${lossBit}. Instant federal and state estimate.`,
      `Free ${state.name} gambling tax calculator for 2026. ${rateBit}. ${legalBit}. Instant federal and state estimate with the 90% loss cap.`,
      `${state.name} gambling tax calculator for 2026: ${rateBit}. ${legalBit}. Free instant federal and state estimate with the 90% loss cap.`,
      `${state.name} gambling tax calculator for 2026: ${rateBit}. ${legalBit}. ${lossBit}. Free instant federal and state estimate.`,
      `Free ${state.name} gambling tax calculator for 2026. ${rateBit}. ${legalBit}. Instant federal and state estimate.`,
      `Free ${state.name} gambling tax calculator for 2026. ${rateBit}. Instant federal and state estimate with the 90% loss cap.`,
    ],
    140,
    155
  );

  if (description.length >= 140) return description;

  return (
    pickLengthFit(
      [
        `${description} Includes the 90% loss cap.`,
        `${description} Updated for 2026 rules.`,
        `${description} Free to use.`,
      ],
      140,
      155
    )
  );
}

export function buildStateMetadata(state: StateData): {
  title: string;
  description: string;
} {
  const override = STATE_METADATA_OVERRIDES[state.slug];
  if (override) return override;

  const topic = state.sportsBettingLegal ? "Sports Betting Tax" : "Gambling Tax";
  const rateLabel = getShortRateLabel(state);
  const titleCandidates = [
    `${state.name} ${topic} Calculator 2026 | ${rateLabel}`,
    `${state.name} ${topic} 2026 | ${rateLabel}`,
    `${state.name} Tax Calculator 2026 | ${rateLabel}`,
    `${state.name} Tax Calculator 2026`,
  ];
  const fittedTitle =
    titleCandidates.find((candidate) => candidate.length <= 60) ??
    `${state.name} Tax Calculator 2026`;
  const title =
    fittedTitle.length < 50 && `Free ${fittedTitle}`.length <= 60
      ? `Free ${fittedTitle}`
      : fittedTitle;

  return { title, description: buildDefaultStateDescription(state) };
}
