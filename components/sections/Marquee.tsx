"use client";

import { motion, useReducedMotion } from "motion/react";

const ITEMS = [
  "Sapphire Graha",
  "Sapphire Griya",
  "Samara Graha",
  "Samara Griya",
  "Taman Langit",
  "Yuskin Clinic",
  "Berdikari Concrete",
  "Berdikari Wood",
  "Sapphire Griya Modern",
];

export function Marquee() {
  const reduced = useReducedMotion();
  const list = [...ITEMS, ...ITEMS];

  return (
    <section
      aria-label="Brand di bawah SGI"
      className="relative border-y border-line bg-paper/60 py-7 backdrop-blur-md"
    >
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.ul
          className="flex min-w-max items-center gap-12 whitespace-nowrap"
          animate={reduced ? undefined : { x: ["0%", "-50%"] }}
          transition={
            reduced
              ? undefined
              : { duration: 32, ease: "linear", repeat: Infinity }
          }
        >
          {list.map((item, i) => (
            <li
              key={`${item}-${i}`}
              className="flex items-center gap-12 font-display text-2xl text-ink/55 sm:text-3xl"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-primary/40" aria-hidden />
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
