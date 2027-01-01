import type { Metadata } from 'next';
import { getState } from '@/lib/tax-calculator';

const PENNSYLVANIA_META_DESCRIPTION =
  "Free PA gambling tax calculator for 2026. Estimate federal tax plus Pennsylvania's 3.07% flat tax on sports betting and casino winnings, with the OBBBA 90% loss cap.";

export function getStatePageMetadata(slug: string): Metadata {
  const state = getState(slug);
  if (!state) return { title: 'State Not Found' };

  const rateDisplay = state.noIncomeTax
    ? 'No State Income Tax'
    : state.flatRate
    ? `${(state.flatRate * 100).toFixed(2)}% Flat Tax Rate`
    : 'Graduated Tax Rates';

  const legalNote = state.sportsBettingLegal
    ? 'Legal'
    : 'Not Yet Legal';

  const defaultDescription = `Calculate your ${state.name} sports betting taxes for 2026. ${rateDisplay} on gambling winnings. Sports betting is ${legalNote.toLowerCase()} in ${state.name}. Free calculator with OBBBA 90% loss cap.`;

  return {
    title: `${state.name} Sports Betting Tax Calculator 2026 | ${rateDisplay}`,
    description: slug === 'pennsylvania' ? PENNSYLVANIA_META_DESCRIPTION : defaultDescription,
    openGraph: {
      title: `${state.name} Sports Betting Tax Calculator 2026`,
      description: `Free ${state.name} gambling tax calculator. ${rateDisplay} + federal tax. Updated for 2026 OBBBA rules.`,
    },
  };
}
