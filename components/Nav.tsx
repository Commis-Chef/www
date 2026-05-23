'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-[#2e2d29]/60 backdrop-blur-md bg-[#141412]/85">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
          <div className="w-7 h-7 rounded-full bg-[#f97316] flex items-center justify-center group-hover:rotate-12 transition-transform">
            <span className="text-[#141412] text-sm font-bold italic" style={{ fontFamily: 'var(--font-cormorant)' }}>C</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-semibold tracking-wide text-[#f0ebe0]">Commis Chef</span>
            <span className="text-[9px] text-[#8a8070] tracking-[0.2em] uppercase mt-0.5 hidden sm:block">Vol. 01</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {[
            { href: '/pricing', label: 'Pricing' },
            { href: '/blog', label: 'Journal' },
            { href: '#', label: 'About' },
          ].map(({ href, label }) => (
            <Link key={href} href={href} className="text-sm text-[#c8c0ae] hover:text-[#f0ebe0] transition-colors tracking-wide">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <a href="#" className="text-sm text-[#c8c0ae] hover:text-[#f0ebe0] transition-colors">Sign in</a>
          <a href="#" className="text-sm bg-[#f97316] text-[#141412] font-medium px-5 py-2 rounded-full hover:bg-[#f97316]/90 transition-colors">
            Start free
          </a>
        </div>

        <button className="md:hidden text-[#c8c0ae] z-10" onClick={() => setOpen(!open)} aria-label="Menu">
          <div className="w-5 space-y-1.5">
            <span className={`block h-px bg-current transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px bg-current transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px bg-current transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#2e2d29] bg-[#141412] px-6 py-6 space-y-5">
          <Link href="/pricing" className="block text-[#c8c0ae] text-base" onClick={() => setOpen(false)}>Pricing</Link>
          <Link href="/blog" className="block text-[#c8c0ae] text-base" onClick={() => setOpen(false)}>Journal</Link>
          <a href="#" className="block text-[#c8c0ae] text-base" onClick={() => setOpen(false)}>About</a>
          <div className="border-t border-[#2e2d29] pt-5 space-y-3">
            <a href="#" className="block text-[#c8c0ae] text-sm" onClick={() => setOpen(false)}>Sign in</a>
            <a href="#" className="block text-sm bg-[#f97316] text-[#141412] font-medium px-5 py-3 rounded-full text-center" onClick={() => setOpen(false)}>Start free</a>
          </div>
        </div>
      )}
    </header>
  )
}
