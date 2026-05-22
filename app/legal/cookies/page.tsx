import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Cookie Policy' }

const cookies = [
  { name: 'auth_token', purpose: 'Authentication', duration: '7 days', type: 'Essential' },
  { name: '_vercel_analytics', purpose: 'Anonymous usage analytics', duration: 'Session', type: 'Analytics' },
]

export default function CookiesPage() {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs font-medium text-[#f97316] uppercase tracking-[0.3em] mb-6">Legal</p>
        <h1 className="font-display text-5xl font-light text-[#f0ebe0] mb-4">Cookie Policy</h1>
        <p className="text-sm text-[#8a8070] mb-16">Last updated: 22 May 2026</p>

        <div className="space-y-12 text-[#c8c0ae] text-sm leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-medium text-[#f0ebe0] mb-4">What are cookies?</h2>
            <p>Cookies are small text files placed on your device by websites you visit. They are widely used to make websites work, or work more efficiently, and to provide information to site owners.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-[#f0ebe0] mb-4">How we use cookies</h2>
            <p className="mb-6">We use a minimal set of cookies. We do not use advertising cookies or sell data to ad networks.</p>
            <div className="border border-[#2e2d29] rounded-2xl overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#2e2d29] bg-[#1c1b18]">
                    <th className="text-left px-4 py-3 text-[#f0ebe0] font-medium">Cookie</th>
                    <th className="text-left px-4 py-3 text-[#f0ebe0] font-medium">Purpose</th>
                    <th className="text-left px-4 py-3 text-[#f0ebe0] font-medium">Duration</th>
                    <th className="text-left px-4 py-3 text-[#f0ebe0] font-medium">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {cookies.map((c, i) => (
                    <tr key={c.name} className={i < cookies.length - 1 ? 'border-b border-[#2e2d29]' : ''}>
                      <td className="px-4 py-3 font-mono text-[#f97316]">{c.name}</td>
                      <td className="px-4 py-3">{c.purpose}</td>
                      <td className="px-4 py-3">{c.duration}</td>
                      <td className="px-4 py-3">{c.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-[#f0ebe0] mb-4">Essential cookies</h2>
            <p>The <code className="text-[#f97316] font-mono text-xs bg-[#1c1b18] px-1.5 py-0.5 rounded">auth_token</code> cookie is strictly necessary for authentication. It is an <strong className="text-[#f0ebe0]">httpOnly</strong> cookie, which means it cannot be accessed by JavaScript — this is a security measure to protect your login session from XSS attacks. You cannot opt out of this cookie while using the Service.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-[#f0ebe0] mb-4">Managing cookies</h2>
            <p>You can control cookies through your browser settings. Note that disabling essential cookies will prevent you from logging in to Commis Chef.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-medium text-[#f0ebe0] mb-4">Contact</h2>
            <p>If you have questions about our use of cookies, contact us at <a href="mailto:privacy@commisschef.com" className="text-[#f97316] hover:underline">privacy@commisschef.com</a>.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
