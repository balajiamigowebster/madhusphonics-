import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

const GALLERY_TABS = ["All", "Classroom", "Awards", "Sports Meet", "Handwriting", "Events"];

export default function GallerySection({ items = [] }) {
  const [activeTab, setActiveTab] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered =
    activeTab === "All"
      ? items
      : items.filter((item) => item.category === activeTab);

  const visibleItems = showAll ? filtered : filtered.slice(0, 8);

  const openLightbox = (idx) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const prevPhoto = () =>
    setLightboxIdx((i) => (i === 0 ? filtered.length - 1 : i - 1));
  const nextPhoto = () =>
    setLightboxIdx((i) => (i === filtered.length - 1 ? 0 : i + 1));

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-linen/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-ink/10 text-xs font-bold uppercase tracking-wider text-coral mb-4">
              <Camera className="w-3.5 h-3.5" />
              Life at Madhu’s Phonics
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
              Moments of{" "}
              <span className="font-serifAccent italic font-semibold text-coral">
                Joy &amp; Achievement
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-ink/8 self-start shadow-sm">
            {GALLERY_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setShowAll(false);
                  }}
                  className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    active ? "text-ivory" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="galleryFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-ink"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Natural-Ratio Masonry Grid — zero cropping on portrait or landscape photos */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
          {visibleItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.35 }}
              whileHover={{ y: -4 }}
              onClick={() => openLightbox(idx)}
              className="break-inside-avoid group cursor-pointer relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-ink/8 shadow-sm hover:shadow-soft"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-auto block group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                <div className="self-end w-9 h-9 rounded-full bg-white/90 text-ink flex items-center justify-center">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <div className="text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-saffron">
                    {item.category}
                  </span>
                  <div className="font-display font-bold text-sm leading-snug">
                    {item.title}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length > 8 && (
          <div className="text-center mt-10">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowAll((v) => !v)}
              className="px-6 py-3 rounded-2xl bg-white border border-ink/15 text-ink font-semibold text-sm shadow-sm hover:bg-ink hover:text-ivory transition-colors"
            >
              {showAll
                ? "Show Fewer Photos"
                : `Load All ${filtered.length} Photos`}
            </motion.button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && filtered[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={filtered[lightboxIdx].id}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-ivory rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={closeLightbox}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-ink/80 text-white flex items-center justify-center hover:bg-coral transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={filtered[lightboxIdx].image}
                alt={filtered[lightboxIdx].title}
                className="w-full max-h-[75vh] object-contain bg-ink/5"
              />
              <div className="p-4 sm:p-5 bg-white flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-coral">
                    {filtered[lightboxIdx].category}
                  </span>
                  <h4 className="font-display font-bold text-ink text-base sm:text-lg">
                    {filtered[lightboxIdx].title}
                  </h4>
                </div>
                <span className="text-xs font-semibold text-ink/50">
                  {lightboxIdx + 1} / {filtered.length}
                </span>
              </div>
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
