import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Tv,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import AnimatedCounter from "./AnimatedCounter.jsx";

export default function Hero({ academyInfo, videos = [], onOpenBooking }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [muted, setMuted] = useState(true);
  const [autoSlide, setAutoSlide] = useState(true);

  const heroVideos = videos.slice(0, 4);
  const activeVideo = heroVideos[currentIdx] || heroVideos[0];

  useEffect(() => {
    if (!autoSlide || heroVideos.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIdx((prev) => (prev === heroVideos.length - 1 ? 0 : prev + 1));
    }, 15000);
    return () => clearInterval(timer);
  }, [autoSlide, heroVideos.length]);

  const goTo = (nextIdx) => {
    setDirection(nextIdx > currentIdx ? 1 : -1);
    setCurrentIdx(nextIdx);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIdx((prev) => (prev === 0 ? heroVideos.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrentIdx((prev) => (prev === heroVideos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="home" className="relative bg-ink">
      {/* True Full-Viewport Edge-to-Edge YouTube Slider Carousel */}
      {activeVideo && (
        <div className="relative w-full pt-[76px] sm:pt-[84px] bg-ink">
          {/* Full-width Cinematic Video Stage */}
          <div className="relative w-full h-[58vh] sm:h-[68vh] lg:h-[76vh] bg-black overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeVideo.id}
                initial={{ opacity: 0, x: direction * 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -50 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                <iframe
                  key={`${activeVideo.id}-${muted ? "muted" : "sound"}`}
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&mute=${muted ? 1 : 0}&rel=0&modestbranding=1&playsinline=1&enablejsapi=1`}
                  title={activeVideo.title}
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </motion.div>
            </AnimatePresence>

            {/* Floating Sound Pill over Video when Muted */}
            {muted && (
              <motion.button
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setMuted(false)}
                className="absolute top-4 right-4 sm:top-5 sm:right-6 z-20 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-saffron text-ink font-bold text-xs sm:text-sm shadow-2xl border-2 border-white"
              >
                <Volume2 className="w-4 h-4" />
                Tap for Sound
              </motion.button>
            )}

            {/* Floating Left / Right Carousel Arrows */}
            <button
              onClick={prevSlide}
              aria-label="Previous video"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-ink/75 hover:bg-saffron hover:text-ink text-white backdrop-blur-md border border-white/20 flex items-center justify-center shadow-xl transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next video"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-ink/75 hover:bg-saffron hover:text-ink text-white backdrop-blur-md border border-white/20 flex items-center justify-center shadow-xl transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Sleek Bottom Control & Thumbnail Strip */}
          <div className="bg-ink border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coral text-white text-xs font-bold">
                    <Tv className="w-3.5 h-3.5" />
                    *{activeVideo.badge}
                  </span>
                  <h1 className="font-display font-bold text-base sm:text-xl text-white">
                    {activeVideo.title}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    onClick={() => setMuted((m) => !m)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-ivory text-xs font-semibold transition-colors"
                  >
                    {muted ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5 text-saffron" />
                        Unmute
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-sage" />
                        Sound On
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setAutoSlide((a) => !a)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-ivory text-xs font-semibold transition-colors"
                  >
                    {autoSlide ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-saffron" />
                        Auto-Slide On
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-ivory/70" />
                        Auto-Slide Off
                      </>
                    )}
                  </button>
                  <span className="text-xs font-semibold text-ivory/60 tabular-nums px-1">
                    {currentIdx + 1} / {heroVideos.length}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onOpenBooking("English Phonics Mastery")}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-saffron text-ink font-bold text-xs sm:text-sm shadow-glowAmber"
                  >
                    Book Free Assessment
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              {/* 4-Video Clickable Thumbnail Switcher */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {heroVideos.map((vid, idx) => {
                  const isActive = idx === currentIdx;
                  return (
                    <button
                      key={vid.id}
                      onClick={() => goTo(idx)}
                      className={`group text-left rounded-xl overflow-hidden border transition-all flex items-center gap-2.5 p-2 ${
                        isActive
                          ? "bg-white/15 border-saffron shadow-md"
                          : "bg-white/5 border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <div className="relative w-20 sm:w-24 aspect-video rounded-lg overflow-hidden shrink-0 bg-black">
                        <img
                          src={`https://img.youtube.com/vi/${vid.youtubeId}/mqdefault.jpg`}
                          alt={vid.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <span
                          className={`absolute inset-0 flex items-center justify-center ${
                            isActive ? "bg-ink/20" : "bg-ink/40"
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center ${
                              isActive
                                ? "bg-saffron text-ink"
                                : "bg-white/90 text-ink"
                            }`}
                          >
                            <Play className="w-3 h-3 fill-current ml-0.5" />
                          </span>
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold text-saffron uppercase truncate">
                          {vid.badge}
                        </div>
                        <div className="text-xs font-semibold text-white line-clamp-2 leading-tight mt-0.5">
                          {vid.title}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Animated Stats Strip */}
      <div className="bg-ivory py-10 border-b border-ink/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {(academyInfo?.stats || []).map((stat, idx) => (
              <motion.div
                key={stat.id}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="rounded-2xl bg-white border border-ink/8 p-5 sm:p-6 shadow-sm hover:shadow-soft transition-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      idx === 0
                        ? "bg-saffron"
                        : idx === 1
                        ? "bg-coral"
                        : idx === 2
                        ? "bg-ink"
                        : "bg-sage"
                    }`}
                  />
                  <Users className="w-4 h-4 text-ink/25" />
                </div>
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-ink">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs sm:text-sm font-medium text-ink/65 mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
