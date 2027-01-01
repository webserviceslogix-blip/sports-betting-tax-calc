import { getAllStates } from '../src/lib/tax-calculator';
import { getStatePageMetadata } from '../src/lib/state-page-metadata';

const PA_DESCRIPTION =
  "Free PA gambling tax calculator for 2026. Estimate federal tax plus Pennsylvania's 3.07% flat tax on sports betting and casino winnings, with the OBBBA 90% loss cap.";
const PA_TITLE = 'Pennsylvania Sports Betting Tax Calculator 2026 | 3.07% Flat Tax Rate';
const PA_RENDERED_TITLE = `${PA_TITLE} | BetTaxCalc`;

function defaultDescription(name: string, rateDisplay: string, legal: boolean) {
  return `Calculate your ${name} sports betting taxes for 2026. ${rateDisplay} on gambling winnings. Sports betting is ${legal ? 'legal' : 'not yet legal'} in ${name}. Free calculator with OBBBA 90% loss cap.`;
}

function rateDisplayFor(slug: string) {
  const state = getAllStates().find((s) => s.slug === slug);
  if (!state) throw new Error(`Missing state ${slug}`);
  if (state.noIncomeTax) return 'No State Income Tax';
  if (state.flatRate) return `${(state.flatRate * 100).toFixed(2)}% Flat Tax Rate`;
  return 'Graduated Tax Rates';
}

let failed = 0;

function assertEqual(label: string, actual: unknown, expected: unknown) {
  if (actual === expected) {
    console.log(`PASS: ${label}`);
    console.log(`  ${String(actual)}`);
  } else {
    failed += 1;
    console.log(`FAIL: ${label}`);
    console.log(`  expected: ${String(expected)}`);
    console.log(`  actual:   ${String(actual)}`);
  }
}

const pa = getStatePageMetadata('pennsylvania');
assertEqual('PA description', pa.description, PA_DESCRIPTION);
assertEqual('PA title (generateMetadata)', pa.title, PA_TITLE);
assertEqual('PA rendered title', `${pa.title} | BetTaxCalc`, PA_RENDERED_TITLE);

for (const slug of ['new-york', 'florida'] as const) {
  const meta = getStatePageMetadata(slug);
  const state = getAllStates().find((s) => s.slug === slug);
  if (!state) throw new Error(`Missing state ${slug}`);
  const rateDisplay = rateDisplayFor(slug);
  assertEqual(
    `${slug} description unchanged`,
    meta.description,
    defaultDescription(state.name, rateDisplay, state.sportsBettingLegal),
  );
  assertEqual(
    `${slug} title unchanged`,
    meta.title,
    `${state.name} Sports Betting Tax Calculator 2026 | ${rateDisplay}`,
  );
}

const otherStates = getAllStates().filter((s) => s.slug !== 'pennsylvania');
for (const state of otherStates) {
  const meta = getStatePageMetadata(state.slug);
  const rateDisplay = rateDisplayFor(state.slug);
  const expected = defaultDescription(state.name, rateDisplay, state.sportsBettingLegal);
  if (meta.description !== expected) {
    failed += 1;
    console.log(`FAIL: ${state.slug} description drifted`);
    console.log(`  expected: ${expected}`);
    console.log(`  actual:   ${String(meta.description)}`);
  }
}
if (failed === 0) {
  console.log(`PASS: all ${otherStates.length} non-PA state descriptions still use the default template`);
}

if (failed > 0) {
  process.exit(1);
}
