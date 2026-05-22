import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-[#2e2d29] bg-[#0e0d0b]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-6 h-6 rounded-full bg-[#f97316] flex items-center justify-center">
                <span className="text-[#141412] text-xs font-bold font-display">C</span>
              </div>
              <span className="font-display text-base font-semibold text-[#f0ebe0]">Commis Chef</span>
            </div>
            <p className="text-sm text-[#8a8070] leading-relaxed max-w-[200px]">
              Cook what you have. Discover what you love.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#c8c0ae] uppercase tracking-widest mb-4">Product</p>
            <ul className="space-y-3 text-sm text-[#8a8070]">
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">Download</a></li>
              <li><Link href="/pricing" className="hover:text-[#f0ebe0] transition-colors">Pricing</Link></li>
              <li><Link href="/blog" className="hover:text-[#f0ebe0] transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium text-[#c8c0ae] uppercase tracking-widest mb-4">Company</p>
            <ul className="space-y-3 text-sm text-[#8a8070]">
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">About</a></li>
              <li><a href="#" className="hover:text-[#f0ebe0] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium text-[#c8c0ae] uppercase tracking-widest mb-4">Legal</p>
            <ul className="space-y-3 text-sm text-[#8a8070]">
              <li><Link href="/legal/terms" className="hover:text-[#f0ebe0] transition-colors">Terms</Link></li>
              <li><Link href="/legal/privacy" className="hover:text-[#f0ebe0] transition-colors">Privacy</Link></li>
              <li><Link href="/legal/cookies" className="hover:text-[#f0ebe0] transition-colors">Cookies</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2e2d29] pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-xs text-[#8a8070]">© {new Date().getFullYear()} Commis Chef. All rights reserved.</p>
          <p className="text-xs text-[#8a8070]">Made with care in the UK.</p>
        </div>
      </div>
    </footer>
  )
}
