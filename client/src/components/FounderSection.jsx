import React from "react";
import { motion } from "framer-motion";
import { Award, Quote, Sparkles, Tv } from "lucide-react";

export default function FounderSection({ founder }) {
  if (!founder) return null;

  return (
    <section id="founder" className="py-20 lg:py-28 bg-ivory/75 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-[2.2rem] overflow-hidden border-4 border-white shadow-soft bg-linen">
              <img
                src={founder.image}
                alt={founder.name}
                className="w-full h-auto block"
              />
              <div className="bg-ink text-white px-6 py-4">
                <span className="inline-block px-3 py-1 rounded-full bg-saffron text-ink text-xs font-bold mb-1.5">
                  {founder.since}
                </span>
                <div className="font-display font-extrabold text-2xl">
                  {founder.name}
                </div>
                <div className="text-sm text-ivory/85">{founder.role}</div>
              </div>
            </div>

            {/* Floating Award Badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-soft border border-ink/10"
            >
              <div className="w-11 h-11 rounded-xl bg-saffron/20 text-marigold flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display font-bold text-ink text-sm">
                  10+ Awards Won
                </div>
                <div className="text-xs text-ink/60">
                  7,000+ Students Transformed
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Editorial Bio Column */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-linen border border-ink/10 text-xs font-bold uppercase tracking-wider text-coral">
              <Sparkles className="w-3.5 h-3.5" />
              Meet Our Founder &amp; Story
            </span>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              Direct Educators Dedicated to{" "}
              <span className="font-serifAccent italic font-semibold text-coral">
                Every Single Child
              </span>
            </h2>

            {/* Pull Quote */}
            <blockquote className="relative rounded-3xl bg-linen/90 border-l-4 border-coral p-6 text-ink">
              <Quote className="w-7 h-7 text-coral/40 mb-2" />
              <p className="font-serifAccent italic text-lg sm:text-xl leading-relaxed text-ink/90">
                “{founder.quote}”
              </p>
            </blockquote>

            <div className="space-y-4 text-ink/75 text-base leading-relaxed">
              {founder.bioParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Media Badges */}
            <div className="flex flex-wrap gap-3 pt-2">
              {founder.mediaFeatures.map((feat) => (
                <span
                  key={feat}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-ink/10 text-xs sm:text-sm font-semibold text-ink shadow-sm"
                >
                  <Tv className="w-4 h-4 text-coral" />
                  {feat}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
