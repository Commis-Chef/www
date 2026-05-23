import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Pricing' }

const tiers = [
  {
    name: 'Commis',
    tagline: 'Start here',
    price: 'Free',
    period: 'forever',
    description: 'Not a 14-day trial in disguise. A genuinely useful free tier for the curious or the occasional.',
    features: [
      { text: 'Pantry up to 50 ingredients', note: null },
      { text: 'Up to 10 recipe suggestions per day', note: null },
      { text: 'Barcode scanning', note: null },
      { text: 'Cookbook up to 20 saved recipes', note: null },
      { text: 'Shopping list', note: null },
      { text: 'Two device sessions', note: null },
    ],
    cta: 'Get started',
    highlight: false,
  },
  {
    name: 'Sous Chef',
    tagline: 'For people who actually cook',
    price: '£4.99',
    period: 'per month',
    description: 'The whole app, no asterisks. If you cook three or more times a week, this is the one.',
    features: [
      { text: 'Unlimited pantry', note: null },
      { text: 'Unlimited recipe suggestions', note: null },
      { text: 'All four input methods — type, scan, photo, voice', note: null },
      { text: 'Cook mode with timers and voice guidance', note: null },
      { text: 'Unlimited cookbook with folders, notes, cook photos', note: null },
      { text: 'Recipe import — URL, cookbook photo, AI, or scratch', note: null },
      { text: 'Dietary requirements and intolerance filtering', note: null },
      { text: 'Sync across all your devices', note: null },
    ],
    cta: 'Start 14-day trial',
    highlight: true,
  },
  {
    name: 'Chef Patron',
    tagline: 'The full kitchen',
    price: '£9.99',
    period: 'per month',
    description: 'Everything in Sous Chef, plus grocery integration and a hand in what we build next.',
    features: [
      { text: 'Everything in Sous Chef', note: null },
      { text: 'Grocery integration with Sainsbury\'s and Tesco', note: null },
      { text: 'Send your shopping list straight to your basket', note: null },
      { text: 'Wine pairing suggestions', note: 'soon' },
      { text: 'Nutritional breakdown per recipe', note: 'soon' },
      { text: 'Meal planning calendar', note: 'soon' },
      { text: 'Vote on our roadmap', note: null },
      { text: 'Priority support — replies within a day', note: null },
    ],
    cta: 'Start 14-day trial',
    highlight: false,
  },
]

const comparison = [
  { label: 'Pantry ingredients', commis: '50', sous: 'Unlimited', patron: 'Unlimited' },
  { label: 'Recipe suggestions / day', commis: '10', sous: 'Unlimited', patron: 'Unlimited' },
  { label: 'Saved recipes', commis: '20', sous: 'Unlimited', patron: 'Unlimited' },
  { label: 'Barcode scanning', commis: '✓', sous: '✓', patron: '✓' },
  { label: 'Photo & voice input', commis: '—', sous: '✓', patron: '✓' },
  { label: 'Cook mode with TTS', commis: '—', sous: '✓', patron: '✓' },
  { label: 'Recipe import (URL, photo, AI)', commis: '—', sous: '✓', patron: '✓' },
  { label: 'Folders, notes, cook photos', commis: '—', sous: '✓', patron: '✓' },
  { label: 'Dietary filtering', commis: '—', sous: '✓', patron: '✓' },
  { label: 'Grocery integration', commis: '—', sous: '—', patron: '✓' },
  { label: 'Wine pairing & nutrition', commis: '—', sous: '—', patron: 'Soon' },
  { label: 'Priority support', commis: '—', sous: '—', patron: '✓' },
]

export default function PricingPage() {
  return (
    <>
      {/* ─── Hero ─────────────────────────────────────── */}
      <section className="pt-40 pb-24 border-b border-[#2e2d29] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,#f97316_0%,transparent_60%)] opacity-[0.08] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <p className="masthead-tag text-[#f97316] mb-6">Pricing · Section I</p>
          <h1 className="font-display text-6xl md:text-8xl font-light text-[#f0ebe0] leading-[0.95] mb-8">
            Pay for what<br />
            <span className="italic text-[#f97316]">you actually use.</span>
          </h1>
          <p className="font-display text-xl md:text-2xl text-[#c8c0ae] font-light italic max-w-2xl mx-auto leading-snug">
            Free gets you a real, working app — not a teaser. Paid gets you everything else, for less than a flat white a week.
          </p>
        </div>
      </section>

      {/* ─── Tier cards ───────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-3xl p-8 flex flex-col ${
                  tier.highlight
                    ? 'bg-[#f97316] text-[#141412]'
                    : 'paper border border-[#2e2d29] text-[#f0ebe0]'
                }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-8 right-8 flex justify-center">
                    <span className="bg-[#141412] text-[#f97316] text-[10px] tracking-[0.25em] uppercase px-4 py-1.5 rounded-full font-medium">
                      Recommended
                    </span>
                  </div>
                )}
                <p className={`masthead-tag mb-3 ${tier.highlight ? 'text-[#141412]/70' : 'text-[#f97316]'}`}>
                  {tier.tagline}
                </p>
                <p className={`font-display text-3xl font-medium mb-6 ${tier.highlight ? 'text-[#141412]' : 'text-[#f0ebe0]'}`}>
                  {tier.name}
                </p>
                <div className="mb-3 flex items-baseline gap-2">
                  <span className="font-display text-6xl font-light">{tier.price}</span>
                  <span className={`text-sm ${tier.highlight ? 'text-[#141412]/60' : 'text-[#8a8070]'}`}>{tier.period}</span>
                </div>
                <p className={`text-sm mb-8 leading-relaxed italic font-display text-base ${tier.highlight ? 'text-[#141412]/80' : 'text-[#c8c0ae]'}`}>
                  {tier.description}
                </p>

                <ul className="space-y-3.5 mb-10 flex-1">
                  {tier.features.map((f) => (
                    <li key={f.text} className="flex items-start gap-3 text-sm leading-snug">
                      <span className={`mt-1 text-[10px] flex-shrink-0 ${tier.highlight ? 'text-[#141412]' : 'text-[#f97316]'}`}>●</span>
                      <span className={tier.highlight ? 'text-[#141412]/85' : 'text-[#c8c0ae]'}>
                        {f.text}
                        {f.note && (
                          <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded-full font-medium tracking-wider uppercase ${
                            tier.highlight ? 'bg-[#141412]/10 text-[#141412]/60' : 'bg-[#f97316]/10 text-[#f97316]/80'
                          }`}>
                            {f.note}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className={`w-full text-center py-4 rounded-full text-sm font-medium transition-all ${
                    tier.highlight
                      ? 'bg-[#141412] text-[#f0ebe0] hover:bg-[#242320]'
                      : 'border border-[#2e2d29] text-[#c8c0ae] hover:border-[#f97316]/40 hover:text-[#f0ebe0] hover:bg-[#1c1b18]'
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-[#8a8070] mt-12 italic max-w-xl mx-auto">
            Paid plans include a 14-day free trial — no card required, no &ldquo;remind me in 13 days&rdquo;. Cancel any time from your settings.
          </p>
        </div>
      </section>

      {/* ─── Value framing ───────────────────────────── */}
      <section className="py-32 border-t border-[#2e2d29] bg-[#1c1b18]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="rule-ornament mb-16">
            <span className="ornament">❡</span>
          </div>
          <p className="masthead-tag text-[#f97316] mb-6 text-center">A note on the price</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] mb-10 text-center leading-tight italic">
            What &pound;4.99 is and isn&apos;t
          </h2>

          <div className="font-display text-lg text-[#c8c0ae] leading-relaxed space-y-5">
            <p>
              <span className="italic text-[#f0ebe0]">&pound;4.99/month is, roughly:</span> one flat white. Half a pint of decent beer. A quarter of one Deliveroo. The difference between cooking three nights a week and four.
            </p>
            <p>
              <span className="italic text-[#f0ebe0]">It isn&apos;t:</span> an ad-funded engagement engine. We don&apos;t sell your data. We don&apos;t take a cut from Spoonacular or Sainsbury&apos;s. There&apos;s no Series A pressure to grow at the expense of the product. The subscription is the business.
            </p>
            <p>
              We&apos;d rather charge five pounds and build something we&apos;d use ourselves than ten thousand cooks pay nothing and we&apos;re forced to put a banner ad at the top of every recipe. So that&apos;s what we&apos;re doing.
            </p>
          </div>

          <div className="rule-ornament mt-16">
            <span className="ornament">※</span>
          </div>
        </div>
      </section>

      {/* ─── Comparison table ───────────────────────── */}
      <section className="py-32 border-t border-[#2e2d29]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="masthead-tag text-[#f97316] mb-4">Section III</p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] leading-tight">
              Everything, side by side
            </h2>
          </div>

          <div className="paper border border-[#2e2d29] rounded-2xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#2e2d29]">
                  <th className="text-left px-4 sm:px-6 py-5 text-[#8a8070] font-medium text-xs tracking-wider uppercase"></th>
                  <th className="text-center px-3 sm:px-6 py-5">
                    <p className="masthead-tag text-[#8a8070]">Commis</p>
                    <p className="text-xs text-[#8a8070] mt-1 italic">Free</p>
                  </th>
                  <th className="text-center px-3 sm:px-6 py-5 bg-[#f97316]/5 border-x border-[#f97316]/20">
                    <p className="masthead-tag text-[#f97316]">Sous Chef</p>
                    <p className="text-xs text-[#f97316] mt-1 italic">£4.99</p>
                  </th>
                  <th className="text-center px-3 sm:px-6 py-5">
                    <p className="masthead-tag text-[#8a8070]">Chef Patron</p>
                    <p className="text-xs text-[#8a8070] mt-1 italic">£9.99</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={row.label} className={i < comparison.length - 1 ? 'border-b border-[#2e2d29]' : ''}>
                    <td className="px-4 sm:px-6 py-4 text-[#c8c0ae]">{row.label}</td>
                    <td className="px-3 sm:px-6 py-4 text-center text-[#8a8070] text-xs tabular-nums">{row.commis}</td>
                    <td className="px-3 sm:px-6 py-4 text-center text-[#f0ebe0] text-xs tabular-nums bg-[#f97316]/5 border-x border-[#f97316]/20 font-medium">{row.sous}</td>
                    <td className="px-3 sm:px-6 py-4 text-center text-[#c8c0ae] text-xs tabular-nums">{row.patron}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── FAQ ─────────────────────────────────────── */}
      <section className="py-32 border-t border-[#2e2d29] bg-[#1c1b18]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="masthead-tag text-[#f97316] mb-4">Section IV</p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] leading-tight">
              Common questions
            </h2>
          </div>

          <dl className="space-y-10">
            {[
              {
                q: 'Is the free tier really free?',
                a: "Yes. No card required, no trial period, no nagging. The limits (50 ingredients, 10 suggestions a day, 20 saved recipes) are sustainable for us to run and enough for someone cooking once or twice a week to find it useful. If you cook more, you'll feel them — that's by design.",
              },
              {
                q: 'Can I change plans?',
                a: 'Any time. Upgrades take effect immediately and we prorate the difference. Downgrades take effect at the end of your billing period. Your data stays intact either way — nothing gets deleted because you switched tiers.',
              },
              {
                q: 'What happens if I downgrade?',
                a: "Everything you've saved stays saved. You just won't be able to add new things past the free tier limits until you upgrade again. We don't trim your data or hide it. It's yours.",
              },
              {
                q: 'Is there an annual option?',
                a: "Annual billing with a 20% discount is coming in the next few weeks. If you'd like the discount applied retrospectively when it launches, sign up now and we'll sort you out.",
              },
              {
                q: 'Why no lifetime deal or AppSumo discount?',
                a: "Because the maths doesn't work for a tool that incurs ongoing API costs (Spoonacular, OpenAI, hosting). A lifetime deal would mean either us going under in two years or quietly degrading the experience for the people who took it. Neither's a way to run a thing.",
              },
              {
                q: 'Student, NHS, or hospitality discount?',
                a: 'Yes to all three. Email hello@commisschef.com with anything that vaguely demonstrates the role and we\'ll set you up at 50% off.',
              },
              {
                q: 'Can my partner use my account?',
                a: 'Yes — Sous Chef and Chef Patron both sync across multiple devices on the same account. If you want separate pantries and cookbooks per person, you\'ll want separate accounts.',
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

      {/* ─── CTA ─────────────────────────────────────── */}
      <section className="py-32 text-center relative overflow-hidden border-t border-[#2e2d29]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,#f97316_0%,transparent_70%)] opacity-[0.06] pointer-events-none" />
        <div className="max-w-2xl mx-auto px-6 relative">
          <div className="rule-ornament mb-12">
            <span className="ornament">◦</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-light text-[#f0ebe0] mb-6 leading-tight">
            Start with free.
          </h2>
          <p className="font-display text-lg text-[#c8c0ae] italic mb-12 leading-snug">
            You can always upgrade later. Or not.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#" className="inline-flex items-center justify-center bg-[#f97316] text-[#141412] font-medium px-10 py-4 rounded-full hover:bg-[#f97316]/90 transition-all text-sm tracking-wide">
              Get started free
            </a>
            <Link href="/" className="inline-flex items-center justify-center border border-[#2e2d29] text-[#c8c0ae] px-10 py-4 rounded-full hover:border-[#f97316]/40 hover:text-[#f0ebe0] transition-all text-sm tracking-wide">
              Read the case for it
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
