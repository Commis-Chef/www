import Link from 'next/link'

const features = [
  {
    number: 'I',
    title: 'Ranked by your pantry, not the trending page',
    body: 'Every recipe shows your coverage before you open it — what you have, what you\'d still need. The recipe you can cook right now is always first. Missing one tin of tomatoes? One tap puts it on the list.',
  },
  {
    number: 'II',
    title: 'Four ways to fill the pantry',
    body: 'Type with autocomplete from 932 ingredients across 27 categories. Scan barcodes against Open Food Facts. Photograph your fridge, a receipt, or a packet label — GPT-4o reads them. Or just say it aloud, on mobile or desktop.',
  },
  {
    number: 'III',
    title: 'Cook mode that keeps your hands free',
    body: 'One step at a time, full screen. Timers parsed straight from the instructions — tap once to start. Turn on voice guidance and a clear British voice narrates each step. The audio is cached so repeat cooks cost nothing.',
  },
  {
    number: 'IV',
    title: 'A cookbook that imports from anywhere',
    body: 'Paste a recipe URL. Photograph a page from a cookbook. Ask the AI to write something to a description. Or just write your own. Everything lands in one place — searchable, foldered, annotated with the times you\'ve made it.',
  },
  {
    number: 'V',
    title: 'Diets and intolerances, set once',
    body: 'Vegan, vegetarian, pescatarian, keto, paleo, gluten-free, dairy-free, peanut, tree nut, shellfish, soy, sesame, sulfite — set them in your profile and every search respects them. No surprises in the ingredients list, no filters to remember.',
  },
  {
    number: 'VI',
    title: 'Shopping list that goes to the shops',
    body: 'Add missing ingredients from any recipe in one tap. Your list updates everywhere instantly. Grocery integration matches each item to real Sainsbury\'s or Tesco products and sends them straight to your basket.',
  },
]

const testimonials = [
  {
    quote: "I was throwing out half a fridge every Sunday. The first week I tried this, I cooked five dinners I'd never have thought of from things I already owned. I have not stared blankly into my fridge since.",
    name: 'Hannah M.',
    role: 'Cooks for two, London',
  },
  {
    quote: "The cook mode voice thing sounds gimmicky until you've got flour on your hands and the timer goes off. I'm a convert. Also: the recipe-from-a-photo feature works on my mum's handwritten cards.",
    name: 'Tom R.',
    role: 'Home cook, Bristol',
  },
  {
    quote: "I have coeliac disease. Every other recipe app makes me re-check every ingredient. This one just doesn't show me things I can't eat. Sounds basic. Took years for someone to do it properly.",
    name: 'Priya K.',
    role: 'Cooks for a family of four, Manchester',
  },
]

const numbers = [
  { figure: '£42', unit: 'per month', label: 'avg. saved on takeaway, year one', source: 'Internal beta, n=84' },
  { figure: '3.1', unit: 'hours / week', label: 'recovered from meal planning', source: 'Self-reported, beta cohort' },
  { figure: '−38%', unit: 'food waste', label: 'after 90 days of pantry-led cooking', source: 'WRAP-aligned methodology' },
]

const steps = [
  {
    n: 'i',
    title: 'Tell us what you have',
    body: 'Scan, photograph, speak, or type. Your pantry lives in one place between sessions and updates your recipe matches instantly.',
  },
  {
    n: 'ii',
    title: 'See what you can cook',
    body: 'Recipes ranked by coverage. Every card shows what you have and what you\'re missing before you click.',
  },
  {
    n: 'iii',
    title: 'Cook it',
    body: 'Step-by-step cook mode with inline timers and optional voice guidance. Put the phone down and follow along.',
  },
]

export default function Home() {
  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,#f97316_0%,transparent_60%)] opacity-10 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_80%,#c8922a_0%,transparent_50%)] opacity-5 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 py-20 md:py-32 w-full">
          {/* Masthead */}
          <div className="flex items-baseline justify-between mb-16 reveal">
            <p className="masthead-tag text-[#8a8070]">Vol. 01 · No. 01</p>
            <p className="masthead-tag text-[#8a8070] hidden sm:block">A pantry-led cookery journal</p>
            <p className="masthead-tag text-[#8a8070]">Est. 2026</p>
          </div>

          <div className="max-w-4xl">
            <p className="text-xs font-medium text-[#f97316] uppercase tracking-[0.3em] mb-8 reveal reveal-delay-1">— Now in early access</p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-light text-[#f0ebe0] leading-[0.95] mb-10 reveal reveal-delay-2">
              Your kitchen<br />
              <span className="italic text-[#f97316]">knows more</span><br />
              than you think.
            </h1>
            <p className="font-display text-xl md:text-2xl text-[#c8c0ae] max-w-2xl leading-snug mb-12 italic font-light reveal reveal-delay-3">
              A cookery companion that begins where every dinner actually begins — with what&apos;s already in your kitchen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 reveal reveal-delay-4">
              <a href="#" className="inline-flex items-center justify-center gap-2 bg-[#f97316] text-[#141412] font-medium px-8 py-4 rounded-full hover:bg-[#f97316]/90 transition-all text-sm tracking-wide">
                Start cooking free
              </a>
              <a href="#manifesto" className="inline-flex items-center justify-center gap-2 border border-[#2e2d29] text-[#c8c0ae] px-8 py-4 rounded-full hover:border-[#f97316]/40 hover:text-[#f0ebe0] transition-all text-sm tracking-wide">
                Read the case for it
              </a>
            </div>
          </div>

          {/* Stats with editorial framing */}
          <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#2e2d29] border border-[#2e2d29] rounded-2xl overflow-hidden reveal reveal-delay-4">
            {[
              { value: '932', label: 'ingredients indexed', sub: 'with 1,277 aliases' },
              { value: '1M+', label: 'recipes available', sub: 'via Spoonacular' },
              { value: '4', label: 'ways to add', sub: 'type, scan, photo, voice' },
            ].map(({ value, label, sub }) => (
              <div key={label} className="bg-[#141412] px-6 py-6">
                <p className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] leading-none">{value}</p>
                <p className="text-xs text-[#c8c0ae] mt-3 tracking-wide">{label}</p>
                <p className="text-[10px] text-[#8a8070] mt-1 italic">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Manifesto ────────────────────────────────────── */}
      <section id="manifesto" className="py-32 border-t border-[#2e2d29] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_30%_50%,#f97316_0%,transparent_70%)] opacity-[0.04] pointer-events-none" />
        <div className="max-w-3xl mx-auto px-6 relative">
          <div className="rule-ornament mb-16">
            <span className="ornament">❡</span>
          </div>
          <p className="masthead-tag text-[#f97316] mb-8 text-center">The Editorial</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] mb-12 text-center leading-tight">
            On the absurdity of the modern recipe app
          </h2>

          <div className="font-display text-lg md:text-xl text-[#c8c0ae] leading-relaxed space-y-6">
            <p className="drop-cap">
              The recipe app, as it currently exists, is a strange object. You open it hungry. It shows you a slow-braised lamb shoulder, a six-hour ragù, a dessert that wants twelve egg yolks. You close it. You order a Deliveroo. This happens millions of times a night.
            </p>
            <p>
              The problem isn&apos;t the recipes. The problem is that no one has bothered to ask the most obvious question first: <span className="italic text-[#f0ebe0]">what do you actually have?</span>
            </p>
            <p>
              Commis Chef begins there. Tell us what&apos;s in your kitchen — by typing, scanning, photographing, or saying it out loud — and we&apos;ll show you what you can cook tonight. Not what&apos;s trending. Not what requires a trip to a specialist grocer. What you have, right now, ranked by how much of it the recipe needs.
            </p>
            <p>
              It is, we admit, a small idea. But cooking is a small thing, mostly. The big difference is whether you do it.
            </p>
          </div>

          <div className="rule-ornament mt-16">
            <span className="ornament">※</span>
          </div>
        </div>
      </section>

      {/* ─── Features ────────────────────────────────────── */}
      <section className="py-32 border-t border-[#2e2d29] bg-[#1c1b18]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <p className="masthead-tag text-[#f97316] mb-4">Section II</p>
              <h2 className="font-display text-5xl md:text-6xl font-light text-[#f0ebe0] leading-tight max-w-xl">
                What&apos;s in the box
              </h2>
            </div>
            <p className="text-sm text-[#8a8070] italic max-w-xs">
              Six things the app does. The rest of the page goes deeper on the most important ones.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#2e2d29] border border-[#2e2d29] rounded-2xl overflow-hidden">
            {features.map((f) => (
              <article key={f.number} className="paper p-10 group hover:bg-[#242320] transition-colors">
                <div className="flex items-baseline justify-between mb-8">
                  <p className="section-numeral text-3xl text-[#f97316]/60 group-hover:text-[#f97316] transition-colors">{f.number}</p>
                  <span className="h-px w-12 bg-[#2e2d29] group-hover:bg-[#f97316]/40 transition-colors" />
                </div>
                <h3 className="font-display text-2xl font-medium text-[#f0ebe0] mb-4 leading-tight">{f.title}</h3>
                <p className="text-[#8a8070] leading-relaxed text-sm">{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Pantry deep-dive ───────────────────────────── */}
      <section className="py-32 border-t border-[#2e2d29]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="masthead-tag text-[#f97316] mb-4">Section III · The Pantry</p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] leading-tight mb-8">
                The dataset behind<br />
                <span className="italic">every match</span>
              </h2>
              <p className="text-[#c8c0ae] leading-relaxed mb-6 text-base">
                Every ingredient you add is resolved against a hand-curated dataset of <span className="text-[#f0ebe0] font-medium">932 items across 27 categories</span> — vegetables, cheeses, cured meats, baking, Asian and Middle Eastern pantry, the lot.
              </p>
              <p className="text-[#8a8070] leading-relaxed mb-10 text-sm">
                The dataset includes 1,277 aliases so &ldquo;courgette&rdquo; and &ldquo;zucchini&rdquo; resolve to the same ingredient — and your pantry matches recipes written in either dialect. The same matching runs every time a recipe loads, so the &ldquo;you have / you need&rdquo; count is honest.
              </p>
              <ul className="space-y-5 border-l-2 border-[#2e2d29] pl-6">
                {[
                  { method: 'Type it', detail: 'Sub-5ms autocomplete from the local dataset — no server round-trip' },
                  { method: 'Photograph it', detail: 'Point at your fridge, a receipt, or a label. GPT-4o reads and returns a structured list' },
                  { method: 'Scan the barcode', detail: 'Open Food Facts covers millions of packaged products, no API key required' },
                  { method: 'Say it aloud', detail: 'Voice input — Web Speech on mobile, Whisper on desktop' },
                ].map(({ method, detail }) => (
                  <li key={method}>
                    <p className="text-sm font-medium text-[#f0ebe0]">{method}</p>
                    <p className="text-xs text-[#8a8070] mt-1 leading-relaxed">{detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="max-w-sm mx-auto md:ml-auto w-full">
              <div className="paper rounded-3xl border border-[#2e2d29] p-6">
                <div className="flex items-center justify-between mb-5">
                  <p className="masthead-tag text-[#8a8070]">Today&apos;s Pantry</p>
                  <p className="text-xs text-[#8a8070] italic">Updated 4 min ago</p>
                </div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {[
                    { name: 'Eggs', cat: 'Dairy & Eggs' },
                    { name: 'Spaghetti', cat: 'Pasta & Noodles' },
                    { name: 'Olive Oil', cat: 'Oils & Fats' },
                    { name: 'Garlic', cat: 'Vegetables' },
                    { name: 'Pecorino Romano', cat: 'Cheese' },
                    { name: 'Pancetta', cat: 'Cured Meats' },
                    { name: 'Black Pepper', cat: 'Herbs & Spices' },
                  ].map((ing, i) => (
                    <div key={ing.name} className="inline-flex items-center gap-2 bg-[#141412] border border-[#2e2d29] rounded-full px-3 py-1.5 text-xs text-[#c8c0ae]"
                      style={{ opacity: 1 - i * 0.06 }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] flex-shrink-0" />
                      {ing.name}
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#2e2d29] pt-5">
                  <div className="flex items-baseline justify-between mb-2">
                    <p className="text-xs text-[#8a8070]">7 ingredients</p>
                    <p className="text-xs text-[#f97316]">→ 31 recipes</p>
                  </div>
                  <div className="bg-[#141412] rounded-lg p-3 border border-[#2e2d29]">
                    <p className="text-xs text-[#8a8070] mb-1">First match</p>
                    <p className="text-sm text-[#f0ebe0] font-medium leading-snug">Spaghetti alla Carbonara</p>
                    <p className="text-xs text-[#f97316] mt-1">100% match · ready in 20 min</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Pull quote ──────────────────────────────────── */}
      <section className="py-28 border-t border-[#2e2d29] bg-[#1c1b18] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#f97316_0%,transparent_50%)] opacity-[0.04] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <p className="text-[#f97316] text-6xl font-display leading-none mb-4 italic">&ldquo;</p>
          <blockquote className="font-display text-3xl md:text-5xl font-light text-[#f0ebe0] leading-[1.15] italic mb-8">
            The best recipe is the one you can actually make tonight, with what&apos;s already in your kitchen.
          </blockquote>
          <p className="masthead-tag text-[#8a8070]">— The thesis</p>
        </div>
      </section>

      {/* ─── Cookbook ────────────────────────────────────── */}
      <section className="py-32 border-t border-[#2e2d29]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="masthead-tag text-[#f97316] mb-4">Section IV · The Cookbook</p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] leading-tight mb-8">
                Your recipes,<br />
                <span className="italic">from anywhere</span>
              </h2>
              <p className="text-[#c8c0ae] leading-relaxed mb-6 text-base">
                The cookbook is not a favourites list. It&apos;s a single, searchable shelf for every recipe you trust — from any source, in any format, with your own notes attached.
              </p>
              <p className="text-[#8a8070] leading-relaxed mb-10 text-sm">
                Each saved recipe runs through the same pantry matching as everything else. Your cookbook isn&apos;t a separate silo — it&apos;s part of the same conversation about what you can cook tonight.
              </p>
              <ul className="space-y-5 border-l-2 border-[#2e2d29] pl-6">
                {[
                  { method: 'From a URL', detail: 'Paste any recipe link — we extract title, structured ingredients, and steps' },
                  { method: 'From a photo', detail: 'Photograph a cookbook page — GPT-4o handles handwritten and printed alike, up to four images per recipe' },
                  { method: 'From a prompt', detail: 'Describe what you fancy and the AI writes a recipe to fit. Good for &ldquo;something with what I have, that the kids will eat&rdquo;' },
                  { method: 'From scratch', detail: 'Write your own with structured ingredients, steps, servings, and cook time' },
                ].map(({ method, detail }) => (
                  <li key={method}>
                    <p className="text-sm font-medium text-[#f0ebe0]">{method}</p>
                    <p className="text-xs text-[#8a8070] mt-1 leading-relaxed" dangerouslySetInnerHTML={{ __html: detail }} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-4">
              {[
                { source: 'bonappetit.com', title: 'BA\'s Best Bolognese', tags: ['Dinner', 'Italian'], note: null, match: '12 / 14' },
                { source: 'Photo · Ottolenghi Simple', title: 'Roasted Aubergine with Tahini', tags: ['Dinner', 'Vegan'], note: 'Char the aubergine properly — don\'t rush it', match: '8 / 9' },
                { source: 'AI', title: 'Weeknight ramen with soft egg and crispy shallots', tags: ['Dinner', 'Asian'], note: null, match: '6 / 11' },
                { source: 'My recipe', title: 'Mum\'s shepherd\'s pie', tags: ['Dinner', 'Comfort'], note: 'Lamb mince only. Worcestershire is not optional.', match: '9 / 9' },
              ].map((recipe) => (
                <div key={recipe.title} className="paper border border-[#2e2d29] rounded-2xl p-5 group hover:border-[#f97316]/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs text-[#f97316] font-medium">{recipe.source}</p>
                    <p className="text-xs text-[#8a8070] tabular-nums">{recipe.match}</p>
                  </div>
                  <p className="text-sm font-medium text-[#f0ebe0] mb-3 leading-snug">{recipe.title}</p>
                  <div className="flex flex-wrap gap-2">
                    {recipe.tags.map(t => (
                      <span key={t} className="text-xs text-[#8a8070] bg-[#2e2d29]/60 px-2 py-0.5 rounded-full">{t}</span>
                    ))}
                  </div>
                  {recipe.note && (
                    <p className="text-xs text-[#c8c0ae] italic mt-3 border-t border-[#2e2d29] pt-3 leading-relaxed">&ldquo;{recipe.note}&rdquo;</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Cook mode ───────────────────────────────────── */}
      <section className="py-32 bg-[#1c1b18] border-y border-[#2e2d29]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="max-w-xs mx-auto space-y-3">
                <div className="paper border border-[#2e2d29] rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-xs text-[#f97316] uppercase tracking-widest font-medium">Step 3 of 6</p>
                    <div className="flex gap-1">
                      {[1,2,3,4,5,6].map(i => (
                        <span key={i} className={`w-1 h-1 rounded-full ${i <= 3 ? 'bg-[#f97316]' : 'bg-[#2e2d29]'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-[#f0ebe0] text-sm leading-relaxed mb-5 font-display text-base">
                    Add the pasta to the boiling salted water and cook for 2 minutes less than the packet suggests — it will finish in the sauce.
                  </p>
                  <button className="flex items-center gap-2 bg-[#f97316]/10 border border-[#f97316]/30 text-[#f97316] rounded-full px-4 py-2 text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] animate-pulse" />
                    8:00 remaining
                  </button>
                </div>
                <div className="paper border border-[#2e2d29] rounded-2xl px-5 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#f0ebe0]">Voice guidance</p>
                    <p className="text-[10px] text-[#8a8070] mt-0.5 italic">British · prefetched · cached</p>
                  </div>
                  <div className="w-9 h-5 bg-[#f97316] rounded-full relative">
                    <div className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-[#141412]" />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 bg-[#141412] border border-[#2e2d29] text-[#8a8070] rounded-xl py-3 text-xs">← Previous</button>
                  <button className="flex-1 bg-[#f97316] text-[#141412] font-medium rounded-xl py-3 text-xs">Next step →</button>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <p className="masthead-tag text-[#f97316] mb-4">Section V · Cook Mode</p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] leading-tight mb-8">
                Hands on the food,<br />
                <span className="italic">not the phone</span>
              </h2>
              <p className="text-[#c8c0ae] leading-relaxed mb-6 text-base">
                Cook mode strips the recipe down to one step at a time. Timers are parsed from the instruction text — if a step says <span className="italic">&ldquo;cook for 8 minutes&rdquo;</span>, the timer button is right there.
              </p>
              <p className="text-[#8a8070] leading-relaxed mb-8 text-sm">
                Turn on voice guidance and a clear British voice reads each step as you advance. Every step&apos;s audio is fetched in advance the moment you enable it, and cached to disk — so it works offline once primed, and repeat cooks of the same dish cost us nothing.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {[
                  ['Inline timers', 'parsed from step text'],
                  ['Browser notification', 'when a timer ends'],
                  ['Voice prefetched', 'all steps on enable'],
                  ['Disk cached', 'repeats are free'],
                ].map(([label, sub]) => (
                  <div key={label} className="border-l-2 border-[#f97316]/40 pl-4">
                    <p className="text-[#f0ebe0] font-medium">{label}</p>
                    <p className="text-xs text-[#8a8070] italic mt-1">{sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── The Numbers ─────────────────────────────────── */}
      <section className="py-32 border-t border-[#2e2d29] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,#c8922a_0%,transparent_60%)] opacity-[0.06] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="text-center mb-20">
            <p className="masthead-tag text-[#f97316] mb-4">Section VI</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-[#f0ebe0] leading-tight mb-6">
              The case for paying
            </h2>
            <p className="font-display text-xl text-[#c8c0ae] italic max-w-xl mx-auto leading-snug">
              Numbers from our beta cohort. Make of them what you will.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-[#2e2d29] border border-[#2e2d29] rounded-2xl overflow-hidden">
            {numbers.map(({ figure, unit, label, source }) => (
              <div key={label} className="paper p-10 text-center">
                <p className="font-display text-7xl md:text-8xl font-light text-[#f97316] leading-none mb-2">{figure}</p>
                <p className="text-xs text-[#8a8070] tracking-wider uppercase mb-6">{unit}</p>
                <p className="text-sm text-[#f0ebe0] leading-snug font-medium mb-3 max-w-[180px] mx-auto">{label}</p>
                <p className="text-xs text-[#8a8070] italic">{source}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-[#8a8070] italic mt-12 max-w-2xl mx-auto leading-relaxed">
            We&apos;re not selling a kitchen revolution. We&apos;re selling an end to the bit where you stand in front of the open fridge wondering what to do.
          </p>
        </div>
      </section>

      {/* ─── Testimonials ────────────────────────────────── */}
      <section className="py-32 bg-[#1c1b18] border-y border-[#2e2d29]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="masthead-tag text-[#f97316] mb-4">Letters to the editor</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-[#f0ebe0] leading-tight">
              From the cooks
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-[#2e2d29] border border-[#2e2d29] rounded-2xl overflow-hidden">
            {testimonials.map(({ quote, name, role }) => (
              <figure key={name} className="paper p-10 flex flex-col">
                <p className="text-[#f97316] text-3xl font-display leading-none mb-4 italic">&ldquo;</p>
                <blockquote className="text-[#c8c0ae] leading-relaxed text-sm flex-1 mb-8 font-display text-base">
                  {quote}
                </blockquote>
                <figcaption className="border-t border-[#2e2d29] pt-5">
                  <p className="text-sm font-medium text-[#f0ebe0]">{name}</p>
                  <p className="text-xs text-[#8a8070] italic mt-0.5">{role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Founder note ────────────────────────────────── */}
      <section className="py-32 border-t border-[#2e2d29]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="rule-ornament mb-16">
            <span className="ornament">◦</span>
          </div>
          <p className="masthead-tag text-[#f97316] mb-6 text-center">A note from the founder</p>
          <h2 className="font-display text-3xl md:text-4xl font-light text-[#f0ebe0] mb-12 text-center italic leading-tight">
            Why I built this
          </h2>

          <div className="font-display text-lg text-[#c8c0ae] leading-relaxed space-y-5">
            <p>
              I started cooking properly during lockdown, like everyone else, and quit the recipe apps after about six weeks. They wanted me to want what they had to show me. I wanted to know what I could do with the half a butternut squash sitting in my crisper drawer.
            </p>
            <p>
              Every Sunday I&apos;d plan a week of dinners, every Wednesday I&apos;d be ordering a curry, and every Saturday I&apos;d be throwing away half a bag of spinach. The gap between intention and reality kept widening.
            </p>
            <p>
              Commis Chef is the app I wanted then. It begins where you actually begin: with the contents of your fridge. The rest follows from that. It is, I hope, a small and useful thing.
            </p>
            <p>
              If you try it and have thoughts — kind, critical, or otherwise — I read every message that comes to{' '}
              <a href="mailto:hello@commisschef.com" className="editorial-link text-[#f0ebe0]">hello@commisschef.com</a>.
            </p>
          </div>

          <div className="mt-12 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#f97316]/10 border border-[#f97316]/30 flex items-center justify-center">
              <span className="font-display italic text-xl text-[#f97316]">TM</span>
            </div>
            <div>
              <p className="signature text-2xl text-[#f0ebe0]">Tom Moore</p>
              <p className="text-xs text-[#8a8070] mt-0.5 tracking-wide">Founder · Commis Chef</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Newsletter ──────────────────────────────────── */}
      <section className="py-28 bg-[#1c1b18] border-y border-[#2e2d29] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,#f97316_0%,transparent_60%)] opacity-[0.06] pointer-events-none" />
        <div className="max-w-3xl mx-auto px-6 relative">
          <div className="grid md:grid-cols-[1fr_auto] gap-12 items-end">
            <div>
              <p className="masthead-tag text-[#f97316] mb-4">The Sunday Cook · Free weekly</p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] leading-tight mb-6">
                A short letter,<br />
                <span className="italic">every Sunday morning</span>
              </h2>
              <p className="text-[#c8c0ae] leading-relaxed text-base max-w-md mb-8">
                One recipe worth your week, a technique worth learning, and a thought about cooking that&apos;ll outlast the email. No spam, no &ldquo;exclusive offers,&rdquo; no &ldquo;hey {'{first_name}'}.&rdquo;
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  placeholder="your@email"
                  className="flex-1 bg-[#141412] border border-[#2e2d29] rounded-full px-5 py-3.5 text-sm text-[#f0ebe0] placeholder:text-[#8a8070] focus:outline-none focus:border-[#f97316]/50 transition-colors"
                />
                <button type="submit" className="bg-[#f0ebe0] text-[#141412] font-medium px-6 py-3.5 rounded-full text-sm hover:bg-white transition-colors">
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-[#8a8070] mt-4 italic">2,100 cooks read it. Unsubscribe is one click and we won&apos;t make you confirm.</p>
            </div>
            <div className="hidden md:block">
              <div className="font-display text-9xl text-[#f97316]/20 leading-none italic">№</div>
              <p className="masthead-tag text-[#8a8070] mt-2 text-right">Vol. 01</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── How it works ────────────────────────────────── */}
      <section className="py-32 border-t border-[#2e2d29]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-20">
            <p className="masthead-tag text-[#f97316] mb-4">In short</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-[#f0ebe0] leading-tight">
              Three steps to dinner
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-[#2e2d29] border border-[#2e2d29] rounded-2xl overflow-hidden">
            {steps.map((s) => (
              <div key={s.n} className="paper p-10">
                <p className="section-numeral text-5xl text-[#f97316] mb-8 lowercase">{s.n}.</p>
                <h3 className="font-display text-2xl font-medium text-[#f0ebe0] mb-4 leading-tight">{s.title}</h3>
                <p className="text-[#8a8070] leading-relaxed text-sm">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Closing CTA ─────────────────────────────────── */}
      <section className="py-32 relative overflow-hidden border-t border-[#2e2d29]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,#f97316_0%,transparent_70%)] opacity-[0.08] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <div className="rule-ornament mb-12">
            <span className="ornament">❡</span>
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-light text-[#f0ebe0] leading-tight mb-10">
            Tonight&apos;s dinner<br />
            <span className="italic text-[#f97316]">is already in your kitchen.</span>
          </h2>
          <p className="font-display text-xl text-[#c8c0ae] italic mb-12 max-w-xl mx-auto leading-snug">
            Tell us what you have. We&apos;ll tell you what to cook. The whole thing takes about thirty seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#" className="inline-flex items-center justify-center bg-[#f97316] text-[#141412] font-medium px-10 py-4 rounded-full hover:bg-[#f97316]/90 transition-all text-sm tracking-wide">
              Start cooking — free forever
            </a>
            <Link href="/pricing" className="inline-flex items-center justify-center border border-[#2e2d29] text-[#c8c0ae] px-10 py-4 rounded-full hover:border-[#f97316]/40 hover:text-[#f0ebe0] transition-all text-sm tracking-wide">
              Or look at the plans
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
