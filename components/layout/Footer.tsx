import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import siteData from "@/content/site.json";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white">
      {/* Top CTA Banner */}
      <div className="bg-gradient-to-r from-saffron-dark via-saffron to-saffron-dark">
        <div className="max-w-container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-playfair text-xl font-semibold text-white">
              Every Donation Funds a Dignified Farewell
            </p>
            <p className="text-white/80 text-sm mt-1">
              80G certified • Tax deductible • 100% toward our mission
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/volunteer" className="bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-2.5 rounded-lg transition-all text-sm border border-white/30">
              Volunteer
            </Link>
            <Link href="/donate" className="bg-white text-saffron-dark font-bold px-6 py-2.5 rounded-lg hover:bg-gold hover:text-charcoal transition-all text-sm">
              Donate Now
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-saffron to-gold flex items-center justify-center text-lg">
                🪔
              </div>
              <div>
                <span className="font-playfair text-lg font-bold text-white block">
                  {siteData.logo.text}
                </span>
                <span className="text-[9px] text-gold tracking-[2px] uppercase">
                  {siteData.logo.subtext}
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              {siteData.description}
            </p>
            
            {/* Contact Info */}
            <div className="flex flex-col gap-3">
              <a href={`tel:${siteData.contact.phone}`} className="flex items-center gap-2.5 text-white/70 hover:text-gold text-sm transition-colors group">
                <Phone size={14} className="text-saffron group-hover:text-gold transition-colors" />
                {siteData.contact.phone}
              </a>
              <a href={`mailto:${siteData.contact.email}`} className="flex items-center gap-2.5 text-white/70 hover:text-gold text-sm transition-colors group">
                <Mail size={14} className="text-saffron group-hover:text-gold transition-colors" />
                {siteData.contact.email}
              </a>
              <div className="flex items-start gap-2.5 text-white/70 text-sm">
                <MapPin size={14} className="text-saffron mt-0.5 flex-shrink-0" />
                {siteData.contact.address}
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {[
                { icon: Facebook, href: siteData.social.facebook, label: "Facebook" },
                { icon: Instagram, href: siteData.social.instagram, label: "Instagram" },
                { icon: Twitter, href: siteData.social.twitter, label: "Twitter" },
                { icon: Youtube, href: siteData.social.youtube, label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/8 hover:bg-saffron border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Organization */}
          <div>
            <h4 className="font-playfair text-sm font-semibold text-white/90 uppercase tracking-widest mb-4">
              Organization
            </h4>
            <ul className="flex flex-col gap-2.5">
              {siteData.footerLinks.organization.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/55 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="font-playfair text-sm font-semibold text-white/90 uppercase tracking-widest mb-4">
              Get Involved
            </h4>
            <ul className="flex flex-col gap-2.5">
              {siteData.footerLinks.getInvolved.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/55 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-playfair text-sm font-semibold text-white/90 uppercase tracking-widest mb-4 mt-8">
              Resources
            </h4>
            <ul className="flex flex-col gap-2.5">
              {siteData.footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/55 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-playfair text-sm font-semibold text-white/90 uppercase tracking-widest mb-4">
              Legal
            </h4>
            <ul className="flex flex-col gap-2.5">
              {siteData.footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/55 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Trust Badges */}
            <div className="mt-8">
              <p className="text-[10px] text-white/40 uppercase tracking-widest mb-3">Registered & Certified</p>
              <div className="flex flex-col gap-2">
                {["80G Tax Exempt", "FCRA Registered", "UP Govt. Recognized"].map((badge) => (
                  <span key={badge} className="text-xs text-white/50 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/60 flex-shrink-0" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/8">
        <div className="max-w-container mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {currentYear} {siteData.name}. All rights reserved. A Not-for-Profit Organization.
          </p>
          <p className="text-white/30 text-xs">
            Designed with ❤️ for every departing soul
          </p>
        </div>
      </div>
    </footer>
  );
}
