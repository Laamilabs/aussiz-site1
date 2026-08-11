"use client";

import { useEffect, useState } from "react";
import TestimonialCard from "./TestimonialCard";

interface ReviewItem {
  name: string;
  role: string;
  text: string;
  score?: string;
  rating?: number;
  avatarUrl?: string;
}

const fallbackTestimonials: ReviewItem[] = [
  {
    name: "Grace W.",
    role: "IELTS Academic — Band 7.5",
    score: "Target Achieved",
    text: "Aussiz transformed my speaking confidence. The structured practice and mock tests prepared me perfectly for the real exam.",
    rating: 5,
  },
  {
    name: "Brian O.",
    role: "PTE Academic — Score 79",
    score: "Pass",
    text: "The PTE mock tests were remarkably close to the actual exam. I scored above my target on the first attempt.",
    rating: 5,
  },
  {
    name: "Sarah K.",
    role: "German B1 Certification",
    score: "Certified",
    text: "From zero to B1 in 8 months. The A1 to B2 progression was well-structured and the tutors are incredibly supportive.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReviews() {
      try {
        const res = await fetch("/api/google-reviews");
        const data = await res.json();

        if (res.ok && Array.isArray(data) && data.length > 0) {
          // Transform Google API reviews into card-compatible shape
          const googleReviews: ReviewItem[] = data.map((rev: any) => ({
            name: rev.author_name,
            role: "Google Verified Review",
            text: rev.text,
            rating: rev.rating,
            avatarUrl: rev.profile_photo_url,
            score: `${rev.rating} ★ Google Review`,
          }));
          setTestimonials(googleReviews);
        } else {
          // Fallback if API returned an error or empty array
          console.warn("Using fallback testimonials:", data.error || "No reviews returned");
          setTestimonials(fallbackTestimonials);
        }
      } catch (err) {
        console.error("Failed to load reviews, using fallbacks:", err);
        setTestimonials(fallbackTestimonials);
      } finally {
        setLoading(false);
      }
    }

    loadReviews();
  }, []);

  return (
    <section className="py-16 px-4 bg-white dark:bg-[#003347] transition-colors duration-300">
      <style>{`
        @keyframes ttlFadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes ruleGrow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes cardFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .ttl-fade { animation: ttlFadeUp 0.5s ease-out both; }
        .ttl-rule { animation: ruleGrow 0.5s ease-out 0.25s both; transform-origin: center; }
        .card-fade { animation: cardFadeUp 0.55s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .ttl-fade, .ttl-rule, .card-fade { animation: none; opacity: 1; transform: none; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="ttl-fade text-3xl font-bold text-[#52658C] dark:text-white">
            Student Success Stories
          </h2>
          <span className="ttl-rule mt-4 block h-0.5 w-16 bg-[#52658C]/40 dark:bg-white/30 mx-auto" />
        </div>

        {loading ? (
          /* Loading Skeletons — flat, no shimmer/gradient */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-48 rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/5 animate-pulse"
              />
            ))}
          </div>
        ) : (
          /* Render Testimonials */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="card-fade"
                style={{ animationDelay: `${idx * 120}ms` }}
              >
                <TestimonialCard
                  name={t.name}
                  role={t.role}
                  score={t.score}
                  text={t.text}
                  rating={t.rating}
                  avatarUrl={t.avatarUrl}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}