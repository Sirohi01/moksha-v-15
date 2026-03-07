import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using Moksha Seva's website and services.",
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-charcoal pt-28 pb-12 relative">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-playfair text-4xl md:text-5xl text-white mb-4">Terms & Conditions</h1>
          <p className="text-white/60">Last updated: January 1, 2024</p>
        </div>
      </section>
      <section className="py-20 bg-warm-bg">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white rounded-3xl border border-warm-mid shadow-sm p-8 md:p-12">
            <div className="space-y-8 text-text-mid leading-relaxed">
              {[
                {
                  title: "1. Acceptance of Terms",
                  content: "By accessing or using the Moksha Seva website, you agree to be bound by these Terms and Conditions. If you disagree with any part, please do not use our website."
                },
                {
                  title: "2. Use of Website",
                  content: "This website is provided for informational purposes and to facilitate donations and volunteer registrations. You agree to use this site only for lawful purposes and in a manner that does not infringe the rights of others."
                },
                {
                  title: "3. Donations",
                  content: "All donations are voluntary and non-refundable once processed, unless a processing error has occurred. 80G tax receipts will be issued within 30 days of donation. We reserve the right to use donated funds where they are most needed for our mission."
                },
                {
                  title: "4. Volunteer Terms",
                  content: "Volunteers participate at their own risk and must follow Moksha Seva's code of conduct. We provide group insurance for activities during official duties. Moksha Seva reserves the right to terminate volunteer agreements for conduct violations."
                },
                {
                  title: "5. Intellectual Property",
                  content: "All content on this website, including text, graphics, and logos, is the property of Moksha Seva and protected by intellectual property laws. You may not reproduce or redistribute content without our prior written permission."
                },
                {
                  title: "6. Limitation of Liability",
                  content: "Moksha Seva provides this website 'as is' without warranties of any kind. We are not liable for any damages arising from your use of this website or reliance on information provided herein."
                },
                {
                  title: "7. Governing Law",
                  content: "These terms are governed by the laws of India. Any disputes will be subject to the exclusive jurisdiction of courts in Varanasi, Uttar Pradesh."
                },
                {
                  title: "8. Changes to Terms",
                  content: "We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Continued use of the site constitutes acceptance of modified terms."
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
