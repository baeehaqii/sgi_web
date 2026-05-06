import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft, ChevronRight, Check, Share2, Bookmark } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CAREERS, getCareerById, getRelatedCareers, type Career } from "@/lib/careers";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return CAREERS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const job = getCareerById(id);
  if (!job) return {};
  return {
    title: `${job.title} — Karir SGI`,
    description: job.description.slice(0, 155),
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function daysUntil(dateStr: string): number {
  const diff = new Date(dateStr).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default async function CareerDetailPage({ params }: Props) {
  const { id } = await params;
  const job = getCareerById(id);
  if (!job) notFound();

  const related = getRelatedCareers(id, 3);
  const remaining = daysUntil(job.deadline);
  const urgent = remaining <= 7;

  return (
    <main className="bg-cream">
      {/* HEADER — editorial */}
      <header className="border-b border-line pt-32 pb-12 sm:pt-36 sm:pb-16">
        <Container>
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-mute"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Beranda
            </Link>
            <ChevronRight size={11} className="opacity-50" />
            <Link href="/karir" className="transition-colors hover:text-ink">
              Karir
            </Link>
            <ChevronRight size={11} className="opacity-50" />
            <span className="truncate text-ink">{job.title}</span>
          </nav>

          {/* Title block */}
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-primary">
                <span className="h-px w-8 bg-primary" />
                {job.department}
              </div>
              <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[4.25rem]">
                {job.title}
              </h1>

              {/* Meta line */}
              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-mute">
                <MetaPiece>{job.location}</MetaPiece>
                <Dot />
                <MetaPiece>{job.type}</MetaPiece>
                <Dot />
                <MetaPiece>{job.level}</MetaPiece>
                {job.salary && (
                  <>
                    <Dot />
                    <span className="font-medium text-ink tabular-nums">{job.salary}</span>
                  </>
                )}
              </div>
            </div>

            {/* Posted at */}
            <div className="lg:col-span-3 lg:text-right">
              <p className="text-xs uppercase tracking-[0.18em] text-mute">Diposting</p>
              <p className="mt-2 font-display text-xl text-ink tabular-nums">
                {formatDate(job.postedAt)}
              </p>
            </div>
          </div>
        </Container>
      </header>

      {/* MAIN CONTENT */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-x-12 gap-y-16 lg:grid-cols-12">
            {/* Body */}
            <article className="lg:col-span-8">
              <NumberedSection no="01" title="Tentang posisi">
                <p className="text-base leading-[1.75] text-ink/80 sm:text-[17px]">
                  {job.description}
                </p>
              </NumberedSection>

              <NumberedSection no="02" title="Tanggung jawab">
                <ol className="space-y-5 border-t border-line">
                  {job.responsibilities.map((r, i) => (
                    <li
                      key={i}
                      className="flex gap-6 border-b border-line pb-5 pt-5 first:pt-5"
                    >
                      <span className="font-display text-sm tabular-nums text-mute shrink-0 w-8">
                        {pad(i + 1)}
                      </span>
                      <span className="text-base leading-[1.7] text-ink/85">{r}</span>
                    </li>
                  ))}
                </ol>
              </NumberedSection>

              <NumberedSection no="03" title="Kualifikasi">
                <ol className="space-y-5 border-t border-line">
                  {job.requirements.map((r, i) => (
                    <li
                      key={i}
                      className="flex gap-6 border-b border-line pb-5 pt-5 first:pt-5"
                    >
                      <span className="font-display text-sm tabular-nums text-mute shrink-0 w-8">
                        {pad(i + 1)}
                      </span>
                      <span className="text-base leading-[1.7] text-ink/85">{r}</span>
                    </li>
                  ))}
                </ol>
              </NumberedSection>

              <NumberedSection no="04" title="Benefit & fasilitas">
                <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
                  {job.benefits.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 bg-paper p-5 text-sm leading-relaxed text-ink/85"
                    >
                      <Check size={15} className="mt-0.5 shrink-0 text-primary" strokeWidth={2.5} />
                      {b}
                    </li>
                  ))}
                </ul>
              </NumberedSection>

              {/* Share + Back */}
              <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
                <Link
                  href="/karir"
                  className="group flex cursor-pointer items-center gap-2 text-sm font-medium text-mute transition-colors hover:text-ink"
                >
                  <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
                  Semua lowongan
                </Link>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase tracking-[0.18em] text-mute">
                    Bagikan
                  </span>
                  <ShareButton label="LinkedIn" />
                  <ShareButton label="Email" />
                  <ShareButton label="Salin URL" icon={<Share2 size={13} />} />
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-24">
                {/* Apply card */}
                <div className="border border-ink bg-ink p-6 text-paper sm:p-7">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium uppercase tracking-[0.22em] text-primary-glow">
                      Deadline
                    </span>
                    <span
                      className={`text-xs tabular-nums ${
                        urgent ? "text-accent" : "text-paper/60"
                      }`}
                    >
                      {remaining} hari tersisa
                    </span>
                  </div>
                  <p className="mt-3 font-display text-2xl tracking-tight">
                    {formatDate(job.deadline)}
                  </p>

                  {urgent && (
                    <div className="mt-5 border-l-2 border-accent pl-3 text-xs leading-relaxed text-paper/80">
                      Penutupan dalam {remaining} hari. Segera kirim lamaran Anda untuk
                      diproses pada batch berikutnya.
                    </div>
                  )}

                  <Link
                    href={`/karir/${job.id}/daftar`}
                    className="group mt-6 flex cursor-pointer items-center justify-between gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-primary-soft"
                  >
                    Lamar posisi ini
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>

                  <button
                    type="button"
                    className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 text-xs text-paper/65 transition-colors hover:text-paper"
                  >
                    <Bookmark size={12} />
                    Simpan untuk nanti
                  </button>
                </div>

                {/* Quick info table */}
                <div className="border border-line bg-paper">
                  <div className="border-b border-line px-6 py-4">
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-mute">
                      Ringkasan posisi
                    </p>
                  </div>
                  <dl className="divide-y divide-line">
                    <InfoRow label="Departemen" value={job.department} />
                    <InfoRow label="Lokasi" value={job.location} />
                    <InfoRow label="Tipe" value={job.type} />
                    <InfoRow label="Level" value={job.level} />
                    {job.salary && (
                      <InfoRow label="Kompensasi" value={job.salary} />
                    )}
                    <InfoRow label="Diposting" value={formatDate(job.postedAt)} />
                  </dl>
                </div>

                {/* Recruiter card */}
                <div className="border border-line bg-paper p-6">
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-mute">
                    Pertanyaan?
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80">
                    Hubungi tim rekrutmen kami untuk informasi lebih lanjut tentang posisi
                    ini.
                  </p>
                  <a
                    href="mailto:karir@sgi.co.id"
                    className="mt-5 flex cursor-pointer items-center justify-between gap-3 border-t border-line pt-4 text-sm font-medium text-ink transition-colors hover:text-primary"
                  >
                    karir@sgi.co.id
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="border-t border-line bg-paper py-20 sm:py-24">
          <Container>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-mute">
                  Lebih lanjut
                </p>
                <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl">
                  Posisi lain yang tersedia
                </h2>
              </div>
              <Link
                href="/karir"
                className="hidden cursor-pointer items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 transition-colors hover:text-primary hover:underline sm:flex"
              >
                Semua lowongan
                <ArrowUpRight size={14} />
              </Link>
            </div>

            <ol className="mt-12 border-y border-line">
              {related.map((r, i) => (
                <RelatedRow key={r.id} job={r} index={i} />
              ))}
            </ol>
          </Container>
        </section>
      )}
    </main>
  );
}

/* ----- Components ----- */

function NumberedSection({
  no,
  title,
  children,
}: {
  no: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16 first:mt-0">
      <div className="mb-8 flex items-baseline gap-5 border-b border-line pb-4">
        <span className="font-display text-sm tabular-nums text-primary">/ {no}</span>
        <h2 className="font-display text-2xl tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function MetaPiece({ children }: { children: React.ReactNode }) {
  return <span>{children}</span>;
}

function Dot() {
  return <span className="h-1 w-1 rounded-full bg-mute/40" />;
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-6 py-3.5">
      <dt className="text-xs text-mute">{label}</dt>
      <dd className="text-right text-sm font-medium text-ink">{value}</dd>
    </div>
  );
}

function ShareButton({ label, icon }: { label: string; icon?: React.ReactNode }) {
  return (
    <button
      type="button"
      className="flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
    >
      {icon}
      {label}
    </button>
  );
}

function RelatedRow({ job, index }: { job: Career; index: number }) {
  return (
    <li className="border-t border-line first:border-t-0">
      <Link
        href={`/karir/${job.id}`}
        className="group grid cursor-pointer grid-cols-12 items-center gap-4 py-6 transition-colors duration-200"
      >
        <span className="col-span-2 font-display text-xs tabular-nums text-mute group-hover:text-primary sm:col-span-1">
          / {pad(index + 1)}
        </span>
        <span className="col-span-10 text-[11px] font-medium uppercase tracking-[0.2em] text-mute sm:col-span-3">
          {job.department}
        </span>
        <div className="col-span-12 sm:col-span-6">
          <h3 className="font-display text-lg tracking-tight text-ink transition-colors group-hover:text-primary sm:text-xl">
            {job.title}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-mute">
            <span>{job.location}</span>
            <Dot />
            <span>{job.type}</span>
          </div>
        </div>
        <span className="col-span-12 flex justify-end sm:col-span-2">
          <ArrowUpRight
            size={16}
            className="text-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
          />
        </span>
      </Link>
    </li>
  );
}
