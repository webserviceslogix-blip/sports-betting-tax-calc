import Link from 'next/link';

const stateLinks = [
  { href: '/states/florida', label: 'Florida gambling tax' },
  { href: '/states/illinois', label: 'Illinois sports betting tax calculator' },
  { href: '/states/new-york', label: 'New York gambling tax calculator' },
  { href: '/states/new-jersey', label: 'NJ gambling tax calculator' },
  { href: '/states/pennsylvania', label: 'Pennsylvania sports betting tax' },
  { href: '/states/colorado', label: 'Colorado sports betting tax' },
];

export default function SportsbookTaxFaq({ className = 'mt-16 max-w-3xl' }: { className?: string }) {
  return (
    <section className={className}>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        DraftKings and FanDuel Sports Betting Tax Estimates
      </h2>
      <p className="text-gray-600 mb-6 leading-relaxed">
        Use the{' '}
        <Link href="/calculator" className="text-primary hover:underline">
          sports betting tax calculator
        </Link>{' '}
        to estimate federal and state tax on DraftKings,
        FanDuel, and other sportsbook winnings. Enter your other income, filing
        status, and state, then add your year-end totals from each sportsbook
        statement. The estimate covers the 2026 OBBBA 90% gambling loss
        deduction cap under IRC §165(d) and separates Form W-2G reporting from
        the total winnings you must report.
      </p>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            How do I use the calculator for DraftKings or FanDuel taxes?
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Download your DraftKings Win/Loss Statement or FanDuel Player
            Activity Statement, then enter total gambling winnings and total
            gambling losses for the year. Choose standard or itemized
            deductions. If you itemize in 2026, deductible losses are limited to
            90% of losses and cannot exceed winnings. Report total winnings on
            Schedule 1 (Form 1040), Line 8b, even when a sportsbook does not
            issue a tax form for every bet.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            How does the 2026 OBBBA 90% loss deduction cap affect my estimate?
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Under IRC §165(d) as amended by the OBBBA, itemizers can deduct only
            90% of gambling losses starting in 2026. If you win $10,000 and lose
            $10,000, you can deduct $9,000, leaving $1,000 of taxable phantom
            income. Recreational bettors who take the standard deduction cannot
            deduct losses at all. Some states, including Illinois, do not allow
            a state gambling loss deduction even when you itemize federally.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Is Form W-2G the same as my total DraftKings or FanDuel winnings?
          </h3>
          <p className="text-gray-600 leading-relaxed">
            No. A sportsbook generally issues Form W-2G for a single wager when
            the payout reduced by the wager (net win) meets the reporting
            threshold and the payout is at least 300 times the amount of the
            wager. The sports-betting threshold is $2,000 for 2026 under the
            OBBBA and $2,100 for 2027 under Rev. Proc. 2026-35. Annual totals
            on a sportsbook statement are not the W-2G test. All gambling
            winnings remain taxable even if no W-2G is issued. Check a single
            bet with the{' '}
            <Link href="/tools/w2g-checker" className="text-primary hover:underline">
              W-2G Checker
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          State calculators and parlay tax
        </h3>
        <p className="text-gray-600 mb-4 leading-relaxed">
          Open a state page for local rates and loss-deduction rules, or use the
          parlay tool for after-tax payout on a single ticket.
        </p>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          {stateLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="inline-block py-2 text-primary hover:underline">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/tools/parlay-tax" className="inline-block py-2 text-primary hover:underline">
              Parlay tax calculator
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
