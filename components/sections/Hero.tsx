"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { STATS } from "@/lib/data";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-24 pb-24 sm:pt-32 sm:pb-32"
    >
      <Backdrop />

      <Container className="relative">
        <motion.div style={{ y, opacity }} className="max-w-4xl">
          <h1 className="font-display text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[5.5rem]">
            <FadeWord text="Membangun" delay={0.1} />{" "}
            <FadeWord text="kemakmuran" delay={0.18} />{" "}
            <FadeWord text="yang" delay={0.26} />{" "}
            <span className="relative inline-block">
              <FadeWord text="bertahan" delay={0.34} className="italic text-primary" />
              <motion.svg
                viewBox="0 0 300 12"
                className="absolute -bottom-2 left-0 w-full text-primary/40"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.9, ease: "easeOut" }}
              >
                <motion.path
                  d="M2 8 Q 75 2, 150 6 T 298 4"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>{" "}
            <FadeWord text="lintas" delay={0.42} />{" "}
            <FadeWord text="generasi." delay={0.5} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-mute sm:text-xl"
          >
            SGI adalah holding company multi-sektor yang menaungi properti, hospitality,
            kecantikan, dan manufaktur — bersatu di bawah satu prinsip: <span className="text-ink">Delivering More Virtue.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/#pillars"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-primary"
            >
              Jelajahi pilar bisnis
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/#about"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-paper/70 px-6 py-3.5 text-sm font-medium text-ink backdrop-blur-md transition-colors duration-200 hover:bg-paper"
            >
              Tentang kami
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line shadow-glass sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              className="group relative bg-paper/85 p-6 backdrop-blur-md transition-colors duration-300 hover:bg-paper sm:p-8"
            >
              <div className="font-display text-4xl font-medium text-ink sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-mute">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-12 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.22em] text-mute"
        >
          <ArrowDown size={14} className="animate-bounce" />
          Scroll untuk menjelajahi
        </motion.div>
      </Container>
    </section>
  );
}

function FadeWord({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-block ${className}`}
    >
      {text}
    </motion.span>
  );
}

function Backdrop() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-mist via-cream to-cream" />
      <div className="absolute -top-40 right-[-10%] h-[40rem] w-[40rem] rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute -bottom-32 left-[-10%] h-[32rem] w-[32rem] rounded-full bg-accent/15 blur-3xl" />
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.04]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}
