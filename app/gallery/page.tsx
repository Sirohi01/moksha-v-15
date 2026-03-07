import type { Metadata } from "next";
import Image from "next/image";
import galleryData from "@/content/gallery.json";
import SectionHeader from "@/components/ui/SectionHeader";
import { Play } from "lucide-react";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos and videos from Moksha Seva's field work, volunteer training, and ceremonies.",
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(196,106,43,0.15)_0%,transparent_70%)]" />
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/12 border border-gold/25 text-gold text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            {galleryData.hero.badge}
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl text-white mb-5">{galleryData.hero.title}</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">{galleryData.hero.subtitle}</p>
        </div>
      </section>

      {/* Photos */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Photos" title="Our Work in Pictures" className="mb-4" />

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {galleryData.categories.map((cat) => (
              <span key={cat} className={`px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-all ${
                cat === "All" ? "bg-saffron text-white" : "bg-white border border-warm-mid text-text-mid hover:border-saffron/30"
              }`}>
                {cat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryData.images.map((img, i) => (
              <div
                key={img.id}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                  i === 0 || i === 5 ? "md:col-span-2 h-64" : "h-48"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/40 transition-colors" />
                <div className="absolute bottom-3 left-3">
                  <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
                    {img.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos */}
      <section className="py-20 bg-cream">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Videos" title="Watch Our Story" subtitle="Documentaries, volunteer testimonials, and event recordings." className="mb-12" />
          <div className="grid md:grid-cols-2 gap-6">
            {galleryData.videos.map((video) => (
              <div key={video.id} className="relative rounded-3xl overflow-hidden group cursor-pointer shadow-lg">
                <div className="relative h-56">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-charcoal/50 group-hover:bg-charcoal/60 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-saffron/90 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                      <Play size={22} className="text-white ml-1 fill-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="bg-white px-5 py-4 border border-warm-mid border-t-0 rounded-b-3xl">
                  <h3 className="font-playfair text-lg font-semibold text-charcoal">{video.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
