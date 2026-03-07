import type { Metadata } from "next";
import { CheckCircle, Users, Heart, Star } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Volunteer with Moksha Seva",
  description: "Join 800+ volunteers across 24 cities who give meaning to their lives by ensuring every soul departs with dignity.",
};

const benefits = [
  { icon: "🪔", title: "Profound Spiritual Purpose", desc: "Performing seva that earns the highest karmic merit in Hindu tradition." },
  { icon: "📚", title: "Full Training Provided", desc: "Learn ritual protocols, coordination processes, and sensitive communication." },
  { icon: "🤝", title: "Supportive Community", desc: "Join a 800+ member community united by compassion and purpose." },
  { icon: "🏛️", title: "Government Recognition", desc: "Be part of an NGO recognized by state governments and authorities." },
  { icon: "🌐", title: "Flexible Commitment", desc: "Volunteer based on your availability — no rigid schedule required." },
  { icon: "📜", title: "Certificate & Recognition", desc: "Receive official volunteer certification for your service." },
];

const roles = [
  { title: "Field Volunteer", desc: "On-ground coordination at ceremony sites. Requires physical presence.", commitment: "As needed" },
  { title: "Authority Liaison", desc: "Coordinate with police, hospitals, and municipalities.", commitment: "Weekdays" },
  { title: "Ritual Coordinator", desc: "Arrange priests, materials, and oversee ceremony preparation.", commitment: "Flexible" },
  { title: "Awareness Ambassador", desc: "Run social media campaigns and community awareness.", commitment: "Remote" },
  { title: "Fundraising Volunteer", desc: "Help us raise funds through events and online campaigns.", commitment: "Flexible" },
  { title: "Office Support", desc: "Administrative, documentation, and data management tasks.", commitment: "Part-time" },
];

export default function VolunteerPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(196,106,43,0.18)_0%,transparent_70%)]" />
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/12 border border-gold/25 text-gold text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Join Our Mission
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6 max-w-3xl mx-auto">
            Be the Reason a Soul Departs with Dignity
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Volunteering with Moksha Seva is among the highest forms of seva in Hindu tradition. No special skills required — just a compassionate heart.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Why Volunteer" title="What You Gain" subtitle="Volunteering with us is a transformative, soul-enriching experience." className="mb-12" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-warm-mid hover:shadow-lg hover:border-saffron/20 transition-all">
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-playfair text-lg font-semibold text-charcoal mb-2">{b.title}</h3>
                <p className="text-text-mid text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Roles */}
      <section className="py-20 bg-cream">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Roles Available" title="How You Can Contribute" subtitle="Choose a role that matches your skills and availability." className="mb-12" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {roles.map((role, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-warm-mid hover:border-saffron/30 hover:shadow-md transition-all">
                <h3 className="font-playfair text-lg font-semibold text-charcoal mb-2">{role.title}</h3>
                <p className="text-text-mid text-sm mb-4 leading-relaxed">{role.desc}</p>
                <span className="inline-block bg-saffron/10 text-saffron text-xs font-semibold px-3 py-1 rounded-full">
                  {role.commitment}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-2xl mx-auto px-6">
          <SectionHeader badge="Register" title="Volunteer Registration Form" subtitle="Fill out the form below and our team will reach out within 48 hours." className="mb-10" />
          <div className="bg-white rounded-3xl border border-warm-mid shadow-sm p-8 md:p-10">
            <form className="flex flex-col gap-5">
              {[
                { name: "name", label: "Full Name", type: "text" },
                { name: "email", label: "Email Address", type: "email" },
                { name: "phone", label: "Phone Number", type: "tel" },
                { name: "city", label: "City", type: "text" },
              ].map((field) => (
                <div key={field.name}>
                  <label htmlFor={field.name} className="block text-sm font-medium text-text-mid mb-1.5">
                    {field.label} <span className="text-saffron">*</span>
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    required
                    className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-text-mid mb-1.5">Preferred Role</label>
                <select className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all">
                  <option value="">Select role...</option>
                  {roles.map((r) => <option key={r.title} value={r.title}>{r.title}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-mid mb-1.5">Why do you want to volunteer?</label>
                <textarea
                  rows={3}
                  className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all resize-none"
                />
              </div>
              <button type="submit" className="btn-primary justify-center mt-2">
                <Users size={16} /> Submit Volunteer Application
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
