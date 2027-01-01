import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ScrollProgress from "./components/ScrollProgress.jsx";
import FloatingAcademyBackdrop from "./components/FloatingAcademyBackdrop.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import MarqueeTicker from "./components/MarqueeTicker.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import ProgramsSection from "./components/ProgramsSection.jsx";
import InteractivePhonicsLab from "./components/InteractivePhonicsLab.jsx";
import HandwritingShowcase from "./components/HandwritingShowcase.jsx";
import FounderSection from "./components/FounderSection.jsx";
import GallerySection from "./components/GallerySection.jsx";
import VideosSection from "./components/VideosSection.jsx";
import BlogsSection from "./components/BlogsSection.jsx";
import TestimonialsSection from "./components/TestimonialsSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import BookingModal from "./components/BookingModal.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingModal, setBookingModal] = useState({
    open: false,
    program: "English Phonics Mastery",
  });

  useEffect(() => {
    let active = true;
    fetch("/api/content")
      .then((res) => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then((data) => {
        if (active) {
          setContent(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch academy content:", err);
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const initialBlogSlug = (() => {
    if (typeof window === "undefined") return null;
    const p = window.location.pathname.replace(/^\/+|\/+$/g, "");
    if (!p || p === "blog-school-v1" || p === "blogs" || p === "blog") return null;
    return p.startsWith("blog/") ? p.slice(5) : p;
  })();

  const openBooking = (programTitle = "English Phonics Mastery") => {
    setBookingModal({ open: true, program: programTitle });
  };

  const handleReviewAdded = (newTestimonial) => {
    setContent((prev) =>
      prev
        ? { ...prev, testimonials: [newTestimonial, ...(prev.testimonials || [])] }
        : prev
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory flex flex-col items-center justify-center gap-4">
        <motion.img
          src="/images/logo.png"
          alt="Madhu's Phonics"
          animate={{ scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-20 h-20 object-contain rounded-2xl shadow-soft bg-white p-2"
        />
        <div className="font-display font-bold text-ink text-lg">
          Loading Madhu’s Phonics...
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center p-6 text-center">
        <div className="max-w-md rounded-3xl bg-white p-8 shadow-soft border border-ink/10 space-y-3">
          <h1 className="font-display font-bold text-2xl text-ink">
            Backend Server Not Connected
          </h1>
          <p className="text-sm text-ink/70">
            Please ensure the Node.js backend is running on port 5050 (`npm run
            dev:server`).
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-ink selection:bg-saffron/40 relative">
      <ScrollProgress />
      <FloatingAcademyBackdrop />
      <Navbar academyInfo={content.academyInfo} onOpenBooking={openBooking} />

      <main>
        <Hero
          academyInfo={content.academyInfo}
          videos={content.videos}
          onOpenBooking={openBooking}
        />
        <MarqueeTicker items={content.academyInfo?.highlightsMarquee} />
        <WhyChooseUs items={content.academyInfo?.whyChooseUs} />
        <ProgramsSection
          programs={content.programs}
          onOpenBooking={openBooking}
        />
        <InteractivePhonicsLab />
        <HandwritingShowcase
          samples={content.handwritingSamples}
          onOpenBooking={openBooking}
        />
        <FounderSection founder={content.academyInfo?.founder} />
        <GallerySection items={content.galleryItems} />
        <VideosSection
          videos={content.videos}
          youtubeUrl={content.academyInfo?.socials?.youtube}
        />
        <BlogsSection
          blogs={content.blogs}
          initialSlug={initialBlogSlug}
          onOpenBooking={openBooking}
        />
        <TestimonialsSection
          testimonials={content.testimonials}
          onReviewAdded={handleReviewAdded}
        />
        <ContactSection
          academyInfo={content.academyInfo}
          programs={content.programs}
        />
      </main>

      <Footer academyInfo={content.academyInfo} />

      <BookingModal
        open={bookingModal.open}
        defaultProgram={bookingModal.program}
        programs={content.programs}
        onClose={() => setBookingModal((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
