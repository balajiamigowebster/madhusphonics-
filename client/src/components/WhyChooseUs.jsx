import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Clock,
  MessageSquareHeart,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";

const ICONS = {
  techniques: Sparkles,
  "no-group": Users,
  workbooks: BookOpen,
  "custom-timing": Clock,
  "shorter-duration": Zap,
  "parent-feedback": MessageSquareHeart,
};

export default function WhyChooseUs({ items = [] }) {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-linen/70 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-ink/10 text-xs font-bold uppercase tracking-wider text-coral mb-4">
            Why Choose Us
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
            What Makes Us{" "}
            <span className="font-serifAccent italic font-semibold text-coral">
              Different
            </span>{" "}
            From Every Other Class
          </h2>
          <p className="text-ink/70 mt-4 text-base sm:text-lg leading-relaxed">
            Built since 2012 on one clear promise: every child deserves individual
            attention, confusion-free methods, and measurable progress in a shorter
            time.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-6 gap-5">
          {items.map((item, index) => {
            const Icon = ICONS[item.id] || Sparkles;
            const isLarge = item.size === "large";
            const isDark = index === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                whileHover={{ y: -6 }}
                className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  isLarge ? "md:col-span-3" : "md:col-span-3 lg:col-span-3"
                } ${
                  isDark
                    ? "bg-ink text-ivory shadow-soft"
                    : "bg-white text-ink border border-ink/8 shadow-sm hover:shadow-soft"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        isDark
                          ? "bg-saffron/20 text-saffron"
                          : index === 1
                          ? "bg-coral/15 text-coral"
                          : "bg-linen text-ink"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        isDark
                          ? "bg-white/10 text-saffron"
                          : "bg-linen text-ink/80"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3
                    className={`font-display font-bold text-xl sm:text-2xl mb-3 ${
                      isDark ? "text-white" : "text-ink"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      isDark ? "text-ivory/80" : "text-ink/70"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {index === 0 && (
                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3 text-xs font-semibold text-saffron">
                    <span>English Phonics</span>
                    <span>•</span>
                    <span>Tamil Phonics (1,000+ Learners)</span>
                    <span>•</span>
                    <span>Direct Educators</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
