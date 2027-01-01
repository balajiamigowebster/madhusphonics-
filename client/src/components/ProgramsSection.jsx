import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock, Users, ZoomIn, X } from "lucide-react";

const CATEGORIES = ["All", "Core", "Writing", "Maths", "Creative"];

export default function ProgramsSection({ programs = [], onOpenBooking }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [previewProgram, setPreviewProgram] = useState(null);

  const filtered =
    activeCategory === "All"
      ? programs
      : programs.filter((p) => p.category === activeCategory);

  return (
    <section id="programs" className="py-20 lg:py-28 bg-ivory/75 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-linen border border-ink/10 text-xs font-bold uppercase tracking-wider text-coral mb-4">
              What We Do
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
              Programs Designed for{" "}
              <span className="font-serifAccent italic font-semibold text-coral">
                Real Results
              </span>
            </h2>
            <p className="text-ink/70 mt-3 text-base sm:text-lg">
              Structured, fast-track learning paths tailored to each child’s pace —
              available offline in Kovilambakkam, Chennai and online worldwide.
            </p>
          </motion.div>

          {/* Animated Filter Tabs */}
          <div className="flex flex-wrap gap-2 bg-linen p-1.5 rounded-2xl border border-ink/8 self-start">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    isActive ? "text-ivory" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="programFilterPill"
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

        {/* Programs Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((program) => (
              <motion.article
                layout
                key={program.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -6 }}
                className="group rounded-3xl bg-white border border-ink/8 overflow-hidden shadow-sm hover:shadow-soft transition-all flex flex-col"
              >
                {/* Full-bleed Portrait Rectangle (4:5 matches posters & portrait photos cleanly) */}
                <div
                  onClick={() => setPreviewProgram(program)}
                  className="relative aspect-[4/5] w-full overflow-hidden bg-linen cursor-pointer"
                >
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 right-3 z-20 w-9 h-9 rounded-full bg-ink/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Badges cleanly placed in body — never covering photo */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-linen text-ink text-xs font-bold">
                      {program.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-ink text-saffron text-xs font-semibold">
                      {program.ageGroup}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-medium text-ink/60 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-coral" />
                      {program.duration}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-sage" />
                      {program.mode}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-ink mb-2 group-hover:text-coral transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-sm text-ink/70 leading-relaxed mb-4">
                    {program.summary}
                  </p>

                  <ul className="space-y-2 mb-6 flex-1">
                    {program.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs sm:text-sm text-ink/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => onOpenBooking(program.title)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-linen text-ink font-semibold text-sm group-hover:bg-ink group-hover:text-ivory transition-colors"
                  >
                    Enquire for This Program
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-size Poster Lightbox */}
      <AnimatePresence>
        {previewProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProgram(null)}
            className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-ivory rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setPreviewProgram(null)}
                aria-label="Close Preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-ink/80 text-white flex items-center justify-center hover:bg-coral transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={previewProgram.image}
                alt={previewProgram.title}
                className="w-full max-h-[80vh] object-contain bg-linen"
              />
              <div className="p-4 bg-white border-t border-ink/10 flex items-center justify-between">
                <h4 className="font-display font-bold text-ink">
                  {previewProgram.title}
                </h4>
                <button
                  onClick={() => {
                    const title = previewProgram.title;
                    setPreviewProgram(null);
                    onOpenBooking(title);
                  }}
                  className="px-4 py-2 rounded-xl bg-ink text-ivory text-xs font-semibold"
                >
                  Enquire Now
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
