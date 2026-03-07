import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Moksha Seva's Privacy Policy — how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-charcoal pt-28 pb-12 relative">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-playfair text-4xl md:text-5xl text-white mb-4">Privacy Policy</h1>
          <p className="text-white/60">Last updated: January 1, 2024</p>
        </div>
      </section>
      <section className="py-20 bg-warm-bg">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white rounded-3xl border border-warm-mid shadow-sm p-8 md:p-12">
            <div className="prose prose-sm max-w-none text-text-mid leading-relaxed space-y-8">
              {[
                {
                  title: "1. Information We Collect",
                  content: "We collect information you voluntarily provide when you volunteer, donate, or contact us. This includes name, email, phone number, and address. We also collect anonymous analytics data about how you use our website."
                },
                {
                  title: "2. How We Use Your Information",
                  content: "We use your information to process donations and send tax receipts, coordinate volunteer activities, respond to inquiries, send updates about our mission (with your consent), and improve our services."
                },
                {
                  title: "3. Data Security",
                  content: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All payment transactions are processed through secure, encrypted payment gateways."
                },
                {
                  title: "4. Sharing of Information",
                  content: "We do not sell, trade, or transfer your personal information to third parties without your consent, except when required by law or necessary to provide our services (e.g., payment processors). Government authorities may receive information as required by law."
                },
                {
                  title: "5. Cookies",
                  content: "Our website uses essential cookies to ensure basic functionality and anonymous analytics cookies to understand how visitors use our site. You may disable cookies in your browser settings, though this may affect site functionality."
                },
                {
                  title: "6. Your Rights",
                  content: "You have the right to access, correct, or delete your personal information. To exercise these rights, contact us at privacy@mokshaseva.org. We will respond to all requests within 30 days."
                },
                {
                  title: "7. Contact Us",
                  content: "For questions about this Privacy Policy, contact us at: privacy@mokshaseva.org | +91 98765 43210 | 123, Seva Marg, Varanasi - 221001"
                },
              ].map((section) => (
                <div key={section.title}>
                  <h2 className="font-playfair text-xl font-semibold text-charcoal mb-3">{section.title}</h2>
                  <p>{section.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
