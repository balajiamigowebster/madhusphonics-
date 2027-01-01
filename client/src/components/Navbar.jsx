import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Video, PhoneCall, Sparkles } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Why Us", href: "#why-us" },
  { label: "Programs", href: "#programs" },
  { label: "Handwriting", href: "#handwriting" },
  { label: "Founder", href: "#founder" },
  { label: "Gallery", href: "#gallery" },
  { label: "Videos", href: "#videos" },
  { label: "Blogs", href: "#blogs" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ academyInfo, onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 transition-all duration-300">
      <div className="mx-auto max-w-[1360px] px-3 sm:px-5 pt-3 transition-all duration-300">
        <nav
          className={`flex items-center justify-between gap-3 rounded-2xl px-3.5 sm:px-5 py-2 transition-all duration-300 ${
            scrolled
              ? "glass-nav shadow-soft border border-ink/10"
              : "bg-ivory/80 backdrop-blur-md border border-ink/5"
          }`}
        >
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative w-[50px] h-[50px] rounded-xl overflow-hidden bg-white shadow-sm ring-1 ring-ink/10 p-0.5 group-hover:scale-105 transition-transform shrink-0">
              <img
                src="/images/logo.png"
                alt="Madhu's Phonics Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <div className="font-display font-bold text-base text-ink tracking-tight whitespace-nowrap">
                Madhu’s Phonics
              </div>
              <div className="text-[11px] font-medium text-coral tracking-wide whitespace-nowrap">
                Est. 2012 • Chennai
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2.5 py-1.5 text-[13px] font-medium text-ink/80 hover:text-ink rounded-xl hover:bg-ink/5 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            {academyInfo?.onlineClassLink && (
              <a
                href={academyInfo.onlineClassLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-ink/15 text-ink hover:bg-ink hover:text-ivory transition-colors whitespace-nowrap"
              >
                <Video className="w-3.5 h-3.5 text-sage shrink-0" />
                Online Class
              </a>
            )}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenBooking("English Phonics Mastery")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-ink text-ivory text-xs font-semibold shadow-soft hover:bg-indigoDeep transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-saffron shrink-0" />
              Book Free Demo
            </motion.button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="xl:hidden p-2 rounded-xl text-ink hover:bg-ink/5 transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden mx-4 mt-2 rounded-2xl bg-ivory/95 backdrop-blur-xl border border-ink/10 shadow-soft p-4"
          >
            <div className="grid grid-cols-2 gap-1.5 mb-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-ink/85 hover:bg-linen transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-ink/10">
              <a
                href={academyInfo?.onlineClassLink || "https://meet.google.com/wgq-nhra-ktu"}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-ink/15 text-sm font-semibold text-ink"
              >
                <Video className="w-4 h-4 text-sage" />
                Join Online Class
              </a>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking("English Phonics Mastery");
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-ink text-ivory text-sm font-semibold"
              >
                <PhoneCall className="w-4 h-4 text-saffron" />
                Book Free Demo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
