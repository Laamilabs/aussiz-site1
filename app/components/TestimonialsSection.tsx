"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import TestimonialCard from "./TestimonialCard";

interface ReviewItem {
  name: string;
  role: string;
  text: string;
  score?: string;
  rating?: number;
  avatarUrl?: string;
}

interface GoogleReviewResponse {
  author_name: string;
  profile_photo_url?: string;
  rating: number;
  text: string;
}

// Real Google reviews, used when the live API returns nothing.
// Star ratings weren't included in the pasted data, so none are shown here.
const fallbackTestimonials: ReviewItem[] = [
  {
    name: "Frank",
    role: "Google review · 2 weeks ago",
    text: "I enrolled at Aussiz Education and Training with one goal: to achieve a high IELTS score for my visa application. After one month of intensive online practice with them, I'm happy to say the training paid off — I walked away with an overall …",
  },
  {
    name: "Cornelius Kemei",
    role: "Google review · 1 week ago",
    text: "Aussiz education center give excellent training as well as the best place for your examination",
  },
  {
    name: "Sharon Wabwile",
    role: "Google review · 3 weeks ago",
    text: "I did my classes online. They were well coordinated by Innerculate. It took about 6 weeks of two hour sessions on weekdays. This greatly boosted my confidence and positively contributed to my high ielts score.",
  },
  {
    name: "Cedrick Kipngetich",
    role: "Google review · 1 month ago",
    text: "Aussiz Education & Training is a state of the art facility offering one the best training you can get. It has a modern computer lab and classrooms with a team of professionals who offer quality services. Lessons run from Monday to …",
  },
  {
    name: "Isaac Kibet",
    role: "Google review · 2 months ago",
    text: "Very helpful institution. Helped me to get an overall band 8 in IELTS with friendly and supportive teachers plus excellent facilities as they are a recognised test centre. Highly recommend 👏",
  },
  {
    name: "Terry",
    role: "Google review · 3 months ago",
    text: "🥳🥳 Ausizz is an excellent institution for German exam preparation. The lessons are well-structured, practical, and engaging. The teachers are supportive and professional. I gained a lot of knowledge and confidence. Highly recommended! ❣️❣️",
  },
  {
    name: "Joy koech",
    role: "Google review · 3 months ago",
    text: "The best place for effective German exam preparation! 🇩🇪💯 A place of motivation, support, and success! 📚✨ Ausiz is where I met my full potential. I highly recommend you …",
  },
  {
    name: "Khakali John",
    role: "Google review · 3 months ago",
    text: "Aussiz is an outstanding institution with a welcoming environment and exceptionally dedicated teachers. The supportive leadership ensures every student receives the attention and guidance needed to succeed academically and personally.",
  },
  {
    name: "Michael Ronoh Jr",
    role: "Google Local Guide · 3 months ago",
    text: "Aussiz Education and training institute offers great and informed teaching of the German Language, attention to detail and helpful to all students. I would highly recommend it",
  },
  {
    name: "Samuel Iburu",
    role: "Google review · 5 months ago",
    text: "I had a great experience at this IELTS school. The teachers were friendly, the study materials were helpful, and the learning environment was motivating. Thanks to their guidance, I improved my English skills and felt well-prepared for the IELTS test.",
  },
  {
    name: "Marione Echwa",
    role: "Google review · 5 months ago",
    text: "I highly recommend Aussiz because their learning process is well elaborate and easy to be understood by both first and slow learners. Many tests are given which enables one to be well aware of the trends set for the various exams. Additionally, the teacher's are the best they give support and guide us accordingly.",
  },
];

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    async function loadReviews() {
      try {
        const res = await fetch("/api/google-reviews");
        const data: GoogleReviewResponse[] | { error?: string } = await res.json();

        if (res.ok && Array.isArray(data) && data.length > 0) {
          const googleReviews: ReviewItem[] = data.map((rev) => ({
            name: rev.author_name,
            role: "Google Verified Review",
            text: rev.text,
            rating: rev.rating,
            avatarUrl: rev.profile_photo_url,
            score: `${rev.rating} ★ Google Review`,
          }));
          setTestimonials(googleReviews);
        } else {
          console.warn(
            "Using fallback testimonials:",
            "error" in data ? data.error || "No reviews returned" : "No reviews returned"
          );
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

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [testimonials, loading, updateScrollState]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 24 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="bg-white px-4 py-12 [color-scheme:light] sm:py-16">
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
        .ttl-track { scrollbar-width: none; }
        .ttl-track::-webkit-scrollbar { display: none; }
        @media (prefers-reduced-motion: reduce) {
          .ttl-fade, .ttl-rule, .card-fade { animation: none; opacity: 1; transform: none; }
          .ttl-track { scroll-behavior: auto; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="ttl-fade font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347]">
            What our learners say
          </h2>
          <span aria-hidden="true" className="ttl-rule mx-auto mt-4 block h-0.5 w-16 bg-[#E97304]" />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-48 rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-[#F3F6F9] motion-safe:animate-pulse"
              />
            ))}
          </div>
        ) : testimonials.length > 0 ? (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Student reviews"
          >
            <div
              ref={trackRef}
              onScroll={updateScrollState}
              tabIndex={0}
              className="ttl-track flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E97304] rounded-sm"
            >
              {testimonials.map((t, idx) => (
                <div
                  key={`${t.name}-${idx}`}
                  className="card-fade snap-start shrink-0 basis-full md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)] [&>*]:h-full"
                  style={{ animationDelay: `${Math.min(idx, 3) * 120}ms` }}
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

            {/* Controls */}
            <div className="mt-8 flex items-center gap-6">
              <div
                aria-hidden
                className="relative h-0.5 flex-1 bg-[#003347]/15"
              >
                <span
                  className="absolute top-0 left-0 h-full w-1/4 bg-[#E97304] transition-[left] duration-200"
                  style={{ left: `${progress * 75}%` }}
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => scrollByCard(-1)}
                  disabled={!canPrev}
                  aria-label="Previous reviews"
                  className="grid h-11 w-11 place-items-center rounded-sm border border-[#003347]/25 text-xl text-[#003347] transition-colors hover:bg-[#003347] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304] disabled:pointer-events-none disabled:opacity-30"
                >
                  <HiChevronLeft />
                </button>
                <button
                  onClick={() => scrollByCard(1)}
                  disabled={!canNext}
                  aria-label="Next reviews"
                  className="grid h-11 w-11 place-items-center rounded-sm border border-[#003347]/25 text-xl text-[#003347] transition-colors hover:bg-[#003347] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304] disabled:pointer-events-none disabled:opacity-30"
                >
                  <HiChevronRight />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-center text-sm text-slate-600">
            Student reviews will appear here when available.
          </p>
        )}
        <div className="mt-8 text-center">
          <Link
            href="/about/testimonials"
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-[#003347]/30 px-6 py-2.5 text-sm font-semibold text-[#003347] transition-colors hover:border-[#003347] hover:bg-[#003347] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304]"
          >
            More reviews <HiChevronRight aria-hidden="true" className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
