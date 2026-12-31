import Link from 'next/link'
import { PriceSlider } from '@/components/landing/price-slider'
import { PRICES_CHECKED } from '@/lib/competitor-prices'
import { TIER_LABELS, TIER_PRICES, TIER_TECH_LIMITS, TRIAL_PERIOD_DAYS, type Tier } from '@/lib/stripe/plans'

export const FLAT_PLANS = (Object.keys(TIER_PRICES) as Tier[]).map((t) => ({
  name: TIER_LABELS[t],
  price: TIER_PRICES[t],
  maxTechs: TIER_TECH_LIMITS[t],
}))

// How each company sells, from its own pricing page as of PRICES_CHECKED.
export const TERMS = [
  {
    name: 'Frostburn',
    href: '/pricing',
    builtFor: 'HVAC only',
    pricing: 'Flat by team size',
    trial: `${TRIAL_PERIOD_DAYS} days free`,
  },
  {
    name: 'Jobber',
    href: '/jobber-alternative',
    builtFor: 'Many home services',
    pricing: 'By plan and users',
    trial: '14 days free',
  },
  {
    name: 'Housecall Pro',
    href: '/housecall-pro-alternative',
    builtFor: 'Many home services',
    pricing: 'By plan and users',
    trial: '14 days free',
  },
  {
    name: 'ServiceTitan',
    href: '/servicetitan-alternative',
    builtFor: 'Trades, from four trucks',
    pricing: 'Ask for a quote',
    trial: 'Sales demo',
  },
  {
    name: 'FieldEdge',
    href: '/fieldedge-alternative',
    builtFor: 'HVAC and other trades',
    pricing: 'Ask for a quote',
    trial: 'No free trial',
  },
]

export function PriceSourceNote() {
  return (
    <p className="text-xs text-mist leading-relaxed">
      Month-to-month list prices in USD from getjobber.com/pricing and housecallpro.com/pricing as of {PRICES_CHECKED},
      before tax. Jobber is its Connect plan, the lowest with automated invoice follow-ups. Housecall Pro is the
      cheapest plan with published prices for that team size. Features differ between plans, and both offer lower
      prices with annual billing or new-customer promotions. Names are trademarks of their owners; Frostburn is not
      affiliated with them.
    </p>
  )
}

export function TermsTable() {
  const cell = 'px-4 py-3.5'
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 text-left text-sm">
      <table className="w-full">
        <thead className="hidden bg-white/[0.04] text-mist sm:table-header-group">
          <tr>
            {['Software', 'Built for', 'Pricing', 'Try it'].map((h) => (
              <th key={h} scope="col" className={`${cell} font-medium`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {TERMS.map((t, i) => (
            <tr key={t.name} className={`block px-1 py-2 sm:table-row ${i === 0 ? 'bg-ice/[0.08] text-white' : 'text-gray-300'}`}>
              <th scope="row" className="block px-4 py-1 text-base font-semibold text-white sm:table-cell sm:py-3.5 sm:text-sm">
                <Link href={t.href} className="underline decoration-white/25 underline-offset-4 hover:decoration-ice">
                  {t.name}
                </Link>
              </th>
              {[
                ['Built for', t.builtFor],
                ['Pricing', t.pricing],
                ['Try it', t.trial],
              ].map(([label, value]) => (
                <td key={label} className="flex justify-between gap-4 px-4 py-1 sm:table-cell sm:py-3.5">
                  <span className="text-mist sm:hidden">{label}</span>
                  <span className="text-right sm:text-left">{value}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Homepage section.
export function PriceComparison() {
  return (
    <section id="compare" className="max-w-6xl mx-auto px-6 py-24">
      <div className="max-w-2xl mb-12">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
          Five techs. ${TIER_PRICES.starter} a month. See what the others charge.
        </h2>
        <p className="mt-4 text-mist">
          One flat price covers up to 5 techs, and ${TIER_PRICES.growth} covers up to 15. Move the slider to your team
          size and compare.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <PriceSlider plans={FLAT_PLANS} />
        <div>
          <TermsTable />
          <Link href="/compare" className="mt-5 inline-block font-semibold text-ice hover:underline">
            See prices for every team size →
          </Link>
        </div>
      </div>
      <div className="mt-6 max-w-4xl">
        <PriceSourceNote />
      </div>
    </section>
  )
}
