"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CAREERS, type Career } from "@/lib/careers";

const DEPARTMENTS = ["Semua", ...Array.from(new Set(CAREERS.map((c) => c.department)))];

function deptCount(name: string) {
  return name === "Semua" ? CAREERS.length : CAREERS.filter((c) => c.department === name).length;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function KarirPage() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("Semua");

  const filtered = useMemo(() => {
    return CAREERS.filter((c) => {
      const q = search.trim().toLowerCase();
      const matchSearch =
        q === "" ||
        c.title.toLowerCase().includes(q) ||
        c.department.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q);
      const matchDept = dept === "Semua" || c.department === dept;
      return matchSearch && matchDept;
    });
  }, [search, dept]);

  const cities = Array.from(new Set(CAREERS.map((c) => c.location.split(" ")[0]))).length;

  return (
    <main className="bg-cream">
      {/* HERO — Editorial split */}
      <section className="relative border-b border-line pt-32 pb-20 sm:pt-40 sm:pb-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
            {/* Left — content */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-primary"
              >
                <span className="h-px w-8 bg-primary" />
                Karir / 2026
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[5rem]"
              >
                Tumbuh bersama
                <br />
                empat <span className="italic text-primary">pilar</span> bisnis.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="mt-7 max-w-xl text-base leading-relaxed text-mute sm:text-lg"
              >
                Properti, hospitality, klinik kecantikan, dan manufaktur. SGI menyatukan empat
                lini bisnis di bawah satu visi pembangunan jangka panjang. Temukan peran Anda
                di salah satunya.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#open-positions"
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-primary"
                >
                  Lihat lowongan terbuka
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
                <Link
                  href="/#about"
                  className="cursor-pointer text-sm font-medium text-ink underline-offset-4 transition-colors hover:text-primary hover:underline"
                >
                  Tentang SGI
                </Link>
              </motion.div>
            </div>

            {/* Right — meta */}
            <motion.aside
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="lg:col-span-4 lg:pt-2"
            >
              <dl className="divide-y divide-line border-y border-line">
                <MetaRow label="Lowongan terbuka" value={pad(CAREERS.length)} />
                <MetaRow label="Sektor bisnis" value={pad(4)} />
                <MetaRow label="Kota" value={pad(cities)} />
                <MetaRow label="Update terakhir" value="Mei 2026" />
              </dl>
            </motion.aside>
          </div>
        </Container>
      </section>

      {/* FILTER BAR — sticky horizontal tabs */}
      <section
        id="open-positions"
        className="sticky top-0 z-30 border-b border-line bg-cream/85 backdrop-blur-md"
      >
        <Container>
          <div className="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Department tabs */}
            <div className="-mx-1 flex flex-1 gap-1 overflow-x-auto pb-1 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {DEPARTMENTS.map((d) => (
                <button
                  key={d}
                  onClick={() => setDept(d)}
                  className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    dept === d
                      ? "bg-ink text-paper"
                      : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                  }`}
                >
                  {d}
                  <span
                    className={`text-[11px] tabular-nums ${
                      dept === d ? "text-paper/60" : "text-mute"
                    }`}
                  >
                    {pad(deptCount(d))}
                  </span>
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative lg:w-72">
              <Search
                size={14}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mute"
              />
              <input
                type="text"
                placeholder="Cari posisi atau kota"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full border border-line bg-paper py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-mute outline-none transition-colors focus:border-ink"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* JOB LIST — editorial rows */}
      <section className="py-4 sm:py-8">
        <Container>
          {filtered.length > 0 ? (
            <ol className="border-b border-line">
              {filtered.map((job, i) => (
                <JobRow key={job.id} job={job} index={i} />
              ))}
            </ol>
          ) : (
            <div className="border-y border-line py-32 text-center">
              <p className="font-display text-2xl text-ink">Tidak ada hasil</p>
              <p className="mt-2 text-sm text-mute">
                Coba ubah kata kunci atau filter departemen
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setDept("Semua");
                }}
                className="mt-6 cursor-pointer text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Reset filter
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* WHY JOIN — 3-column editorial */}
      <section className="border-t border-line bg-paper py-24 sm:py-32">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-mute">
              Mengapa SGI
            </p>
            <h2 className="mt-4 font-display text-3xl leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Karir bukan sekadar pekerjaan —
              <span className="italic text-primary"> tetapi arah hidup.</span>
            </h2>
          </div>

          <div className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-3">
            {WHY_SGI.map((w) => (
              <div key={w.no} className="bg-paper p-8 sm:p-10">
                <div className="font-display text-sm font-medium text-primary">
                  / {w.no}
                </div>
                <h3 className="mt-6 font-display text-xl leading-snug text-ink sm:text-2xl">
                  {w.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{w.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* OPEN APPLICATION CTA — full-width band */}
      <section className="bg-ink text-paper">
        <Container>
          <div className="grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:py-28">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary-glow">
                Open application
              </p>
              <h2 className="mt-5 font-display text-3xl leading-[1.05] tracking-tight sm:text-5xl">
                Tidak menemukan posisi
                <br />
                yang <span className="italic text-primary-glow">sesuai?</span>
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-paper/65">
                Kami selalu terbuka bagi talenta yang berkembang lintas sektor. Kirimkan
                profil Anda, dan tim kami akan menghubungi saat ada peluang yang tepat.
              </p>
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <a
                href="mailto:karir@sgi.co.id"
                className="group inline-flex cursor-pointer items-center justify-between gap-4 rounded-full border border-paper/20 px-7 py-4 text-sm font-medium text-paper transition-colors duration-200 hover:border-primary-glow hover:text-primary-glow"
              >
                karir@sgi.co.id
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between py-4">
      <dt className="text-xs uppercase tracking-[0.18em] text-mute">{label}</dt>
      <dd className="font-display text-2xl text-ink tabular-nums">{value}</dd>
    </div>
  );
}

function JobRow({ job, index }: { job: Career; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="border-t border-line"
    >
      <Link
        href={`/karir/${job.id}`}
        className="group relative grid cursor-pointer grid-cols-12 items-center gap-4 py-7 transition-colors duration-200 sm:py-9"
      >
        {/* Index */}
        <div className="col-span-2 sm:col-span-1">
          <span className="font-display text-sm tabular-nums text-mute group-hover:text-primary">
            / {pad(index + 1)}
          </span>
        </div>

        {/* Department */}
        <div className="col-span-10 sm:col-span-3">
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-mute group-hover:text-ink">
            {job.department}
          </span>
        </div>

        {/* Title + meta */}
        <div className="col-span-12 sm:col-span-6">
          <h3 className="font-display text-xl leading-tight tracking-tight text-ink transition-colors duration-200 group-hover:text-primary sm:text-2xl">
            {job.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-mute sm:text-sm">
            <span>{job.location}</span>
            <span className="h-1 w-1 rounded-full bg-mute/40" />
            <span>{job.type}</span>
            <span className="h-1 w-1 rounded-full bg-mute/40" />
            <span>{job.level}</span>
            {job.salary && (
              <>
                <span className="hidden h-1 w-1 rounded-full bg-mute/40 sm:block" />
                <span className="hidden tabular-nums text-ink/70 sm:inline">{job.salary}</span>
              </>
            )}
          </div>
        </div>

        {/* Arrow + posted */}
        <div className="col-span-12 flex items-center justify-between gap-4 sm:col-span-2 sm:justify-end">
          <span className="text-xs tabular-nums text-mute">{formatDate(job.postedAt)}</span>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-paper">
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.li>
  );
}

const WHY_SGI = [
  {
    no: "01",
    title: "Eksposur lintas sektor",
    body: "Sebagai bagian dari holding company, Anda berkesempatan menavigasi lebih dari satu industri — properti, hospitality, beauty, hingga manufaktur — dalam satu lintasan karir.",
  },
  {
    no: "02",
    title: "Pertumbuhan jangka panjang",
    body: "Kami berinvestasi pada orang. Program pengembangan, sertifikasi profesional, dan jalur karir yang transparan untuk setiap level posisi.",
  },
  {
    no: "03",
    title: "Pekerjaan yang berdampak",
    body: "Kontribusi Anda terlihat — di gedung yang berdiri, di tamu yang kembali, di produk yang sampai. Sebuah pekerjaan dengan jejak nyata.",
  },
];
