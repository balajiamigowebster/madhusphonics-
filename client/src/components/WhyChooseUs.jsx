import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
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

const KEY_POINTS = [
  "First in Universe to introduce more than 200 techniques",
  "Unique work book introduced for easy learning",
  "No group classes",
  "Customized class timing – customized teaching methods for each and every kid",
  "Shorter course duration – faster improvement",
  "Start reading in a correct way of method without any confusion",
];

export default function WhyChooseUs({ items = [] }) {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-linen/70 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Featured Split Showcase (Poster + Exact Why Choose Us Content) */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16 lg:mb-20">
          {/* Left Colorful Poster */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl overflow-hidden bg-white p-2.5 shadow-soft border border-ink/10 max-w-md mx-auto lg:mx-0">
              <img
                src="/images/class-5.jpeg"
                alt="Madhu's Phonics & Handwriting — No.1 Phonics Class in Chennai"
                className="w-full h-auto rounded-2xl block"
              />
            </div>
          </motion.div>

          {/* Right Authentic Editorial Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-ink/10 text-xs font-bold uppercase tracking-wider text-coral">
              Why Choose Us
            </span>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              What Makes Us{" "}
              <span className="font-serifAccent italic font-semibold text-coral">
                Different
              </span>{" "}
              from Others
            </h2>

            <h3 className="font-display font-bold text-lg sm:text-xl text-indigoDeep">
              Best Result Oriented Phonics Class in Chennai
            </h3>

            <p className="text-ink/75 text-base sm:text-lg leading-relaxed">
              Unlock your child’s reading and writing potential with Chennai’s most
              effective Phonics and Handwriting program! Our structured curriculum
              is designed to build strong foundational skills in English through
              proven phonics techniques and personalized handwriting practice. With
              experienced trainers, interactive sessions, and consistent progress
              tracking, we ensure noticeable improvements in fluency, spelling, and
              legibility. Perfect for early learners and primary school children,
              our classes foster confidence, clarity, and academic excellence.
            </p>

            {/* 6 Key Checkmarked Points */}
            <ul className="space-y-3 pt-2">
              {KEY_POINTS.map((point, idx) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="flex items-start gap-3 bg-white/80 rounded-2xl px-4 py-3 border border-ink/8 shadow-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-sage shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base font-medium text-ink/90">
                    {point}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Interactive Bento Grid */}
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
