import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function TestimonialsSection() {
  useEffect(() => {
    if (
      !document.querySelector(
        'script[src="https://static.elfsight.com/platform/platform.js"]'
      )
    ) {
      const script = document.createElement("script");
      script.src = "https://static.elfsight.com/platform/platform.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-linen/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-ink/10 text-xs font-bold uppercase tracking-wider text-coral mb-4">
            Google Reviews
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
            What Our{" "}
            <span className="font-serifAccent italic font-semibold text-coral">
              Parents Say
            </span>
          </h2>
          <p className="text-ink/70 mt-3 text-base sm:text-lg">
            Rated 5.0 ★ on Google by Chennai families whose children gained reading
            fluency, spelling confidence, and neat handwriting.
          </p>
        </div>

        {/* Live Elfsight Google Reviews Widget (5.0 ★ from madhusphonics.com) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-white border border-ink/8 p-4 sm:p-6 shadow-soft"
        >
          <div
            className="elfsight-app-aa5057d0-c4f9-4099-aa22-cd66d806fb4c"
            data-elfsight-app-lazy
          />
        </motion.div>
      </div>
    </section>
  );
}
