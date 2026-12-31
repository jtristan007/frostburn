'use client'

import { useState } from 'react'
import { MAX_COMPARED_TECHS, housecallProQuote, jobberQuote } from '@/lib/competitor-prices'

// Frostburn's own plans come in as props: lib/stripe/plans reads server-only
// settings, so it can't be imported here.
export type FlatPlan = { name: string; price: number; maxTechs: number }

const usd = (n: number) => `$${n.toLocaleString('en-US')}`

export function PriceSlider({ plans }: { plans: FlatPlan[] }) {
  const [techs, setTechs] = useState(5)

  const plan = plans.find((p) => techs <= p.maxTechs) ?? plans[plans.length - 1]
  const rivals = [
    { name: 'Jobber', ...jobberQuote(techs) },
    { name: 'Housecall Pro', ...housecallProQuote(techs) },
  ]
  const scale = Math.max(
    plan.price,
    jobberQuote(MAX_COMPARED_TECHS).price,
    housecallProQuote(MAX_COMPARED_TECHS).price
  )
  const techLabel = `${techs} ${techs === 1 ? 'tech' : 'techs'}`

  const verdict = rivals
    .map((r) => {
      const yearly = (r.price - plan.price) * 12
      if (yearly > 0) return `${usd(yearly)} a year less than ${r.name}`
      if (yearly < 0) return `${usd(-yearly)} a year more than ${r.name}`
      return `the same as ${r.name}`
    })
    .join(' and ')

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0a101d] p-5 sm:p-8 text-left">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor="team-size" className="font-semibold text-white">
          How many techs do you have?
        </label>
        <output htmlFor="team-size" className="font-mono text-2xl font-bold text-ice whitespace-nowrap">
          {techLabel}
        </output>
      </div>
      <input
        id="team-size"
        type="range"
        min={1}
        max={MAX_COMPARED_TECHS}
        value={techs}
        onChange={(e) => setTechs(Number(e.target.value))}
        aria-valuetext={techLabel}
        className="mt-2 h-11 w-full cursor-pointer accent-ice"
      />
      <div className="flex justify-between text-xs text-mist" aria-hidden="true">
        <span>1</span>
        <span>{MAX_COMPARED_TECHS}</span>
      </div>

      <ul className="mt-6 space-y-5">
        {[{ name: 'Frostburn', price: plan.price, plan: `${plan.name} plan` }, ...rivals].map((r, i) => (
          <li key={r.name}>
            <div className="flex items-baseline justify-between gap-3">
              <span className={i === 0 ? 'font-semibold text-white' : 'text-gray-200'}>
                {r.name} <span className="ml-1 text-xs font-normal text-mist">{r.plan}</span>
              </span>
              <span className={`font-mono text-lg font-bold ${i === 0 ? 'text-ice' : 'text-white'}`}>
                {usd(r.price)}
                <span className="text-xs font-normal text-mist">/mo</span>
              </span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/[0.06]" aria-hidden="true">
              <div
                className={`h-full w-full origin-left rounded-full transition-transform duration-300 ease-out motion-reduce:transition-none ${
                  i === 0 ? 'bg-ice' : 'bg-[#F59E0B]'
                }`}
                style={{ transform: `scaleX(${r.price / scale})` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-7 min-h-[4.5rem] border-t border-white/10 pt-5 text-white sm:min-h-0" aria-live="polite">
        With {techLabel}, Frostburn costs <strong className="text-ice">{verdict}</strong>.
      </p>
    </div>
  )
}
