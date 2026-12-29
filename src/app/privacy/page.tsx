import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'BetTaxCalc privacy policy. Learn how we collect, use, and protect your information, including analytics, advertising, and affiliate cookies.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: December 23, 2026</p>

      <div className="prose prose-gray max-w-none text-gray-600 space-y-6">
        <h2 className="text-xl font-bold text-gray-900">1. Information We Collect</h2>
        <p>BetTaxCalc is designed so our tax calculators run entirely in your browser. We do not store, transmit, or save the financial information you enter into our calculators. No account or login is required.</p>
        <p>If you subscribe to tax deadline reminders, we collect the email address you submit so we can send those messages. You can unsubscribe at any time.</p>
        <p>We use Google Analytics 4 (GA4) to understand how our site is used. GA4 uses cookies and similar technologies to collect usage data such as pages visited, approximate location, device and browser type, and referring pages. Google Analytics may process this information on our behalf. We do not send the financial figures you enter into our calculators to Google Analytics.</p>

        <h2 className="text-xl font-bold text-gray-900">2. Cookies</h2>
        <p>BetTaxCalc and third-party services on this site use cookies and similar technologies. You can control cookie behavior through your browser settings. Blocking cookies may affect analytics, advertising, or affiliate tracking.</p>
        <p><strong>Google Analytics (GA4).</strong> Google Analytics sets measurement cookies, such as <code className="text-sm">_ga</code>, to distinguish visitors and sessions and to report site usage. You can opt out of Google Analytics measurement by installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Analytics Opt-out Browser Add-on</a>. Learn more about <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">how Google uses cookies</a> and read the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Privacy Policy</a>.</p>
        <p><strong>Google AdSense.</strong> Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet. Ads may be personalized or non-personalized. You may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Ads Settings</a>. You can also opt out of some third-party vendors&apos; use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.aboutads.info</a>.</p>
        <p><strong>Affiliate tracking.</strong> When you click an outbound affiliate link, affiliate networks and partners (including CJ Affiliate and other partner networks) may set tracking cookies or use referral parameters in the destination URL. This allows the partner to attribute a visit, signup, or purchase so that BetTaxCalc may earn a commission. Those networks and merchants have their own privacy policies.</p>

        <h2 className="text-xl font-bold text-gray-900">3. Third-Party Services</h2>
        <p>Our site may contain links to third-party websites, including sportsbook operators, online tax-filing software, tax recordkeeping tools, financial or bet-tracking services, and other affiliate partners. These third-party sites have their own privacy policies. We are not responsible for the privacy practices of external sites. See our <a href="/affiliate-disclosure" className="text-primary hover:underline">Affiliate Disclosure</a> for more about these relationships.</p>
        <p>We also use Google Analytics and Google AdSense, as described above. Email reminder signups are processed through our email service provider.</p>

        <h2 className="text-xl font-bold text-gray-900">4. Children&apos;s Privacy</h2>
        <p>BetTaxCalc is not intended for use by individuals under the age of 18. We do not knowingly collect information from children under 18.</p>

        <h2 className="text-xl font-bold text-gray-900">5. Data Security</h2>
        <p>Since our calculators run client-side in your browser, your financial data is never transmitted to our servers. We use HTTPS encryption for all pages.</p>

        <h2 className="text-xl font-bold text-gray-900">6. Your Rights</h2>
        <p>If you are a California resident, you have rights under the CCPA. If you are located in the European Economic Area, you have rights under the GDPR. These rights may apply to personal information processed through analytics, advertising, affiliate tracking, or email signup. You may contact us with any questions or requests. You can also manage cookies in your browser and use the Google opt-out tools listed above.</p>

        <h2 className="text-xl font-bold text-gray-900">7. Changes to This Policy</h2>
        <p>We may update this privacy policy from time to time. Changes will be posted on this page with an updated revision date.</p>

        <h2 className="text-xl font-bold text-gray-900">8. Contact</h2>
        <p>For privacy questions, contact us at contact@bettaxcalc.com.</p>
      </div>
    </div>
  );
}
