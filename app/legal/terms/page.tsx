import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Terms of Service' }

export default function TermsPage() {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs font-medium text-[#f97316] uppercase tracking-[0.3em] mb-6">Legal</p>
        <h1 className="font-display text-5xl font-light text-[#f0ebe0] mb-4">Terms of Service</h1>
        <p className="text-sm text-[#8a8070] mb-16">Last updated: 22 May 2026</p>

        <div className="space-y-12 text-[#c8c0ae] leading-relaxed">
          {[
            {
              title: '1. Acceptance of terms',
              body: `By accessing or using Commis Chef ("the Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.\n\nCommis Chef is operated by [Company Name] ("we", "us", or "our"). These terms govern your use of our web application available at commisschef.com and any associated services.`,
            },
            {
              title: '2. Use of the service',
              body: `You must be at least 13 years of age to use the Service. By using the Service, you represent and warrant that you meet this requirement.\n\nYou agree to use the Service only for lawful purposes and in accordance with these Terms. You agree not to use the Service in any way that could damage, disable, overburden, or impair our servers or networks.`,
            },
            {
              title: '3. Accounts',
              body: `To access certain features of the Service, you must create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.\n\nYou agree to provide accurate, current, and complete information when creating your account and to update such information to keep it accurate, current, and complete.`,
            },
            {
              title: '4. Subscriptions and payment',
              body: `Certain features of the Service are available only to subscribers. Subscription fees are charged in advance on a monthly or annual basis and are non-refundable except as required by law.\n\nWe reserve the right to change subscription fees with 30 days' notice. Your continued use of the Service after a fee change constitutes acceptance of the new fees.`,
            },
            {
              title: '5. User content',
              body: `You retain ownership of any content you submit to the Service, including recipes, notes, and photographs ("User Content"). By submitting User Content, you grant us a non-exclusive, worldwide, royalty-free licence to use, reproduce, and display such content solely to provide the Service.\n\nYou are solely responsible for your User Content and represent that you have the right to submit it.`,
            },
            {
              title: '6. Third-party services',
              body: `The Service integrates with third-party services including Spoonacular (recipe data), Open Food Facts (barcode data), and OpenAI (image recognition and text-to-speech). Your use of these integrations is also subject to those providers' terms of service.\n\nWe are not responsible for the accuracy of data provided by third-party services.`,
            },
            {
              title: '7. Limitation of liability',
              body: `To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the Service.\n\nOur total liability to you for any claims arising from these Terms shall not exceed the amount you paid us in the twelve months preceding the claim.`,
            },
            {
              title: '8. Termination',
              body: `We reserve the right to terminate or suspend your account at any time, with or without cause, with or without notice. Upon termination, your right to use the Service will immediately cease.\n\nYou may delete your account at any time through the Settings page.`,
            },
            {
              title: '9. Changes to terms',
              body: `We may modify these Terms at any time. We will notify you of material changes by email or through the Service. Your continued use of the Service after changes take effect constitutes acceptance of the revised Terms.`,
            },
            {
              title: '10. Contact',
              body: `If you have questions about these Terms, please contact us at legal@commisschef.com.`,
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
