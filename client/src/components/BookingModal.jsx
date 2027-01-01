import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, CheckCircle2, Send } from "lucide-react";

export default function BookingModal({
  open,
  defaultProgram,
  programs = [],
  onClose,
}) {
  const [form, setForm] = useState({
    parentName: "",
    childName: "",
    childAge: "",
    phone: "",
    program: defaultProgram || "English Phonics Mastery",
    mode: "Offline (Kovilambakkam, Chennai)",
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (defaultProgram) {
      setForm((prev) => ({ ...prev, program: defaultProgram }));
    }
  }, [defaultProgram]);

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
        `Hello Madhu's Phonics! Free Assessment Request (${bookingId}):\nParent: ${form.parentName}\nPhone: ${form.phone}\nChild: ${form.childName || "-"} (${form.childAge || "-"})\nProgram: ${form.program}\nMode: ${form.mode}`
      );
      setResult({
        bookingId,
        message:
          "Your assessment request is ready! Tap below to confirm instantly on WhatsApp with Madhu Mam's team.",
        whatsappUrl: `https://wa.me/919884178494?text=${waText}`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setResult(null);
    setError("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-50 bg-ink/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-ivory p-6 sm:p-8 shadow-2xl border border-ink/10 relative"
          >
            <button
              onClick={resetAndClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-linen text-ink flex items-center justify-center hover:bg-coral hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {result ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-sage/15 text-sage flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-display font-extrabold text-2xl text-ink">
                  Demo Assessment Booked!
                </h3>
                <p className="text-sm text-ink/75">{result.message}</p>
                <div className="inline-block px-4 py-2 rounded-xl bg-linen text-xs font-bold text-ink">
                  Booking Ref: {result.bookingId}
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
                  {result.whatsappUrl && (
                    <a
                      href={result.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-sage text-white text-sm font-bold"
                    >
                      Send on WhatsApp
                    </a>
                  )}
                  <button
                    onClick={resetAndClose}
                    className="px-6 py-2.5 rounded-xl bg-ink text-ivory text-sm font-semibold"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-saffron/25 text-ink text-xs font-bold mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-coral" />
                    No Group Classes • 3–4 Kids Max
                  </span>
                  <h3 className="font-display font-extrabold text-2xl text-ink">
                    Book a Free Assessment
                  </h3>
                  <p className="text-xs sm:text-sm text-ink/65 mt-1">
                    Leave your details and Madhu Mam’s team will call to schedule a
                    customized session.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-ink/80 mb-1">
                      Parent Name *
                    </label>
                    <input
                      required
                      value={form.parentName}
                      onChange={(e) =>
                        setForm({ ...form, parentName: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-ink/15 text-sm focus:outline-none focus:border-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink/80 mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-ink/15 text-sm focus:outline-none focus:border-ink"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-ink/80 mb-1">
                      Child’s Name
                    </label>
                    <input
                      value={form.childName}
                      onChange={(e) =>
                        setForm({ ...form, childName: e.target.value })
                      }
                      placeholder="Child's name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-ink/15 text-sm focus:outline-none focus:border-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink/80 mb-1">
                      Age / Grade
                    </label>
                    <input
                      value={form.childAge}
                      onChange={(e) =>
                        setForm({ ...form, childAge: e.target.value })
                      }
                      placeholder="e.g. 7 yrs / Grade 2"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-ink/15 text-sm focus:outline-none focus:border-ink"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink/80 mb-1">
                    Select Program
                  </label>
                  <select
                    value={form.program}
                    onChange={(e) => setForm({ ...form, program: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-ink/15 text-sm focus:outline-none focus:border-ink"
                  >
                    {programs.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink/80 mb-1">
                    Preferred Mode
                  </label>
                  <select
                    value={form.mode}
                    onChange={(e) => setForm({ ...form, mode: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-ink/15 text-sm focus:outline-none focus:border-ink"
                  >
                    <option>Offline (Kovilambakkam, Chennai)</option>
                    <option>Online Live Session</option>
                  </select>
                </div>

                {error && (
                  <div className="text-xs font-semibold text-coral">{error}</div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-ink text-ivory font-bold text-sm hover:bg-indigoDeep disabled:opacity-60 transition-colors"
                >
                  <Send className="w-4 h-4 text-saffron" />
                  {submitting ? "Booking..." : "Confirm Free Assessment"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
