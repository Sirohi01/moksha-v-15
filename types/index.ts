// ─────────────────────────────────────────────
// GLOBAL SITE TYPES
// ─────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterLinks {
  organization: NavItem[];
  getInvolved: NavItem[];
  resources: NavItem[];
  legal: NavItem[];
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  logo: {
    text: string;
    subtext: string;
    icon: string;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    mapLink: string;
  };
  social: {
    facebook: string;
    instagram: string;
    twitter: string;
    youtube: string;
  };
  nav: NavItem[];
  footerLinks: FooterLinks;
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    keywords: string[];
  };
}

// ─────────────────────────────────────────────
// HOME PAGE TYPES
// ─────────────────────────────────────────────

export interface HeroStat {
  value: string;
  label: string;
}

export interface CtaButton {
  label: string;
  href: string;
  type: "primary" | "secondary" | "outline";
}

export interface ImpactStat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
  description?: string;
}

export interface ServiceCard {
  icon: string;
  title: string;
  description: string;
  color: "saffron" | "gold" | "charcoal";
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  width?: number;
  height?: number;
}

export interface Testimonial {
  text: string;
  name: string;
  location: string;
  avatar: string;
}

// ─────────────────────────────────────────────
// BLOG TYPES
// ─────────────────────────────────────────────

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  tags: string[];
}

// ─────────────────────────────────────────────
// FAQ TYPES
// ─────────────────────────────────────────────

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  label: string;
  faqs: FaqItem[];
}

// ─────────────────────────────────────────────
// PARTNER TYPES
// ─────────────────────────────────────────────

export interface Partner {
  id: number;
  name: string;
  type: string;
  description: string;
  logo: string | null;
}

// ─────────────────────────────────────────────
// CONTACT TYPES
// ─────────────────────────────────────────────

export interface Office {
  city: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required: boolean;
  options?: string[];
}
