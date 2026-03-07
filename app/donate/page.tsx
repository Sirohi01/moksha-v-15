import type { Metadata } from "next";
import { Heart, Shield, FileText } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Donate — Support Moksha Seva",
  description: "Your donation funds dignified Hindu Antim Sanskar for unclaimed souls. 80G certified, 100% toward our mission.",
};

const amounts = [500, 1100, 2100, 5100, 11000, 21000];

const impact = [
  { amount: "₹500", impact: "Covers ritual materials for one ceremony" },
  { amount: "₹1,100", impact: "Funds a complete Antim Sanskar ceremony" },
  { amount: "₹2,100", impact: "Supports 2 full ceremonies with priest fees" },
  { amount: "₹5,100", impact: "Supports our field team for an entire week" },
  { amount: "₹11,000", impact: "Funds a month of operations in one city" },
  { amount: "₹21,000", impact: "Becomes a named donor on our Wall of Seva" },
];

export default function DonatePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-saffron-dark via-saffron to-[#B56025] pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-sacred opacity-20" />
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 text-white text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-8">
            <Heart size={10} className="fill-white" />
            Support Our Mission
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6 max-w-3xl mx-auto">
            Your Donation Gives Dignity
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto leading-relaxed">
            Every rupee you contribute goes directly toward ensuring an unclaimed soul receives dignified last rites. This is the highest form of daan.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm">
            {["80G Tax Deductible", "100% Transparency", "FCRA Registered"].map((t) => (
              <span key={t} className="flex items-center gap-1.5 bg-white/15 text-white border border-white/25 px-4 py-2 rounded-full">
                <Shield size={12} /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Amount Selector */}
            <div className="bg-white rounded-3xl border border-warm-mid shadow-sm p-8 md:p-10">
              <h2 className="font-playfair text-2xl font-semibold text-charcoal mb-2">Choose a Donation Amount</h2>
              <p className="text-text-light text-sm mb-7">Select a preset amount or enter a custom amount.</p>

              <div className="grid grid-cols-3 gap-3 mb-5">
                {amounts.map((amt) => (
                  <button
                    key={amt}
                    className="py-3 px-2 rounded-xl border-2 border-warm-mid hover:border-saffron hover:bg-saffron/5 font-semibold text-charcoal text-sm transition-all"
                  >
                    ₹{amt.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-text-mid mb-2">Or enter custom amount (₹)</label>
                <input
                  type="number"
                  placeholder="Enter amount..."
                  min="100"
                  className="w-full border-2 border-warm-mid rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-text-mid mb-2">Donation Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button className="py-3 rounded-xl bg-saffron text-white font-semibold text-sm">One-time</button>
                  <button className="py-3 rounded-xl border-2 border-warm-mid text-text-mid font-semibold text-sm hover:border-saffron hover:text-saffron transition-all">Monthly</button>
                </div>
              </div>

              <div className="flex flex-col gap-4 mb-6">
                {[
                  { name: "dname", label: "Full Name", type: "text" },
                  { name: "demail", label: "Email", type: "email" },
                  { name: "dphone", label: "Phone", type: "tel" },
                  { name: "dpan", label: "PAN (for 80G receipt)", type: "text" },
                ].map((f) => (
                  <input
                    key={f.name}
                    type={f.type}
                    placeholder={f.label}
                    className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                  />
                ))}
              </div>

              <button className="w-full bg-gradient-to-br from-saffron to-saffron-dark text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-saffron/30 transition-all flex items-center justify-center gap-2">
                <Heart size={18} className="fill-white" />
                Donate Now — Secure & Trusted
              </button>
              <p className="text-text-light text-xs text-center mt-3">
                You will receive an 80G tax exemption certificate via email
              </p>
            </div>

            {/* Impact Info */}
            <div className="flex flex-col gap-5">
              <div className="bg-white rounded-2xl border border-warm-mid p-7 shadow-sm">
                <h3 className="font-playfair text-xl font-semibold text-charcoal mb-4">Your Donation&apos;s Impact</h3>
                <div className="flex flex-col gap-3">
                  {impact.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 py-3 border-b border-warm-mid last:border-0">
                      <span className="font-playfair text-lg font-bold text-saffron min-w-[70px]">{item.amount}</span>
                      <span className="text-text-mid text-sm">{item.impact}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-charcoal rounded-2xl p-7">
                <h3 className="font-playfair text-xl font-semibold text-white mb-4">Fund Transparency</h3>
                <div className="space-y-3">
                  {[
                    { label: "Ritual & Ceremony Costs", pct: 65 },
                    { label: "Volunteer Operations", pct: 20 },
                    { label: "Authority Coordination", pct: 8 },
                    { label: "Administration", pct: 7 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white/70">{item.label}</span>
                        <span className="text-gold font-semibold">{item.pct}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-saffron to-gold rounded-full" style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-saffron/10 border border-saffron/20 rounded-2xl p-5 flex gap-3">
                <FileText size={20} className="text-saffron flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-charcoal text-sm mb-1">80G Tax Exemption</p>
                  <p className="text-text-mid text-xs leading-relaxed">All donations to Moksha Seva are eligible for 50% tax deduction under Section 80G of the Income Tax Act, 1961.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
