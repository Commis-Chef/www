import Link from 'next/link'

const features = [
  {
    number: '01',
    title: 'Your pantry, always ready',
    body: 'Add ingredients by typing, scanning a barcode, photographing your fridge, or just saying it aloud. Commis Chef keeps up with however you think.',
  },
  {
    number: '02',
    title: 'Recipes ranked by what you have',
    body: "No more opening a recipe and realising you're missing half the ingredients. Every suggestion shows exactly what you have and what you'd need.",
  },
  {
    number: '03',
    title: 'Cook with confidence',
    body: 'Step-by-step instructions with built-in timers and optional voice guidance. Your phone stays clean while your hands stay busy.',
  },
  {
    number: '04',
    title: 'Your cookbook, built over time',
    body: 'Save recipes from anywhere — Spoonacular, any website URL, a photo of a cookbook, or create your own from scratch.',
  },
]

const steps = [
  { n: '1', title: 'Tell us what you have', body: 'Scan, photograph, speak, or type your ingredients. We handle the rest.' },
  { n: '2', title: 'See what you can make', body: 'Recipes ranked by your pantry coverage. The best match is always first.' },
  { n: '3', title: 'Cook and enjoy', body: 'Follow the steps, set the timers, listen to the guidance. Dinner is served.' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,#f97316_0%,transparent_60%)] opacity-10 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_80%,#c8922a_0%,transparent_50%)] opacity-5 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-4xl">
            <p className="text-xs font-medium text-[#f97316] uppercase tracking-[0.3em] mb-8">Now available on web</p>
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-light text-[#f0ebe0] leading-[0.95] mb-8">
              Your kitchen<br />
              <span className="italic text-[#f97316]">knows more</span><br />
              than you think.
            </h1>
            <p className="text-lg md:text-xl text-[#c8c0ae] max-w-xl leading-relaxed mb-12 font-light">
              Commis Chef turns your pantry into tonight&apos;s dinner. Smart recipe suggestions based on what you already have — no inspiration required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#" className="inline-flex items-center justify-center gap-2 bg-[#f97316] text-[#141412] font-medium px-8 py-4 rounded-full hover:bg-[#f97316]/90 transition-all text-sm tracking-wide">
                Start cooking free
              </a>
              <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 border border-[#2e2d29] text-[#c8c0ae] px-8 py-4 rounded-full hover:border-[#f97316]/40 hover:text-[#f0ebe0] transition-all text-sm tracking-wide">
                See how it works
              </a>
            </div>
          </div>

          <div className="mt-20 flex flex-wrap gap-6">
            {[
              { value: '519', label: 'ingredient database' },
              { value: '1M+', label: 'recipes available' },
              { value: '4', label: 'ways to add ingredients' },
            ].map(({ value, label }) => (
              <div key={label} className="bg-[#1c1b18] border border-[#2e2d29] rounded-2xl px-6 py-4">
                <p className="font-display text-3xl font-semibold text-[#f0ebe0]">{value}</p>
                <p className="text-xs text-[#8a8070] mt-1 tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 border-t border-[#2e2d29]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-20">
            <p className="text-xs font-medium text-[#f97316] uppercase tracking-[0.3em] mb-4">Features</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-[#f0ebe0] leading-tight max-w-2xl">
              Everything you need to cook with confidence
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-[#2e2d29]">
            {features.map((f) => (
              <div key={f.number} className="bg-[#141412] p-10 group hover:bg-[#1c1b18] transition-colors">
                <p className="font-display text-5xl font-light text-[#2e2d29] group-hover:text-[#f97316]/30 transition-colors mb-6">{f.number}</p>
                <h3 className="font-display text-2xl font-medium text-[#f0ebe0] mb-4">{f.title}</h3>
                <p className="text-[#8a8070] leading-relaxed text-sm">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-32 bg-[#1c1b18] border-y border-[#2e2d29]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-20">
            <p className="text-xs font-medium text-[#f97316] uppercase tracking-[0.3em] mb-4">How it works</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-[#f0ebe0] leading-tight">
              Three steps to dinner
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((s) => (
              <div key={s.n}>
                <div className="w-12 h-12 rounded-full border border-[#f97316]/40 flex items-center justify-center mb-8">
                  <span className="font-display text-xl font-light text-[#f97316]">{s.n}</span>
                </div>
                <h3 className="font-display text-2xl font-medium text-[#f0ebe0] mb-4">{s.title}</h3>
                <p className="text-[#8a8070] leading-relaxed text-sm">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-32 border-b border-[#2e2d29]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[#f97316] text-4xl mb-6">&ldquo;</p>
            <blockquote className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-[#f0ebe0] leading-tight italic mb-10">
              The best recipe is the one you can actually make tonight, with what&apos;s already in your kitchen.
            </blockquote>
            <p className="text-xs text-[#8a8070] uppercase tracking-[0.3em]">The philosophy behind Commis Chef</p>
          </div>
        </div>
      </section>

      {/* Pantry ways */}
      <section className="py-32 bg-[#1c1b18] border-b border-[#2e2d29]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-medium text-[#f97316] uppercase tracking-[0.3em] mb-4">Pantry management</p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] leading-tight mb-6">
                Add ingredients<br />
                <span className="italic">your way</span>
              </h2>
              <p className="text-[#8a8070] leading-relaxed mb-10 text-sm">
                However you think about your kitchen, Commis Chef keeps up. Four ways to build your pantry — and they all take seconds.
              </p>
              <ul className="space-y-5">
                {[
                  { icon: '⌨', method: 'Type it', detail: 'Smart autocomplete from our ingredient dataset' },
                  { icon: '📷', method: 'Photograph it', detail: 'Point at your fridge or a receipt — we do the reading' },
                  { icon: '📦', method: 'Scan the barcode', detail: 'Open Food Facts database, millions of products' },
                  { icon: '🎤', method: 'Say it aloud', detail: 'Voice input — hands free when you need it most' },
                ].map(({ icon, method, detail }) => (
                  <li key={method} className="flex items-start gap-4">
                    <span className="text-xl mt-0.5">{icon}</span>
                    <div>
                      <p className="text-sm font-medium text-[#f0ebe0]">{method}</p>
                      <p className="text-xs text-[#8a8070] mt-0.5">{detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative aspect-square max-w-sm ml-auto">
              <div className="absolute inset-0 rounded-3xl bg-[#242320] border border-[#2e2d29]" />
              <div className="absolute top-8 left-8 right-8 bottom-8 rounded-2xl border border-[#f97316]/20 flex items-center justify-center">
                <div className="text-center space-y-2 px-4">
                  {['Eggs', 'Pasta', 'Olive Oil', 'Garlic', 'Parmesan', 'Lemon'].map((ing, i) => (
                    <div key={ing} className="inline-flex items-center gap-2 bg-[#1c1b18] border border-[#2e2d29] rounded-full px-3 py-1.5 mx-1 text-xs text-[#c8c0ae]"
                      style={{ opacity: 1 - i * 0.08 }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
                      {ing}
                    </div>
                  ))}
                  <div className="pt-4 border-t border-[#2e2d29] mx-4 mt-4">
                    <p className="text-xs text-[#8a8070]">6 ingredients → 24 recipes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,#f97316_0%,transparent_70%)] opacity-5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-5xl md:text-7xl font-light text-[#f0ebe0] leading-tight mb-8">
            Tonight&apos;s dinner<br />
            <span className="italic text-[#f97316]">is already in your kitchen.</span>
          </h2>
          <p className="text-[#c8c0ae] text-lg mb-12 font-light">
            Join the cooks who never stare blankly at their fridge again.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#" className="inline-flex items-center justify-center bg-[#f97316] text-[#141412] font-medium px-10 py-4 rounded-full hover:bg-[#f97316]/90 transition-all text-sm tracking-wide">
              Start cooking free
            </a>
            <Link href="/pricing" className="inline-flex items-center justify-center border border-[#2e2d29] text-[#c8c0ae] px-10 py-4 rounded-full hover:border-[#f97316]/40 hover:text-[#f0ebe0] transition-all text-sm tracking-wide">
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
