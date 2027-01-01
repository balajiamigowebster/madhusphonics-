import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PenTool, ZoomIn, X, ArrowRight } from "lucide-react";

export default function HandwritingShowcase({ samples = [], onOpenBooking }) {
  const [selected, setSelected] = useState(null);

  return (
    <section id="handwriting" className="py-20 lg:py-28 bg-linen/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-ink/10 text-xs font-bold uppercase tracking-wider text-coral mb-4">
              <PenTool className="w-3.5 h-3.5" />
              Handwriting Enhancement &amp; Workbooks
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
              Neat, Confident &amp;{" "}
              <span className="font-serifAccent italic font-semibold text-coral">
                Expressive Writing
              </span>
            </h2>
            <p className="text-ink/70 mt-3 text-base sm:text-lg">
              Explore our exclusive in-house phonics workbooks and real student
              handwriting progress sheets from our Chennai center.
            </p>
          </motion.div>

          <button
            onClick={() => onOpenBooking("Handwriting Enhancement")}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-ink text-ivory text-sm font-semibold self-start hover:bg-indigoDeep transition-colors"
          >
            Join Handwriting Program
            <ArrowRight className="w-4 h-4 text-saffron" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {samples.map((sample, idx) => (
            <motion.div
              key={sample.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelected(sample)}
              className="group cursor-pointer rounded-3xl bg-white border border-ink/8 overflow-hidden shadow-sm hover:shadow-soft transition-all"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-linen">
                <img
                  src={sample.image}
                  alt={sample.title}
                  className="w-full h-full object-cover object-[50%_28%] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 z-20 bg-ink/0 group-hover:bg-ink/20 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all w-11 h-11 rounded-full bg-white text-ink flex items-center justify-center shadow-soft">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-lg text-ink">
                  {sample.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink/65 mt-1">
                  {sample.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-ivory rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close Preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-ink/80 text-white flex items-center justify-center hover:bg-coral transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full max-h-[72vh] object-contain bg-ink/5"
              />
              <div className="p-5 bg-white border-t border-ink/10">
                <h4 className="font-display font-bold text-lg text-ink">
                  {selected.title}
                </h4>
                <p className="text-sm text-ink/70">{selected.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
