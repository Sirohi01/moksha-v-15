import type { Metadata } from "next";
import blogData from "@/content/blog.json";
import SectionHeader from "@/components/ui/SectionHeader";
import BlogCard from "@/components/ui/BlogCard";

export const metadata: Metadata = {
  title: "Blog & Awareness",
  description: "Insights on Hindu funeral traditions, volunteer stories, and awareness content from Moksha Seva.",
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(196,106,43,0.15)_0%,transparent_70%)]" />
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/12 border border-gold/25 text-gold text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            {blogData.hero.badge}
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl text-white mb-5">{blogData.hero.title}</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">{blogData.hero.subtitle}</p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category filter (visual only — connect to state for interactivity) */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {blogData.categories.map((cat) => (
              <span key={cat} className={`px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-all ${
                cat === "All"
                  ? "bg-saffron text-white"
                  : "bg-white border border-warm-mid text-text-mid hover:border-saffron/30 hover:text-saffron"
              }`}>
                {cat}
              </span>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogData.posts.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
