import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, PhoneCall, ArrowRight } from "lucide-react";

const CONFETTI = [
  { color: "#FFB703", top: "6%", left: "-22px", delay: 0 },
  { color: "#EF5B3B", top: "24%", right: "-24px", delay: 0.3 },
  { color: "#10B981", top: "55%", left: "-26px", delay: 0.6 },
  { color: "#F59E0B", bottom: "18%", right: "-22px", delay: 0.9 },
  { color: "#38BDF8", top: "12%", right: "-18px", delay: 0.45 },
];

export default function AnnouncementPopup({ onOpenBooking }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("mp_poster_popup_closed");
    if (dismissed) return;

    const timer = setTimeout(() => {
      setOpen(true);
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    sessionStorage.setItem("mp_poster_popup_closed", "1");
  };

  const handleBookNow = () => {
    handleClose();
    onOpenBooking?.("English Phonics Mastery");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.84, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 18 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[440px] w-full"
          >
            {/* Festive Floating Sparkles / Confetti Dots */}
            {CONFETTI.map((dot, idx) => (
              <motion.span
                key={idx}
                animate={{ y: [0, -10, 0], scale: [0.9, 1.25, 0.9], rotate: [0, 20, 0] }}
                transition={{
                  duration: 2.6 + idx * 0.3,
                  delay: dot.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  backgroundColor: dot.color,
                  top: dot.top,
                  bottom: dot.bottom,
                  left: dot.left,
                  right: dot.right,
                }}
                className="hidden sm:block absolute w-3.5 h-3.5 rounded-full shadow-lg pointer-events-none"
              />
            ))}

            {/* Colorful Gradient Glow Frame */}
            <div className="p-[3px] rounded-[1.75rem] bg-gradient-to-br from-saffron via-coral to-indigoDeep shadow-[0_25px_70px_-15px_rgba(245,158,11,0.55)]">
              <div className="relative rounded-[1.6rem] bg-ink overflow-hidden">
                {/* Close Button */}
                <button
                  onClick={handleClose}
                  aria-label="Close Announcement"
                  className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-ink/85 hover:bg-coral text-white border border-white/25 flex items-center justify-center shadow-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Top Ribbon Badge */}
                <div className="bg-gradient-to-r from-indigoDeep via-coral to-marigold px-4 py-2 text-center">
                  <span className="inline-flex items-center gap-1.5 text-white text-xs font-extrabold tracking-wide uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-saffron" />
                    No.1 Phonics &amp; Handwriting Institute in Chennai
                  </span>
                </div>

                {/* Full Uncropped Colorful Poster */}
                <div className="bg-ink flex items-center justify-center">
                  <img
                    src="/images/class-4.jpeg"
                    alt="Madhu's Phonics — No.1 in Chennai Best Result-Oriented Phonics & Handwriting Institute"
                    className="w-full max-h-[68vh] object-contain block"
                  />
                </div>

                {/* Bottom Interactive Action Bar */}
                <div className="p-3.5 bg-gradient-to-r from-ink via-indigoDeep to-ink border-t border-white/10 flex flex-wrap sm:flex-nowrap items-center gap-2.5">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleBookNow}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-saffron to-marigold text-ink font-extrabold text-xs sm:text-sm shadow-glowAmber"
                  >
                    Book Free Demo
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                  <a
                    href="tel:+919884178494"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/15 transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-saffron" />
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
