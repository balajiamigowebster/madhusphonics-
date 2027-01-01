import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Sparkles, Wand2 } from "lucide-react";

const WORD_DEMOS = [
  {
    id: "ship",
    word: "ship",
    parts: [
      { letters: "sh", hint: "Digraph sound" },
      { letters: "i", hint: "Short vowel" },
      { letters: "p", hint: "End consonant" },
    ],
    rule: "Digraph Rule: 's' + 'h' blend into one smooth /sh/ sound!",
  },
  {
    id: "train",
    word: "train",
    parts: [
      { letters: "tr", hint: "Consonant blend" },
      { letters: "ai", hint: "Long A vowel team" },
      { letters: "n", hint: "End sound" },
    ],
    rule: "Vowel Team Rule: When 'a' and 'i' walk together, 'a' says its name!",
  },
  {
    id: "bright",
    word: "bright",
    parts: [
      { letters: "br", hint: "Initial blend" },
      { letters: "igh", hint: "Long I trigraph" },
      { letters: "t", hint: "Final consonant" },
    ],
    rule: "Trigraph Rule: 'igh' makes one crisp long /ī/ sound — no guessing!",
  },
  {
    id: "phone",
    word: "phone",
    parts: [
      { letters: "ph", hint: "/f/ digraph" },
      { letters: "o_e", hint: "Magic-E long O" },
      { letters: "n", hint: "Middle consonant" },
    ],
    rule: "Magic-E & Greek 'ph': Kids decode complex spelling patterns effortlessly!",
  },
];

export default function InteractivePhonicsLab() {
  const [selected, setSelected] = useState(WORD_DEMOS[0]);
  const [activeIdx, setActiveIdx] = useState(null);
  const [blended, setBlended] = useState(false);

  const speak = (text) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-IN";
      utter.rate = 0.85;
      window.speechSynthesis.speak(utter);
    }
  };

  const handleBlend = () => {
    setBlended(true);
    speak(selected.word);
    setTimeout(() => setBlended(false), 1400);
  };

  return (
    <section className="py-16 lg:py-24 bg-ink text-ivory relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-saffron/15 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-96 h-96 bg-coral/15 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Explanation */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-saffron text-xs font-bold uppercase tracking-wider">
              <Wand2 className="w-3.5 h-3.5" />
              Interactive Taste of Our 200+ Techniques
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
              Experience How Kids{" "}
              <span className="font-serifAccent italic text-saffron font-semibold">
                Decode Words
              </span>{" "}
              Without Confusion
            </h2>
            <p className="text-ivory/75 text-sm sm:text-base leading-relaxed">
              Instead of rote memorization, children learn structured sound patterns.
              Tap any word below, click its phonetic tiles, and hit{" "}
              <strong className="text-white">Blend &amp; Listen</strong>!
            </p>

            {/* Word selector pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {WORD_DEMOS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelected(item);
                    setActiveIdx(null);
                    setBlended(false);
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    selected.id === item.id
                      ? "bg-saffron text-ink shadow-glowAmber"
                      : "bg-white/10 text-ivory hover:bg-white/15"
                  }`}
                >
                  {item.word}
                </button>
              ))}
            </div>
          </div>

          {/* Right Interactive Stage */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white/8 backdrop-blur-xl border border-white/15 p-6 sm:p-8 shadow-soft">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-ivory/60">
                  Tap each sound tile
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-saffron">
                  <Sparkles className="w-3.5 h-3.5" />
                  Sound-First Method
                </span>
              </div>

              {/* Phoneme Tiles */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 my-6"
                >
                  {selected.parts.map((part, idx) => (
                    <React.Fragment key={part.letters + idx}>
                      <motion.button
                        whileHover={{ scale: 1.07, y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        animate={
                          blended
                            ? { scale: [1, 1.12, 1], backgroundColor: "#FFB703", color: "#171A3B" }
                            : {}
                        }
                        onClick={() => {
                          setActiveIdx(idx);
                          speak(part.letters.replace("_", ""));
                        }}
                        className={`min-w-[88px] sm:min-w-[110px] px-5 py-4 rounded-2xl border transition-all text-center ${
                          activeIdx === idx
                            ? "bg-coral text-white border-coral shadow-glowCoral"
                            : "bg-white/10 text-white border-white/20 hover:border-saffron"
                        }`}
                      >
                        <div className="font-display font-extrabold text-3xl sm:text-4xl">
                          {part.letters}
                        </div>
                        <div className="text-[11px] opacity-80 mt-1 font-medium">
                          {part.hint}
                        </div>
                      </motion.button>
                      {idx < selected.parts.length - 1 && (
                        <span className="text-saffron font-bold text-2xl">+</span>
                      )}
                    </React.Fragment>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Result Bar */}
              <div className="mt-6 rounded-2xl bg-ink/60 border border-white/10 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <div className="text-xs text-saffron font-semibold uppercase tracking-wide">
                    Phonics Rule
                  </div>
                  <div className="text-sm text-ivory/90 mt-0.5">{selected.rule}</div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleBlend}
                  className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-saffron text-ink font-bold text-sm shadow-glowAmber"
                >
                  <Volume2 className="w-4 h-4" />
                  Blend “{selected.word}”
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
