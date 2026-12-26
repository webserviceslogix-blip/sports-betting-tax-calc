import Link from 'next/link';

type TaxPartnerId = 'turbotax' | 'freetaxusa' | 'taxslayer' | 'taxact';

interface TaxPartner {
  id: TaxPartnerId;
  name: string;
  badge: string;
  summary: string;
  highlights: readonly [string, string, string];
  ctaLabel: string;
  href: string;
}

function resolveAffiliateUrl(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;

  try {
    const url = new URL(trimmed);
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      return trimmed;
    }
  } catch {
    // Invalid env values fall back to the official partner homepage.
  }

  return fallback;
}

function getTaxPartners(): TaxPartner[] {
  return [
    {
      id: 'turbotax',
      name: 'TurboTax',
      badge: 'Best overall',
      summary: 'Best overall for W-2G and Schedule A itemizing.',
      highlights: [
        'Guided W-2G and gambling income entry',
        'Schedule A itemizing for gambling losses',
        'Step-by-step federal and state filing',
      ],
      ctaLabel: 'File with TurboTax',
      href: resolveAffiliateUrl(
        process.env.NEXT_PUBLIC_TURBOTAX_AFFILIATE_URL,
        'https://turbotax.intuit.com/',
      ),
    },
    {
      id: 'freetaxusa',
      name: 'FreeTaxUSA',
      badge: 'Best budget',
      summary: 'Best budget option — free federal filing, supports W-2G and gambling losses.',
      highlights: [
        'Free federal return for every tax situation',
        'W-2G gambling income supported',
        'Schedule A gambling loss deductions',
      ],
      ctaLabel: 'File with FreeTaxUSA',
      href: resolveAffiliateUrl(
        process.env.NEXT_PUBLIC_FREETAXUSA_AFFILIATE_URL,
        'https://www.freetaxusa.com/',
      ),
    },
    {
      id: 'taxslayer',
      name: 'TaxSlayer',
      badge: 'Fast mobile filing',
      summary: 'Fast mobile filing for sports bettors.',
      highlights: [
        'Mobile-friendly federal and state e-file',
        'W-2G and other gambling income',
        'Itemized deductions on paid plans',
      ],
      ctaLabel: 'File with TaxSlayer',
      href: resolveAffiliateUrl(
        process.env.NEXT_PUBLIC_TAXSLAYER_AFFILIATE_URL,
        'https://www.taxslayer.com/',
      ),
    },
    {
      id: 'taxact',
      name: 'TaxAct',
      badge: 'Itemized losses',
      summary: 'Strong option for itemized gambling loss deductions.',
      highlights: [
        'Schedule A itemizing for gambling losses',
        'W-2G winnings reported as income',
        'Federal plus state filing in one flow',
      ],
      ctaLabel: 'File with TaxAct',
      href: resolveAffiliateUrl(
        process.env.NEXT_PUBLIC_TAXACT_AFFILIATE_URL,
        'https://www.taxact.com/',
      ),
    },
  ];
}

interface TaxAffiliateCtaProps {
  className?: string;
}

export default function TaxAffiliateCta({ className = '' }: TaxAffiliateCtaProps) {
  const partners = getTaxPartners();

  return (
    <aside
      className={`rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 ${className}`}
      aria-labelledby="tax-affiliate-cta-heading"
    >
      <div className="mb-4 sm:mb-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          Q1 tax filing
        </p>
        <h2
          id="tax-affiliate-cta-heading"
          className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl"
        >
          File your gambling taxes with a trusted partner
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          After you review your tax breakdown, choose software that can report
          W-2G winnings and itemized gambling losses.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {partners.map((partner) => (
          <article
            key={partner.id}
            className="flex h-full flex-col rounded-xl border border-gray-200 bg-gray-50 p-4"
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <h3 className="text-base font-semibold text-gray-900">{partner.name}</h3>
              <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                {partner.badge}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-600">{partner.summary}</p>
            <ul className="mt-3 mb-4 space-y-1.5">
              {partner.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-xs text-gray-600">
                  <span className="mt-0.5 text-accent" aria-hidden="true">
                    &#10003;
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <a
              href={partner.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="mt-auto inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              {partner.ctaLabel}
            </a>
          </article>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-gray-500">
        We may earn a commission when you file through our partner links, at no
        extra cost to you.{' '}
        <Link href="/affiliate-disclosure" className="font-medium text-primary hover:underline">
          Affiliate disclosure
        </Link>
        .
      </p>
    </aside>
  );
}
