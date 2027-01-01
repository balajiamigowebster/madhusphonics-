import React from "react";
import { motion } from "framer-motion";
import { Film, Youtube, ArrowUpRight, Sparkles } from "lucide-react";

const ACADEMY_VIDEOS = [
  {
    id: "promo",
    title: "Madhu’s Phonics & Handwriting — Official Academy Promo",
    badge: "Featured Promo",
    src: "/videos/ad-1.mp4",
    description:
      "Discover how Madhu’s Phonics makes reading, spelling, and handwriting joyful and confusion-free for young learners.",
    featured: true,
  },
  {
    id: "office",
    title: "Inside Our Kovilambakkam Learning Center",
    badge: "Academy Tour",
    src: "/videos/office.mp4",
    description:
      "Take a look inside our warm, focused, air-conditioned classrooms designed for 3–4 students per session.",
    featured: false,
  },
  {
    id: "school",
    title: "Guest Lecture & Interactive Student Session",
    badge: "School Workshop",
    src: "/videos/school-session.mp4",
    description:
      "Highlights from our interactive phonics guest lecture with young school learners.",
    featured: false,
  },
];

export default function VideosSection({ youtubeUrl }) {
  const featured = ACADEMY_VIDEOS[0];
  const secondary = ACADEMY_VIDEOS.slice(1);

  return (
    <section id="videos" className="py-20 lg:py-28 bg-ivory/75 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-linen border border-ink/10 text-xs font-bold uppercase tracking-wider text-coral mb-4">
              <Film className="w-3.5 h-3.5" />
              Academy Showcase Videos
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
              Watch Our{" "}
              <span className="font-serifAccent italic font-semibold text-coral">
                Academy in Action
              </span>
            </h2>
            <p className="text-ink/70 mt-3 text-base sm:text-lg">
              Explore our official academy film, classroom tour, and live student
              sessions straight from Madhu’s Phonics Chennai.
            </p>
          </div>

          {youtubeUrl && (
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-coral text-white text-sm font-semibold self-start shadow-glowCoral hover:opacity-95 transition-opacity"
            >
              <Youtube className="w-4 h-4" />
              Visit YouTube Channel
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Main Featured Academy Promo Video (from old site) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl bg-white border border-ink/10 overflow-hidden shadow-soft mb-8"
        >
          <div className="bg-black aspect-video w-full">
            <video
              src={featured.src}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          </div>
          <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-saffron/25 text-ink text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-coral" />
                {featured.badge}
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-ink">
                {featured.title}
              </h3>
              <p className="text-sm text-ink/70 mt-1 max-w-2xl">
                {featured.description}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Secondary Academy Videos (Center Tour & School Workshop) */}
        <div className="grid md:grid-cols-2 gap-6">
          {secondary.map((vid, idx) => (
            <motion.div
              key={vid.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-3xl bg-white border border-ink/8 overflow-hidden shadow-sm hover:shadow-soft transition-shadow"
            >
              <div className="aspect-video bg-black">
                <video
                  src={vid.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain bg-black"
                />
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 rounded-full bg-linen text-ink text-xs font-bold mb-2.5">
                  {vid.badge}
                </span>
                <h3 className="font-display font-bold text-lg sm:text-xl text-ink">
                  {vid.title}
                </h3>
                <p className="text-sm text-ink/70 mt-1.5 leading-relaxed">
                  {vid.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
