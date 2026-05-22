import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Pricing' }

const tiers = [
  {
    name: 'Commis',
    price: 'Free',
    period: 'forever',
    description: 'Everything you need to get started.',
    features: [
      'Pantry up to 50 ingredients',
      'Up to 10 recipe suggestions per day',
      'Barcode scanning',
      'Basic cookbook (up to 20 saved recipes)',
      'Shopping list',
    ],
    cta: 'Get started free',
    highlight: false,
  },
  {
    name: 'Sous Chef',
    price: '£4.99',
    period: 'per month',
    description: 'For the cook who wants more.',
    features: [
      'Unlimited pantry',
      'Unlimited recipe suggestions',
      'All 4 input methods (type, scan, photo, voice)',
      'Cook mode with timers & voice guidance',
      'Unlimited cookbook with folders',
      'Recipe from photo, URL, or AI',
      'Dietary filtering & intolerances',
    ],
    cta: 'Start free trial',
    highlight: true,
  },
  {
    name: 'Chef Patron',
    price: '£9.99',
    period: 'per month',
    description: 'The complete kitchen intelligence.',
    features: [
      'Everything in Sous Chef',
      'Grocery integration (Sainsbury\'s, Tesco)',
      'Send shopping list directly to basket',
      'Wine pairing suggestions',
      'Nutritional information',
      'Cook log & recipe ratings',
      'Priority support',
    ],
    cta: 'Start free trial',
    highlight: false,
  },
]

export default function PricingPage() {
  return (
    <>
      <section className="pt-40 pb-20 border-b border-[#2e2d29]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-xs font-medium text-[#f97316] uppercase tracking-[0.3em] mb-6">Pricing</p>
          <h1 className="font-display text-6xl md:text-7xl font-light text-[#f0ebe0] leading-tight mb-6">
            Simple, honest pricing
          </h1>
          <p className="text-[#c8c0ae] text-lg font-light max-w-xl mx-auto">
            Start for free. Upgrade when you&apos;re ready. No hidden fees, no lock-in.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-3xl p-8 flex flex-col ${
                  tier.highlight
                    ? 'bg-[#f97316] text-[#141412]'
                    : 'bg-[#1c1b18] border border-[#2e2d29] text-[#f0ebe0]'
                }`}
              >
                {tier.highlight && (
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#141412]/60 mb-4">Most popular</p>
                )}
                <p className={`font-display text-sm font-medium tracking-widest uppercase mb-2 ${tier.highlight ? 'text-[#141412]/70' : 'text-[#c8c0ae]'}`}>
                  {tier.name}
                </p>
                <div className="mb-2">
                  <span className="font-display text-5xl font-light">{tier.price}</span>
                  <span className={`text-sm ml-2 ${tier.highlight ? 'text-[#141412]/60' : 'text-[#8a8070]'}`}>{tier.period}</span>
                </div>
                <p className={`text-sm mb-8 ${tier.highlight ? 'text-[#141412]/70' : 'text-[#8a8070]'}`}>{tier.description}</p>

                <ul className="space-y-3 mb-10 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className={`mt-0.5 text-xs ${tier.highlight ? 'text-[#141412]' : 'text-[#f97316]'}`}>✓</span>
                      <span className={tier.highlight ? 'text-[#141412]/80' : 'text-[#c8c0ae]'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className={`w-full text-center py-3.5 rounded-full text-sm font-medium transition-all ${
                    tier.highlight
                      ? 'bg-[#141412] text-[#f0ebe0] hover:bg-[#242320]'
                      : 'border border-[#2e2d29] text-[#c8c0ae] hover:border-[#f97316]/40 hover:text-[#f0ebe0]'
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-[#8a8070] mt-12">
            All paid plans include a 14-day free trial. No credit card required to start.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 border-t border-[#2e2d29] bg-[#1c1b18]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display text-4xl font-light text-[#f0ebe0] mb-16 text-center">Common questions</h2>
          <dl className="space-y-10">
            {[
              {
                q: 'Can I switch plans?',
                a: 'Yes — upgrade or downgrade at any time. Changes take effect at the end of your current billing period.',
              },
              {
                q: 'What happens to my data if I downgrade?',
                a: "Your data is always yours. If you downgrade, you'll keep everything you've saved — you just won't be able to add more once you hit the free tier limits.",
              },
              {
                q: 'Is there an annual discount?',
                a: "Annual billing is coming soon with a 20% discount. Sign up now and we'll let you know when it's available.",
              },
              {
                q: 'Do you offer student or educator discounts?',
                a: 'Yes — get in touch and we\'ll sort you out.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="border-b border-[#2e2d29] pb-10">
                <dt className="font-display text-xl font-medium text-[#f0ebe0] mb-3">{q}</dt>
                <dd className="text-sm text-[#8a8070] leading-relaxed">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] mb-6">
            Start with free. Cook better tonight.
          </h2>
          <a href="#" className="inline-flex items-center justify-center bg-[#f97316] text-[#141412] font-medium px-10 py-4 rounded-full hover:bg-[#f97316]/90 transition-all text-sm tracking-wide">
            Get started — it&apos;s free
          </a>
        </div>
      </section>
    </>
  )
}
