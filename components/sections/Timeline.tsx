"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { TIMELINE } from "@/lib/data";

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 30%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="timeline" className="relative py-28 sm:py-36">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>Perjalanan Kami</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
              Hampir dua dekade
              <br />
              <span className="italic text-primary">menumbuhkan kepercayaan.</span>
            </h2>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-20 pl-8 sm:pl-12">
          <div
            aria-hidden
            className="absolute left-3 top-2 h-full w-px bg-line sm:left-5"
          />
          <motion.div
            aria-hidden
            style={{ height: lineHeight }}
            className="absolute left-3 top-2 w-px bg-gradient-to-b from-primary via-primary/70 to-transparent sm:left-5"
          />

          <ol className="space-y-14">
            {TIMELINE.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.04}>
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[1.95rem] top-1.5 grid h-3 w-3 place-items-center rounded-full bg-paper ring-2 ring-primary sm:-left-[2.15rem]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  </span>
                  <div className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:items-baseline sm:gap-8">
                    <div className="font-display text-3xl text-primary sm:text-4xl">
                      {item.year}
                    </div>
                    <div>
                      <h3 className="font-display text-xl text-ink sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-mute sm:text-base">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
