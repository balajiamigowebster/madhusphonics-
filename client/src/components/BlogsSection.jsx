import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  Clock,
  MapPin,
  Search,
  Share2,
  X,
} from "lucide-react";

const CATEGORIES = ["All", "Phonics", "Handwriting", "Grammar"];

export default function BlogsSection({
  blogs = [],
  initialSlug = null,
  onOpenBooking,
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [activePost, setActivePost] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [copied, setCopied] = useState(false);

  // Open direct blog URL (/blog/:slug or /:slug) automatically on load
  useEffect(() => {
    if (initialSlug && blogs.length) {
      const found = blogs.find((b) => b.slug === initialSlug);
      if (found) setActivePost(found);
    }
  }, [initialSlug, blogs]);

  // Keep browser URL & document title synced for SEO & shareability
  const openPost = (post) => {
    setActivePost(post);
    setOpenFaq(0);
    if (typeof window !== "undefined") {
      window.history.pushState({ blogSlug: post.slug }, "", `/blog/${post.slug}`);
      document.title = post.metaTitle || `${post.title} | Madhu's Phonics`;
    }
  };

  const closePost = () => {
    setActivePost(null);
    if (typeof window !== "undefined") {
      window.history.pushState({}, "", "/#blogs");
      document.title =
        "Madhu's Phonics & Handwriting | No.1 Phonics Class in Chennai";
    }
  };

  // Support browser back button
  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname.replace(/^\/+|\/+$/g, "");
      const slug = path.startsWith("blog/") ? path.slice(5) : path;
      const found = blogs.find((b) => b.slug === slug);
      setActivePost(found || null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [blogs]);

  const filtered = useMemo(() => {
    return blogs.filter((post) => {
      const matchesCat =
        activeCategory === "All" || post.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.area.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [blogs, activeCategory, query]);

  const visibleBlogs = showAll ? filtered : filtered.slice(0, 6);

  const relatedPosts = useMemo(() => {
    if (!activePost) return [];
    return blogs
      .filter((b) => b.slug !== activePost.slug)
      .sort((a, b) =>
        a.category === activePost.category ? -1 : b.category === activePost.category ? 1 : 0
      )
      .slice(0, 3);
  }, [activePost, blogs]);

  const handleShare = () => {
    if (!activePost) return;
    const url = `${window.location.origin}/blog/${activePost.slug}`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!blogs.length) return null;

  return (
    <section id="blogs" className="py-20 lg:py-28 bg-ivory/75 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-linen border border-ink/10 text-xs font-bold uppercase tracking-wider text-coral mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              Parent Guides &amp; Chennai Local Resources
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
              Phonics, Handwriting &amp;{" "}
              <span className="font-serifAccent italic font-semibold text-coral">
                Grammar Blogs
              </span>
            </h2>
            <p className="text-ink/70 mt-3 text-base sm:text-lg">
              Expert learning guides for parents across Kovilambakkam, Medavakkam,
              Madipakkam, Pallikaranai, S. Kolathur &amp; Nanmangalam.
            </p>
          </div>

          {/* Search + Category Filters */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative">
              <Search className="w-4 h-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search area or topic..."
                className="w-full sm:w-56 pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-ink/12 text-sm focus:outline-none focus:border-ink"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 bg-linen p-1.5 rounded-2xl border border-ink/8">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCategory(cat);
                      setShowAll(false);
                    }}
                    className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                      isActive ? "text-ivory" : "text-ink/70 hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="blogFilterPill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-ink"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleBlogs.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
              whileHover={{ y: -5 }}
              className="group rounded-3xl bg-white border border-ink/8 overflow-hidden shadow-sm hover:shadow-soft transition-all flex flex-col"
            >
              <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  openPost(post);
                }}
                className="block relative aspect-[4/3] w-full overflow-hidden bg-linen"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </a>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-linen text-ink">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-saffron/20 text-ink">
                    <MapPin className="w-3 h-3 text-coral" />
                    {post.area}
                  </span>
                  <span className="inline-flex items-center gap-1 text-ink/55 ml-auto">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-ink group-hover:text-coral transition-colors leading-snug mb-2">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openPost(post);
                    }}
                  >
                    {post.title}
                  </a>
                </h3>

                <p className="text-sm text-ink/70 leading-relaxed mb-5 flex-1 line-clamp-3">
                  {post.excerpt}
                </p>

                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    openPost(post);
                  }}
                  className="inline-flex items-center gap-2 text-sm font-bold text-ink group-hover:text-coral transition-colors"
                >
                  Read Full Guide
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {filtered.length > 6 && (
          <div className="text-center mt-10">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowAll((v) => !v)}
              className="px-6 py-3 rounded-2xl bg-ink text-ivory font-semibold text-sm shadow-soft hover:bg-indigoDeep transition-colors"
            >
              {showAll
                ? "Show Fewer Articles"
                : `View All ${filtered.length} Chennai Learning Guides`}
            </motion.button>
          </div>
        )}
      </div>

      {/* Full SEO Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePost}
            className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-md overflow-y-auto p-3 sm:p-6 flex justify-center items-start"
          >
            <motion.article
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-ivory rounded-3xl overflow-hidden shadow-2xl border border-ink/10 my-4"
            >
              {/* Top Sticky Reader Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-8 py-4 bg-ivory/95 backdrop-blur-md border-b border-ink/10">
                <div className="flex items-center gap-2 text-xs font-bold text-ink/70 truncate">
                  <span className="px-2.5 py-1 rounded-full bg-linen text-coral">
                    {activePost.category}
                  </span>
                  <span className="hidden sm:inline">•</span>
                  <span className="hidden sm:inline truncate">
                    {activePost.area}, Chennai
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleShare}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-ink/12 text-xs font-semibold text-ink hover:bg-linen transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5 text-coral" />
                    {copied ? "Link Copied!" : "Share"}
                  </button>
                  <button
                    onClick={closePost}
                    aria-label="Close Article"
                    className="w-9 h-9 rounded-full bg-ink text-white flex items-center justify-center hover:bg-coral transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Hero Image */}
              <div className="w-full max-h-[440px] bg-linen overflow-hidden flex items-center justify-center">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full max-h-[440px] object-contain bg-ink/5"
                />
              </div>

              {/* Article Body */}
              <div className="p-6 sm:p-10 space-y-6">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-ink/60">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-coral" />
                    Updated {activePost.modified}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sage" />
                    {activePost.readTime}
                  </span>
                  <span>•</span>
                  <span>By Madhu’s Phonics Direct Educators</span>
                </div>

                <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-ink leading-tight">
                  {activePost.title}
                </h1>

                <div
                  className="prose prose-slate max-w-none text-ink/80 leading-relaxed space-y-4 [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:text-ink [&_h2]:mt-6 [&_h3]:font-display [&_h3]:font-bold [&_h3]:text-xl [&_h3]:text-ink [&_h3]:mt-5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-2 [&_a]:text-coral [&_a]:font-semibold [&_a]:underline [&_strong]:text-ink"
                  dangerouslySetInnerHTML={{ __html: activePost.contentHtml }}
                />

                {/* SEO FAQ Accordion */}
                {activePost.faqs?.length > 0 && (
                  <div className="pt-6 border-t border-ink/10 space-y-3">
                    <h2 className="font-display font-bold text-xl text-ink">
                      Frequently Asked Questions
                    </h2>
                    {activePost.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-white border border-ink/10 overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-display font-bold text-sm sm:text-base text-ink"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              openFaq === idx ? "rotate-180 text-coral" : ""
                            }`}
                          />
                        </button>
                        {openFaq === idx && (
                          <div className="px-5 pb-4 text-sm text-ink/75 leading-relaxed">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Conversion CTA Banner */}
                <div className="rounded-3xl bg-ink text-ivory p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-saffron mb-1">
                      Strictly NO GROUP CLASSES • 3–4 Kids / Session
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl">
                      Ready to see faster results for your child in {activePost.area}?
                    </h3>
                  </div>
                  <button
                    onClick={() => {
                      const prog =
                        activePost.category === "Handwriting"
                          ? "Handwriting Enhancement"
                          : activePost.category === "Grammar"
                          ? "Grammar & Spell Bee Prep"
                          : "English Phonics Mastery";
                      closePost();
                      onOpenBooking(prog);
                    }}
                    className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-saffron text-ink font-bold text-sm shadow-glowAmber"
                  >
                    Book Free Assessment
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Internal SEO Links: Related Local Guides */}
                {relatedPosts.length > 0 && (
                  <div className="pt-6 border-t border-ink/10">
                    <h3 className="font-display font-bold text-lg text-ink mb-4">
                      Related Learning Guides in Chennai
                    </h3>
                    <div className="grid sm:grid-cols-3 gap-4">
                      {relatedPosts.map((rel) => (
                        <a
                          key={rel.slug}
                          href={`/blog/${rel.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            openPost(rel);
                          }}
                          className="rounded-2xl bg-white border border-ink/10 p-4 hover:border-coral transition-colors block"
                        >
                          <span className="text-[11px] font-bold text-coral uppercase">
                            {rel.category} • {rel.area}
                          </span>
                          <div className="font-display font-bold text-sm text-ink mt-1 leading-snug">
                            {rel.title}
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
