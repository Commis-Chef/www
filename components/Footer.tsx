import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-[#2e2d29] bg-[#0e0d0b] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,#f97316_0%,transparent_70%)] opacity-[0.03] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 pt-20 pb-12 relative">
        {/* Masthead */}
        <div className="grid md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-3 group mb-6">
              <div className="w-10 h-10 rounded-full bg-[#f97316] flex items-center justify-center">
                <span className="text-[#141412] text-base font-bold font-display italic">C</span>
              </div>
              <div>
                <p className="font-display text-2xl font-medium text-[#f0ebe0] leading-none">Commis Chef</p>
                <p className="masthead-tag text-[#8a8070] mt-1.5">A pantry-led cookery journal</p>
              </div>
            </Link>
            <p className="text-sm text-[#c8c0ae] leading-relaxed max-w-sm font-display text-base italic mb-8">
              Cooking begins with what&apos;s already in your kitchen. Everything else is just the recipe.
            </p>
            <div className="flex gap-3">
              {[
                { label: 'Twitter', href: '#' },
                { label: 'Instagram', href: '#' },
                { label: 'Substack', href: '#' },
                { label: 'GitHub', href: '#' },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="w-9 h-9 rounded-full border border-[#2e2d29] flex items-center justify-center text-[10px] text-[#8a8070] hover:border-[#f97316]/40 hover:text-[#f97316] transition-colors tracking-wider"
                  aria-label={label}
                >
                  {label[0]}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-7">
            <p className="masthead-tag text-[#f97316] mb-3">The Sunday Cook</p>
            <p className="font-display text-2xl text-[#f0ebe0] italic mb-5 leading-tight">A short weekly letter, free.</p>
            <form className="flex gap-2 mb-3">
              <input
                type="email"
                placeholder="your@email"
                className="flex-1 bg-[#141412] border border-[#2e2d29] rounded-full px-4 py-2.5 text-sm text-[#f0ebe0] placeholder:text-[#8a8070] focus:outline-none focus:border-[#f97316]/50 transition-colors"
              />
              <button type="submit" className="bg-[#f0ebe0] text-[#141412] font-medium px-5 py-2.5 rounded-full text-sm hover:bg-white transition-colors">
                Subscribe
              </button>
            </form>
            <p className="text-xs text-[#8a8070] italic">2,100 cooks read it.</p>
          </div>
        </div>

        {/* Link columns */}
        <div className="border-t border-[#2e2d29] pt-12 grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div>
            <p className="masthead-tag text-[#c8c0ae] mb-5">The Product</p>
            <ul className="space-y-3 text-sm text-[#8a8070]">
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">Download for iOS</a></li>
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">Download for Android</a></li>
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">Open on web</a></li>
              <li><Link href="/pricing" className="hover:text-[#f0ebe0] transition-colors">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <p className="masthead-tag text-[#c8c0ae] mb-5">Reading</p>
            <ul className="space-y-3 text-sm text-[#8a8070]">
              <li><Link href="/blog" className="hover:text-[#f0ebe0] transition-colors">Blog</Link></li>
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">Changelog</a></li>
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">Recipe of the week</a></li>
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">Newsletter archive</a></li>
            </ul>
          </div>

          <div>
            <p className="masthead-tag text-[#c8c0ae] mb-5">House</p>
            <ul className="space-y-3 text-sm text-[#8a8070]">
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">About</a></li>
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">Manifesto</a></li>
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">Press kit</a></li>
              <li><a href="mailto:hello@commisschef.com" className="hover:text-[#f0ebe0] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <p className="masthead-tag text-[#c8c0ae] mb-5">Small print</p>
            <ul className="space-y-3 text-sm text-[#8a8070]">
              <li><Link href="/legal/terms" className="hover:text-[#f0ebe0] transition-colors">Terms</Link></li>
              <li><Link href="/legal/privacy" className="hover:text-[#f0ebe0] transition-colors">Privacy</Link></li>
              <li><Link href="/legal/cookies" className="hover:text-[#f0ebe0] transition-colors">Cookies</Link></li>
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        {/* Colophon */}
        <div className="border-t border-[#2e2d29] pt-8">
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
            <p className="text-xs text-[#8a8070]">
              © {new Date().getFullYear()} Commis Chef. <span className="italic">All rights reserved, most wrongs too.</span>
            </p>
            <p className="text-xs text-[#8a8070] italic">
              Set in Cormorant Garamond and DM Sans. Made in London.
            </p>
          </div>
          <p className="text-[10px] text-[#8a8070]/60 leading-relaxed max-w-3xl">
            Recipe data via Spoonacular. Product data via Open Food Facts. Image and text recognition via OpenAI. We&apos;re grateful to all three, and try to use them as little as possible to keep things fast and your data your own.
          </p>
        </div>
      </div>
    </footer>
  )
}
