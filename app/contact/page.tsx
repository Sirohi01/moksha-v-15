import type { Metadata } from "next";
import contactData from "@/content/contact.json";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Moksha Seva — 24/7 helpline for reporting unclaimed bodies, volunteering, or donations.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(196,106,43,0.15)_0%,transparent_70%)]" />
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/12 border border-gold/25 text-gold text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            {contactData.hero.badge}
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl text-white mb-5">{contactData.hero.title}</h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto">{contactData.hero.subtitle}</p>
        </div>
      </section>

      {/* Emergency Banner */}
      <div className="bg-saffron py-5">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <div className="text-3xl">📞</div>
          <div>
            <p className="text-white/80 text-sm font-medium">{contactData.emergency.subtitle}</p>
            <a href={`tel:${contactData.emergency.phone}`} className="font-playfair text-3xl font-bold text-white hover:text-gold transition-colors">
              {contactData.emergency.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Contact Form */}
            <div className="bg-white rounded-3xl border border-warm-mid shadow-sm p-8 md:p-10">
              <h2 className="font-playfair text-2xl font-semibold text-charcoal mb-6">{contactData.form.title}</h2>
              <form className="flex flex-col gap-5">
                {contactData.form.fields.map((field) => (
                  <div key={field.name}>
                    <label htmlFor={field.name} className="block text-sm font-medium text-text-mid mb-1.5">
                      {field.label} {field.required && <span className="text-saffron">*</span>}
                    </label>
                    {field.type === "select" ? (
                      <select
                        id={field.name}
                        name={field.name}
                        required={field.required}
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm text-text-dark bg-warm-bg focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                      >
                        <option value="">Select...</option>
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : field.type === "textarea" ? (
                      <textarea
                        id={field.name}
                        name={field.name}
                        required={field.required}
                        rows={4}
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm text-text-dark bg-warm-bg focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all resize-none"
                      />
                    ) : (
                      <input
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        required={field.required}
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm text-text-dark bg-warm-bg focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                      />
                    )}
                  </div>
                ))}
                <button type="submit" className="btn-primary justify-center mt-2">
                  {contactData.form.submitLabel}
                </button>
              </form>
            </div>

            {/* Offices */}
            <div className="flex flex-col gap-5">
              {contactData.offices.map((office, i) => (
                <div key={i} className="bg-white rounded-2xl border border-warm-mid p-6 hover:shadow-lg transition-all">
                  <h3 className="font-playfair text-xl font-semibold text-charcoal mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-saffron" />
                    {office.city}
                  </h3>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-3 text-sm text-text-mid">
                      <MapPin size={15} className="text-saffron flex-shrink-0 mt-0.5" />
                      {office.address}
                    </div>
                    <a href={`tel:${office.phone}`} className="flex items-center gap-3 text-sm text-text-mid hover:text-saffron transition-colors">
                      <Phone size={15} className="text-saffron" />
                      {office.phone}
                    </a>
                    <a href={`mailto:${office.email}`} className="flex items-center gap-3 text-sm text-text-mid hover:text-saffron transition-colors">
                      <Mail size={15} className="text-saffron" />
                      {office.email}
                    </a>
                    <div className="flex items-center gap-3 text-sm text-text-light">
                      <Clock size={15} className="text-saffron" />
                      {office.hours}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
