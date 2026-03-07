// Home page specific types (referenced in HeroSection)
export interface HomeData {
  hero: {
    badge: string;
    headline: string;
    headlineAccent: string;
    subtext: string;
    cta: { label: string; href: string; type: "primary" | "secondary" }[];
    image: string;
    stats: { value: string; label: string }[];
  };
  mission: {
    badge: string;
    title: string;
    description: string;
    quote: string;
    image: string;
    values: { icon: string; title: string; desc: string }[];
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    items: { icon: string; title: string; description: string; color: string }[];
  };
  howItWorks: {
    badge: string;
    title: string;
    subtitle: string;
    steps: { number: string; title: string; description: string }[];
  };
  impact: {
    badge: string;
    title: string;
    subtitle: string;
    stats: { value: number; suffix: string; label: string; icon: string }[];
  };
  gallery: {
    badge: string;
    title: string;
    subtitle: string;
    images: { id: number; src: string; alt: string; category: string }[];
  };
  testimonials: {
    badge: string;
    title: string;
    items: { text: string; name: string; location: string; avatar: string }[];
  };
  volunteer: {
    badge: string;
    title: string;
    description: string;
    benefits: string[];
    cta: { label: string; href: string };
    image: string;
  };
  donate: {
    badge: string;
    title: string;
    description: string;
    tiers: { amount: number; label: string; desc: string }[];
    cta: { label: string; href: string };
    taxInfo: string;
  };
}
