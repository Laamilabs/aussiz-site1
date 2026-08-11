"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaUserGraduate,
  FaCertificate,
  FaChalkboardTeacher,
  FaSmileBeam,
} from "react-icons/fa";
import type { CSSProperties } from "react";

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const current = sectionRef.current;
    if (!current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(current);
        }
      },
      {
        threshold: 0.3,
      }
    );

    observer.observe(current);

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      icon: <FaUserGraduate />,
      number: "3,200+",
      label: "Students Trained",
      accent: "#E97304",
      accentSoft: "rgba(233,115,4,0.10)",
    },
    {
      icon: <FaCertificate />,
      number: "85%",
      label: "IELTS Band 6.5+ Success Rate",
      accent: "#DB7A11",
      accentSoft: "rgba(219,122,17,0.10)",
    },
    {
      icon: <FaChalkboardTeacher />,
      number: "12+",
      label: "Years of Experience",
      accent: "#52658C",
      accentSoft: "rgba(82,101,140,0.10)",
    },
    {
      icon: <FaSmileBeam />,
      number: "98%",
      label: "Student Satisfaction",
      accent: "#FEF900",
      accent2: "#FF0000",
      accentSoft: "rgba(254,153,0,0.12)",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-gray-50 dark:bg-neutral-950 py-14 px-6 transition-colors duration-300"
    >
      <style>{`
        @keyframes statFadeUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes statBarGrow {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        .stat-card {
          opacity: 0;
        }

        .stat-bar {
          transform-origin: left;
          transform: scaleX(0);
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const gradient = stat.accent2
              ? `linear-gradient(135deg, ${stat.accent}, ${stat.accent2})`
              : `linear-gradient(135deg, ${stat.accent}CC, ${stat.accent})`;

            const cardStyle: CSSProperties = {
              "--accent": stat.accent,
              animation: visible
                ? `statFadeUp .6s ease-out forwards ${i * 120}ms`
                : undefined,
            } as CSSProperties;

            const barStyle: CSSProperties = {
              background: gradient,
              animation: visible
                ? `statBarGrow .7s ease-out forwards ${i * 120 + 200}ms`
                : undefined,
            };

            return (
              <div
                key={stat.label}
                className="stat-card group relative overflow-hidden flex items-center gap-5 rounded-xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[color:var(--accent)] dark:hover:shadow-black/30"
                style={cardStyle}
              >
                {/* Accent Bar */}
                <span
                  className="stat-bar absolute top-0 left-0 h-1 w-full"
                  style={barStyle}
                />

                {/* Glow */}
                <span
                  className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: stat.accentSoft }}
                />

                {/* Icon */}
                <div
                  className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-white text-2xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
                  style={{ background: gradient }}
                >
                  {stat.icon}
                </div>

                {/* Text */}
                <div className="relative">
                  <h3 className="text-3xl font-bold leading-none text-[#003347] dark:text-white">
                    <span className="transition-colors duration-300 group-hover:text-[var(--accent)]">
                      {stat.number}
                    </span>
                  </h3>

                  <p className="mt-2 text-sm leading-5 text-gray-600 dark:text-neutral-400">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}