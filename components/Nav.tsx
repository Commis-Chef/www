'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-[#2e2d29]/60 backdrop-blur-md bg-[#141412]/80">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-full bg-[#f97316] flex items-center justify-center">
            <span className="text-[#141412] text-xs font-bold" style={{ fontFamily: 'var(--font-cormorant)' }}>C</span>
          </div>
          <span className="font-display text-lg font-semibold tracking-wide text-[#f0ebe0]">Commis Chef</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {[
            { href: '/pricing', label: 'Pricing' },
            { href: '/blog', label: 'Blog' },
          ].map(({ href, label }) => (
            <Link key={href} href={href} className="text-sm text-[#c8c0ae] hover:text-[#f0ebe0] transition-colors tracking-wide">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="text-sm text-[#c8c0ae] hover:text-[#f0ebe0] transition-colors">Sign in</a>
          <a href="#" className="text-sm bg-[#f97316] text-[#141412] font-medium px-4 py-2 rounded-full hover:bg-[#f97316]/90 transition-colors">
            Get started
          </a>
        </div>

        <button className="md:hidden text-[#c8c0ae]" onClick={() => setOpen(!open)} aria-label="Menu">
          <div className="w-5 space-y-1.5">
            <span className={`block h-px bg-current transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px bg-current transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px bg-current transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#2e2d29] bg-[#141412] px-6 py-4 space-y-4">
          <Link href="/pricing" className="block text-[#c8c0ae]" onClick={() => setOpen(false)}>Pricing</Link>
          <Link href="/blog" className="block text-[#c8c0ae]" onClick={() => setOpen(false)}>Blog</Link>
          <a href="#" className="block text-sm bg-[#f97316] text-[#141412] font-medium px-4 py-2 rounded-full text-center">Get started</a>
        </div>
      )}
    </header>
  )
}
