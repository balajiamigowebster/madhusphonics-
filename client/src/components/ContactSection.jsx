import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  MessageCircle,
  Clock,
} from "lucide-react";

export default function ContactSection({ academyInfo, programs = [] }) {
  const [form, setForm] = useState({
    parentName: "",
    childName: "",
    childAge: "",
    phone: "",
    email: "",
    program: "English Phonics Mastery",
    mode: "Offline (Kovilambakkam, Chennai)",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${apiBase}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const ct = res.headers.get("content-type") || "";
      if (!res.ok || !ct.includes("application/json")) {
        throw new Error("STATIC_FALLBACK");
      }
      const data = await res.json();
      setResult(data);
    } catch {
      const bookingId = `MP-${Date.now().toString().slice(-6)}`;
      const waText = encodeURIComponent(
        `Hello Madhu's Phonics! Enquiry (${bookingId}):\nParent: ${form.parentName}\nPhone: ${form.phone}\nChild: ${form.childName || "-"} (${form.childAge || "-"})\nProgram: ${form.program}\nMode: ${form.mode}\nMessage: ${form.message || "-"}`
      );
      setResult({
        bookingId,
        message:
          "Your enquiry is ready! Tap below to send directly via WhatsApp to Madhu Mam's team.",
        whatsappUrl: `https://wa.me/919884178494?text=${waText}`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-ivory/75 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-linen border border-ink/10 text-xs font-bold uppercase tracking-wider text-coral mb-4">
            Get In Touch
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
            Book a{" "}
            <span className="font-serifAccent italic font-semibold text-coral">
              Free Assessment
            </span>{" "}
            for Your Child
          </h2>
          <p className="text-ink/70 mt-3 text-base sm:text-lg">
            Visit our Kovilambakkam, Chennai center or connect with us for Online
            Classes. We customize timings and teaching methods for every child.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Contact Cards + Map */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-ink text-ivory p-7 space-y-5 shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-saffron/20 text-saffron flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-ivory/60 font-semibold uppercase">
                    Call / WhatsApp
                  </div>
                  <a
                    href={`tel:${academyInfo?.phoneRaw || "919884178494"}`}
                    className="font-display font-bold text-lg hover:text-saffron transition-colors"
                  >
                    {academyInfo?.phone || "+91 98841 78494"}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-coral/20 text-coral flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-ivory/60 font-semibold uppercase">
                    Email Us
                  </div>
                  <a
                    href={`mailto:${academyInfo?.email || "madhusphonics@gmail.com"}`}
                    className="font-display font-bold text-base hover:text-saffron transition-colors break-all"
                  >
                    {academyInfo?.email || "madhusphonics@gmail.com"}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-sage/20 text-sage flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-ivory/60 font-semibold uppercase">
                    Chennai Center Address
                  </div>
                  <p className="text-sm text-ivory/85 leading-relaxed mt-0.5">
                    {academyInfo?.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-white/10 text-saffron flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-ivory/60 font-semibold uppercase">
                    Class Timings
                  </div>
                  <p className="text-sm text-ivory/85 mt-0.5">
                    Customized flexible batches (3–4 kids max) • Offline &amp; Online
                  </p>
                </div>
              </div>

              <a
                href={academyInfo?.socials?.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-sage text-white font-bold text-sm hover:opacity-95 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" />
                Chat Instantly on WhatsApp
              </a>
            </div>

            {/* Embedded Map */}
            <div className="rounded-3xl overflow-hidden border border-ink/10 shadow-sm h-64 bg-linen">
              <iframe
                title="Madhu's Phonics Location Map"
                src={academyInfo?.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 rounded-3xl bg-white border border-ink/10 p-7 sm:p-10 shadow-soft"
          >
            {result ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-sage/15 text-sage flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-display font-extrabold text-2xl text-ink">
                  Enquiry Confirmed!
                </h3>
                <p className="text-sm sm:text-base text-ink/75 max-w-md mx-auto">
                  {result.message}
                </p>
                <div className="inline-block px-4 py-2 rounded-xl bg-linen text-xs font-bold text-ink">
                  Reference ID: {result.bookingId}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {result.whatsappUrl && (
                    <a
                      href={result.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-sage text-white text-sm font-bold"
                    >
                      Send via WhatsApp
                    </a>
                  )}
                  <button
                    onClick={() => setResult(null)}
                    className="px-5 py-2.5 rounded-xl bg-ink text-ivory text-sm font-semibold"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-ink/80 mb-1.5">
                      Parent / Guardian Name *
                    </label>
                    <input
                      required
                      value={form.parentName}
                      onChange={(e) =>
                        setForm({ ...form, parentName: e.target.value })
                      }
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-ink/12 text-sm focus:outline-none focus:border-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink/80 mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-ink/12 text-sm focus:outline-none focus:border-ink"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-ink/80 mb-1.5">
                      Child’s Name
                    </label>
                    <input
                      value={form.childName}
                      onChange={(e) =>
                        setForm({ ...form, childName: e.target.value })
                      }
                      placeholder="Child's name"
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-ink/12 text-sm focus:outline-none focus:border-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink/80 mb-1.5">
                      Child’s Age / Grade
                    </label>
                    <input
                      value={form.childAge}
                      onChange={(e) =>
                        setForm({ ...form, childAge: e.target.value })
                      }
                      placeholder="e.g. 6 yrs / Grade 1"
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-ink/12 text-sm focus:outline-none focus:border-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink/80 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-ink/12 text-sm focus:outline-none focus:border-ink"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-ink/80 mb-1.5">
                      Program Interested In
                    </label>
                    <select
                      value={form.program}
                      onChange={(e) =>
                        setForm({ ...form, program: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-ink/12 text-sm focus:outline-none focus:border-ink"
                    >
                      {programs.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink/80 mb-1.5">
                      Preferred Mode
                    </label>
                    <select
                      value={form.mode}
                      onChange={(e) => setForm({ ...form, mode: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-ink/12 text-sm focus:outline-none focus:border-ink"
                    >
                      <option>Offline (Kovilambakkam, Chennai)</option>
                      <option>Online Live Session</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink/80 mb-1.5">
                    Message / Specific Learning Goals
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your child's current reading, spelling, or handwriting challenges..."
                    className="w-full px-4 py-3 rounded-xl bg-ivory border border-ink/12 text-sm focus:outline-none focus:border-ink resize-none"
                  />
                </div>

                {error && (
                  <div className="text-xs font-semibold text-coral">{error}</div>
                )}

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-ink text-ivory font-bold text-sm sm:text-base shadow-soft hover:bg-indigoDeep disabled:opacity-60 transition-colors"
                >
                  <Send className="w-4 h-4 text-saffron" />
                  {submitting ? "Sending Enquiry..." : "Book Free Assessment"}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
