import type { Metadata } from 'next'
import Link from 'next/link'
import { MarketingFooter, MarketingHeader } from '@/components/landing/marketing-chrome'
import { FLAT_PLANS, PriceSourceNote, TermsTable } from '@/components/landing/price-comparison'
import { PriceSlider } from '@/components/landing/price-slider'
import { MAX_COMPARED_TECHS, housecallProQuote, jobberQuote } from '@/lib/competitor-prices'
import { TIER_PRICES, TRIAL_PERIOD_DAYS } from '@/lib/stripe/plans'

const TITLE = 'HVAC Software Pricing Compared by Team Size | Frostburn'
const DESCRIPTION =
  'What Jobber, Housecall Pro and Frostburn cost each month for HVAC shops with 1 to 15 techs, plus how ServiceTitan and FieldEdge price. Sourced and dated.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/compare' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://frostburn.io/compare' },
  twitter: { title: TITLE, description: DESCRIPTION },
}

const ROWS = Array.from({ length: MAX_COMPARED_TECHS }, (_, i) => {
  const techs = i + 1
  const frostburn = (FLAT_PLANS.find((p) => techs <= p.maxTechs) ?? FLAT_PLANS[0]).price
  const prices = [frostburn, jobberQuote(techs).price, housecallProQuote(techs).price]
  return { techs, prices, lowest: Math.min(...prices) }
})

const PICKS = [
  {
    t: 'Pick Frostburn if you have 2 to 5 techs, or 9 to 15',
    d: 'You only do heating and cooling, you want overdue invoices chased for you, and you don’t want the bill to change every time you hire.',
  },
  {
    t: 'Pick Housecall Pro if you work alone',
    d: 'Its Basic plan is $79 a month for one user. It also has online booking and an app-store app.',
  },
  {
    t: 'Pick Jobber if you run more than one trade',
    d: 'It covers many home services, has a large library of integrations, and costs less than Frostburn at 6 to 8 techs.',
  },
  {
    t: 'Pick ServiceTitan or FieldEdge if you have office staff to run it',
    d: 'Both are broader systems sold through a sales team. Neither publishes prices, so ask for a quote for your team size.',
  },
]

const FAQS = [
  {
    q: 'How much does HVAC software cost for 5 techs?',
    a: `On month-to-month list prices, Frostburn is $${TIER_PRICES.starter}, Housecall Pro Essentials is $${housecallProQuote(5).price} and Jobber Connect is $${jobberQuote(5).price} a month.`,
  },
  {
    q: 'How much does HVAC software cost for 10 techs?',
    a: `On month-to-month list prices, Frostburn is $${TIER_PRICES.growth}, Jobber Connect is $${jobberQuote(10).price} and Housecall Pro Max is $${housecallProQuote(10).price} a month.`,
  },
  {
    q: 'Which HVAC software has flat pricing?',
    a: `Frostburn does. It’s $${TIER_PRICES.starter} a month for 1–5 techs, $${TIER_PRICES.growth} for 6–15 and $${TIER_PRICES.pro} for larger teams, with no per-user charge and no annual contract.`,
  },
  {
    q: 'Can I try Frostburn before I switch?',
    a: `Yes. The free trial is ${TRIAL_PERIOD_DAYS} days and doesn’t need a credit card. Keep your current software running while you try it.`,
  },
]

const h2 = 'text-3xl font-display font-bold text-white'

export default function ComparePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <div className="min-h-screen" style={{ background: '#05070f' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <MarketingHeader />
      <main>
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight">
              HVAC software prices, compared by team size.
            </h1>
            <p className="mt-6 text-lg text-mist">
              HVAC software gets more expensive as you hire. Set your team size to see what Frostburn, Jobber and
              Housecall Pro would cost you each month.
            </p>
            <Link
              href="/signup"
              className="mt-8 inline-block font-semibold bg-ice text-navy px-6 py-3 rounded-lg hover:bg-ice-dim transition-colors"
            >
              Start your {TRIAL_PERIOD_DAYS}-day free trial →
            </Link>
            <p className="mt-4 text-xs text-mist">No credit card required · Month to month</p>
          </div>
          <PriceSlider plans={FLAT_PLANS} />
        </section>

        <section className="border-t border-white/10 py-20">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className={h2}>Monthly price from 1 to {MAX_COMPARED_TECHS} techs</h2>
            <p className="mt-4 text-mist">The lowest price in each row is highlighted, even when it isn’t ours.</p>
            <div className="mt-8 overflow-hidden rounded-xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/[0.04] text-mist">
                  <tr>
                    {['Techs', 'Frostburn', 'Jobber', 'Housecall Pro'].map((h) => (
                      <th key={h} scope="col" className="px-3 sm:px-5 py-3 font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {ROWS.map((r) => (
                    <tr key={r.techs}>
                      <th scope="row" className="px-3 sm:px-5 py-2.5 font-medium text-white">
                        {r.techs}
                      </th>
                      {r.prices.map((price, i) => (
                        <td
                          key={i}
                          className={`px-3 sm:px-5 py-2.5 font-mono ${
                            price === r.lowest ? 'bg-ice/[0.1] font-bold text-ice' : 'text-gray-300'
                          }`}
                        >
                          ${price}
                          {price === r.lowest && <span className="sr-only"> (lowest)</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-5">
              <PriceSourceNote />
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 py-20">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className={h2}>How all five sell their software</h2>
            <div className="mt-8">
              <TermsTable />
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 py-20">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className={h2}>Which one should you pick?</h2>
            <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {PICKS.map((p) => (
                <div key={p.t} className="py-5">
                  <dt className="font-semibold text-white">{p.t}</dt>
                  <dd className="mt-2 text-mist">{p.d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t border-white/10 py-20">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className={h2}>Common questions</h2>
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {FAQS.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="cursor-pointer list-none flex justify-between gap-4 text-white font-medium">
                    {f.q}
                    <span className="text-ice transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-mist leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  )
}
