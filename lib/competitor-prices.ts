// Competitor list prices for month-to-month billing, one source for every
// comparison on the site. Each figure was read from the competitor's own
// pricing page on PRICES_CHECKED. Re-check them all before changing that date.
export const PRICES_CHECKED = 'December 31, 2026'

export const MAX_COMPARED_TECHS = 15

export type Quote = { price: number; plan: string }

// getjobber.com/pricing, "Monthly, no commitment" list price of Connect, the
// lowest plan with automated invoice follow-ups. Extra users are $29 each,
// which sometimes beats moving up to the next bundle.
const JOBBER_BUNDLES = [
  { users: 1, price: 139 },
  { users: 5, price: 199 },
  { users: 10, price: 299 },
  { users: 15, price: 399 },
]

export function jobberQuote(techs: number): Quote {
  const prices = JOBBER_BUNDLES.map((b) => b.price + 29 * Math.max(0, techs - b.users))
  return { price: Math.min(...prices), plan: 'Connect plan' }
}

// housecallpro.com/pricing, monthly billing. Extra-user prices are only
// published for Max ($35 each), so 2-5 techs are priced on Essentials.
export function housecallProQuote(techs: number): Quote {
  if (techs <= 1) return { price: 79, plan: 'Basic plan' }
  if (techs <= 5) return { price: 189, plan: 'Essentials plan' }
  return { price: 329 + 35 * Math.max(0, techs - 8), plan: 'Max plan' }
}
