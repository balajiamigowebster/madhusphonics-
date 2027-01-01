import React from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Youtube,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Video,
} from "lucide-react";

export default function Footer({ academyInfo }) {
  return (
    <>
      <footer className="bg-ink text-ivory pt-16 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-[54px] h-[54px] rounded-xl bg-white p-1 overflow-hidden">
                  <img
                    src="/images/logo.png"
                    alt="Madhu's Phonics Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="font-display font-extrabold text-xl">
                    Madhu’s Phonics &amp; Handwriting
                  </div>
                  <div className="text-xs text-saffron font-semibold">
                    “Shorter Duration – Sharper Kids” • Est. 2012
                  </div>
                </div>
              </div>
              <p className="text-sm text-ivory/70 leading-relaxed max-w-md">
                Founded in 2012 with the mission of helping children read, write,
                and spell without confusion in a shorter timeframe through 200+
                unique techniques and strictly NO GROUP CLASSES (3–4 kids per
                session).
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-3 pt-1">
                {academyInfo?.socials?.facebook && (
                  <a
                    href={academyInfo.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-saffron hover:text-ink flex items-center justify-center transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
                {academyInfo?.socials?.instagram && (
                  <a
                    href={academyInfo.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-coral hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {academyInfo?.socials?.youtube && (
                  <a
                    href={academyInfo.socials.youtube}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-coral hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-display font-bold text-base text-saffron">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm text-ivory/75">
                {[
                  { label: "Home", href: "#home" },
                  { label: "Why Choose Us", href: "#why-us" },
                  { label: "Programs Offered", href: "#programs" },
                  { label: "Handwriting & Workbooks", href: "#handwriting" },
                  { label: "Founder & Story", href: "#founder" },
                  { label: "Gallery & Sports Meet", href: "#gallery" },
                  { label: "TV Interviews", href: "#videos" },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-saffron transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                {academyInfo?.onlineClassLink && (
                  <li>
                    <a
                      href={academyInfo.onlineClassLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sage font-semibold hover:underline"
                    >
                      <Video className="w-3.5 h-3.5" />
                      Online Class Link
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-4 space-y-3">
              <h4 className="font-display font-bold text-base text-saffron">
                Contact Us
              </h4>
              <div className="space-y-3 text-sm text-ivory/75">
                <a
                  href={`tel:${academyInfo?.phoneRaw || "919884178494"}`}
                  className="flex items-center gap-2.5 hover:text-saffron transition-colors"
                >
                  <Phone className="w-4 h-4 text-saffron shrink-0" />
                  {academyInfo?.phone || "+91 98841 78494"}
                </a>
                <a
                  href={`mailto:${academyInfo?.email || "madhusphonics@gmail.com"}`}
                  className="flex items-center gap-2.5 hover:text-saffron transition-colors"
                >
                  <Mail className="w-4 h-4 text-coral shrink-0" />
                  {academyInfo?.email || "madhusphonics@gmail.com"}
                </a>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-sage shrink-0 mt-1" />
                  <span className="leading-relaxed">{academyInfo?.address}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/55">
            <p>
              © {new Date().getFullYear()} Madhu’s Phonics &amp; Handwriting. All
              rights reserved.
            </p>
            <p>
              Designed &amp; Developed by{" "}
              <a
                href="https://amigowebster.com"
                target="_blank"
                rel="noreferrer"
                className="text-saffron font-semibold hover:underline"
              >
                amigowebster.com
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      {academyInfo?.socials?.whatsapp && (
        <motion.a
          href={academyInfo.socials.whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-sage text-white font-bold text-sm shadow-2xl border-2 border-white"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </motion.a>
      )}
    </>
  );
}
