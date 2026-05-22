import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function PrivacyPage() {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs font-medium text-[#f97316] uppercase tracking-[0.3em] mb-6">Legal</p>
        <h1 className="font-display text-5xl font-light text-[#f0ebe0] mb-4">Privacy Policy</h1>
        <p className="text-sm text-[#8a8070] mb-16">Last updated: 22 May 2026</p>

        <div className="space-y-12 text-[#c8c0ae] leading-relaxed">
          {[
            {
              title: '1. Information we collect',
              body: `We collect information you provide directly: your email address, name, and password when you create an account; pantry ingredients you add; recipes you save; notes and photos you attach to recipes; and dietary requirements or intolerances you specify in your profile.\n\nWe also collect information automatically when you use the Service, including your IP address, browser type, device information, and usage patterns.`,
            },
            {
              title: '2. How we use your information',
              body: `We use the information we collect to provide, maintain, and improve the Service; to personalise recipe suggestions based on your pantry and dietary requirements; to communicate with you about your account and the Service; and to send you updates and promotional content where you have consented.\n\nWe do not sell your personal data to third parties.`,
            },
            {
              title: '3. Third-party services',
              body: `We share limited data with third-party service providers who help us operate the Service:\n\n• Spoonacular — recipe data queries include ingredient lists but not personal information\n• Open Food Facts — barcode lookups do not include personal information\n• OpenAI — images you submit for recognition are processed by OpenAI; their privacy policy applies\n• Railway — our hosting provider; your data is stored on Railway's infrastructure in Europe`,
            },
            {
              title: '4. Data retention',
              body: `We retain your account data for as long as your account is active. If you delete your account, we will delete your personal data within 30 days, except where we are required to retain it by law.\n\nYou can request a copy of your data at any time by contacting us at privacy@commisschef.com.`,
            },
            {
              title: '5. Security',
              body: `We take reasonable measures to protect your information from unauthorised access, disclosure, or destruction. Passwords are hashed using bcrypt. Authentication tokens are stored in httpOnly cookies, not accessible to JavaScript.\n\nHowever, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.`,
            },
            {
              title: '6. Your rights (UK GDPR)',
              body: `If you are in the United Kingdom, you have the right to access, correct, or delete your personal data; to restrict or object to processing; and to data portability.\n\nTo exercise these rights, contact us at privacy@commisschef.com. You also have the right to lodge a complaint with the Information Commissioner's Office (ICO).`,
            },
            {
              title: '7. Cookies',
              body: `We use cookies to maintain your authentication session. For detailed information about the cookies we use, please see our Cookie Policy.`,
            },
            {
              title: '8. Contact',
              body: `For privacy-related enquiries, contact us at privacy@commisschef.com.`,
            },
          ].map(({ title, body }) => (
            <section key={title}>
              <h2 className="font-display text-2xl font-medium text-[#f0ebe0] mb-4">{title}</h2>
              {body.split('\n\n').map((p, i) => (
                <p key={i} className="mb-4 text-sm">{p}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
