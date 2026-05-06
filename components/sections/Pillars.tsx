"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { PILLARS, type Pillar } from "@/lib/data";

export function Pillars() {
  return (
    <section id="pillars" className="relative bg-paper py-28 sm:py-36">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Pilar Bisnis</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
                Empat sektor.
                <br />
                <span className="italic text-primary">Satu standar mutu.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-md text-base leading-relaxed text-mute">
              Setiap pilar dipilih dengan disiplin — saling melengkapi rantai nilai grup
              dan kebutuhan keluarga Indonesia di setiap tahap kehidupan.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 space-y-28">
          {PILLARS.map((pillar, i) => (
            <PillarRow key={pillar.slug} pillar={pillar} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function PillarRow({ pillar, index }: { pillar: Pillar; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const reverse = index % 2 === 1;

  return (
    <article
      id={pillar.slug}
      ref={ref}
      className={`grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16 ${
        reverse ? "lg:[&>div:first-child]:order-2" : ""
      }`}
    >
      <Reveal>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-mist sm:aspect-[5/6] lg:aspect-[4/5]">
          <motion.div style={{ y }} className="absolute inset-0">
            <Image
              src={pillar.image}
              alt={pillar.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority={index === 0}
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent" />
          <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-paper/30 bg-paper/15 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-paper backdrop-blur-md">
            {pillar.label}
          </div>
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
            <div>
              <div className="font-display text-2xl text-paper sm:text-3xl">
                {pillar.title}
              </div>
              <div className="mt-1 text-sm text-paper/80">{pillar.tagline}</div>
            </div>
          </div>
        </div>
      </Reveal>

      <div>
        <Reveal>
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: pillar.accent }}
          />
        </Reveal>
        <Reveal delay={0.05}>
          <h3 className="mt-4 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
            {pillar.tagline}
          </h3>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 text-base leading-relaxed text-mute sm:text-lg">
            {pillar.description}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <ul className="mt-8 space-y-3">
            {pillar.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-3 text-sm leading-relaxed text-ink/85"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: pillar.accent }}
                />
                {h}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {pillar.brands.map((brand) => (
              <div
                key={brand.name}
                className="group flex cursor-default items-start justify-between gap-4 rounded-2xl border border-line bg-cream/60 p-4 backdrop-blur-sm transition-colors duration-300 hover:bg-cream"
              >
                <div>
                  <div className="font-medium text-ink">{brand.name}</div>
                  <div className="mt-0.5 text-xs text-mute">{brand.note}</div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="mt-1 shrink-0 text-mute/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
