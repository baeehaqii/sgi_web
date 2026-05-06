"use client";

import { useState, use } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Upload,
  Loader2,
  ChevronRight,
  FileText,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getCareerById } from "@/lib/careers";

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  linkedIn: string;
  coverLetter: string;
  cvFile: File | null;
};

const INITIAL: FormData = {
  fullName: "",
  email: "",
  phone: "",
  linkedIn: "",
  coverLetter: "",
  cvFile: null,
};

export default function DaftarPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const job = getCareerById(id);

  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): boolean {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.fullName.trim()) e.fullName = "Nama lengkap wajib diisi";
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email))
      e.email = "Format email tidak valid";
    if (!form.phone.trim()) e.phone = "Nomor telepon wajib diisi";
    if (!form.cvFile) e.cvFile = "CV wajib diunggah";
    if (!form.coverLetter.trim() || form.coverLetter.trim().length < 50)
      e.coverLetter = "Minimal 50 karakter";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1600));
    setLoading(false);
    setSubmitted(true);
  }

  if (!job) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream pt-32">
        <div className="text-center">
          <p className="font-display text-2xl text-ink">Lowongan tidak ditemukan</p>
          <Link
            href="/karir"
            className="mt-4 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Kembali ke daftar karir
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-cream">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.section
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex min-h-screen items-center pt-32 pb-20"
          >
            <Container size="narrow">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-primary">
                  <span className="h-px w-8 bg-primary" />
                  Lamaran terkirim
                </div>
                <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
                  Terima kasih, <span className="italic text-primary">{form.fullName.split(" ")[0]}</span>.
                </h1>
                <p className="mt-7 max-w-lg text-base leading-relaxed text-mute sm:text-lg">
                  Lamaran Anda untuk posisi <span className="text-ink">{job.title}</span> telah
                  kami terima. Tim rekrutmen SGI akan meninjau profil Anda dan menghubungi
                  dalam <span className="text-ink">5–7 hari kerja</span>.
                </p>

                <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-3">
                  <SuccessStep no="01" title="Review CV" body="Tim HR meninjau profil dan kualifikasi Anda" />
                  <SuccessStep no="02" title="Wawancara awal" body="Sesi singkat untuk mengenal latar belakang Anda" />
                  <SuccessStep no="03" title="Tahap lanjut" body="Wawancara teknis & user, lalu offering" />
                </div>

                <div className="mt-12 flex flex-wrap items-center gap-3">
                  <Link
                    href="/karir"
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-primary"
                  >
                    Lihat lowongan lain
                    <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/"
                    className="cursor-pointer text-sm font-medium text-ink underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    Kembali ke beranda
                  </Link>
                </div>
              </motion.div>
            </Container>
          </motion.section>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* HEADER */}
            <header className="border-b border-line pt-32 pb-12 sm:pt-36 sm:pb-16">
              <Container>
                {/* Breadcrumb */}
                <nav className="flex items-center gap-1.5 text-xs text-mute">
                  <Link href="/" className="hover:text-ink">Beranda</Link>
                  <ChevronRight size={11} className="opacity-50" />
                  <Link href="/karir" className="hover:text-ink">Karir</Link>
                  <ChevronRight size={11} className="opacity-50" />
                  <Link href={`/karir/${id}`} className="hover:text-ink truncate max-w-[200px]">{job.title}</Link>
                  <ChevronRight size={11} className="opacity-50" />
                  <span className="text-ink">Daftar</span>
                </nav>

                <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-8">
                    <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-primary">
                      <span className="h-px w-8 bg-primary" />
                      Pendaftaran kandidat
                    </div>
                    <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[4rem]">
                      Kirim lamaran
                      <br />
                      untuk posisi ini.
                    </h1>
                  </div>
                  <div className="lg:col-span-4 lg:text-right">
                    <p className="text-xs uppercase tracking-[0.18em] text-mute">Posisi</p>
                    <p className="mt-2 font-display text-xl text-ink">{job.title}</p>
                    <p className="mt-1 text-xs text-mute">
                      {job.department} · {job.location}
                    </p>
                  </div>
                </div>
              </Container>
            </header>

            {/* FORM */}
            <section className="py-16 sm:py-20">
              <Container size="narrow">
                <form onSubmit={handleSubmit} noValidate className="space-y-12">
                  {/* Section 01 — Identity */}
                  <FormSection no="01" title="Identitas">
                    <Field label="Nama lengkap" required error={errors.fullName}>
                      <input
                        type="text"
                        placeholder="Nama sesuai KTP"
                        value={form.fullName}
                        onChange={(e) => set("fullName", e.target.value)}
                        className={inputCls(!!errors.fullName)}
                      />
                    </Field>

                    <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                      <Field label="Email" required error={errors.email}>
                        <input
                          type="email"
                          placeholder="email@domain.com"
                          value={form.email}
                          onChange={(e) => set("email", e.target.value)}
                          className={inputCls(!!errors.email)}
                        />
                      </Field>
                      <Field label="Nomor telepon" required error={errors.phone}>
                        <input
                          type="tel"
                          placeholder="+62 812 3456 7890"
                          value={form.phone}
                          onChange={(e) => set("phone", e.target.value)}
                          className={inputCls(!!errors.phone)}
                        />
                      </Field>
                    </div>

                    <Field label="Profil LinkedIn" hint="Opsional, namun direkomendasikan">
                      <input
                        type="url"
                        placeholder="https://linkedin.com/in/..."
                        value={form.linkedIn}
                        onChange={(e) => set("linkedIn", e.target.value)}
                        className={inputCls(false)}
                      />
                    </Field>
                  </FormSection>

                  {/* Section 02 — Documents */}
                  <FormSection no="02" title="Dokumen">
                    <Field label="Curriculum Vitae" required error={errors.cvFile}>
                      <label
                        htmlFor="cv"
                        className={`group flex cursor-pointer items-center justify-between gap-4 border bg-paper px-5 py-5 transition-colors ${
                          errors.cvFile
                            ? "border-red-400"
                            : form.cvFile
                            ? "border-primary bg-primary/[0.03]"
                            : "border-line hover:border-ink"
                        }`}
                      >
                        <input
                          id="cv"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          className="sr-only"
                          onChange={(e) => set("cvFile", e.target.files?.[0] ?? null)}
                        />
                        {form.cvFile ? (
                          <>
                            <span className="flex items-center gap-3">
                              <FileText size={18} className="text-primary" />
                              <span className="flex flex-col">
                                <span className="text-sm font-medium text-ink">
                                  {form.cvFile.name}
                                </span>
                                <span className="text-xs text-mute">
                                  {(form.cvFile.size / 1024 / 1024).toFixed(2)} MB · Klik untuk ganti
                                </span>
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                set("cvFile", null);
                              }}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-mute transition-colors hover:bg-ink/5 hover:text-ink"
                              aria-label="Hapus file"
                            >
                              <X size={14} />
                            </button>
                          </>
                        ) : (
                          <>
                            <span className="flex items-center gap-3">
                              <Upload size={16} className="text-mute group-hover:text-ink" />
                              <span className="flex flex-col">
                                <span className="text-sm font-medium text-ink">
                                  Pilih file untuk diunggah
                                </span>
                                <span className="text-xs text-mute">
                                  PDF, DOC, atau DOCX · Maks. 5MB
                                </span>
                              </span>
                            </span>
                            <span className="text-xs font-medium uppercase tracking-[0.18em] text-mute group-hover:text-ink">
                              Telusuri →
                            </span>
                          </>
                        )}
                      </label>
                    </Field>
                  </FormSection>

                  {/* Section 03 — Cover Letter */}
                  <FormSection no="03" title="Surat lamaran">
                    <Field
                      label="Mengapa Anda tertarik dengan posisi ini?"
                      required
                      error={errors.coverLetter}
                      hint={`${form.coverLetter.trim().length} karakter`}
                    >
                      <textarea
                        rows={8}
                        placeholder="Ceritakan motivasi Anda, pengalaman relevan, dan kontribusi yang bisa Anda berikan untuk SGI..."
                        value={form.coverLetter}
                        onChange={(e) => set("coverLetter", e.target.value)}
                        className={`w-full resize-none border bg-paper px-5 py-4 text-base leading-relaxed text-ink placeholder:text-mute outline-none transition-colors ${
                          errors.coverLetter
                            ? "border-red-400 focus:border-red-500"
                            : "border-line focus:border-ink"
                        }`}
                      />
                    </Field>
                  </FormSection>

                  {/* Privacy */}
                  <p className="border-t border-line pt-8 text-xs leading-relaxed text-mute">
                    Dengan mengirim formulir ini, Anda menyetujui pemrosesan data pribadi oleh
                    PT Sapphire Graha Investama untuk keperluan rekrutmen, sesuai dengan
                    kebijakan privasi yang berlaku.
                  </p>

                  {/* Actions */}
                  <div className="flex flex-col items-stretch gap-4 border-t border-line pt-8 sm:flex-row-reverse sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={loading}
                      className="group flex cursor-pointer items-center justify-center gap-3 rounded-full bg-ink px-8 py-4 text-sm font-medium text-paper transition-colors duration-200 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          Mengirim lamaran...
                        </>
                      ) : (
                        <>
                          Kirim lamaran
                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </>
                      )}
                    </button>
                    <Link
                      href={`/karir/${id}`}
                      className="group flex cursor-pointer items-center justify-center gap-2 text-sm font-medium text-mute transition-colors hover:text-ink sm:justify-start"
                    >
                      <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
                      Kembali ke detail posisi
                    </Link>
                  </div>
                </form>
              </Container>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

/* ----- Components ----- */

function inputCls(error: boolean) {
  return `w-full border bg-paper px-5 py-3.5 text-base text-ink placeholder:text-mute outline-none transition-colors ${
    error ? "border-red-400 focus:border-red-500" : "border-line focus:border-ink"
  }`;
}

function FormSection({
  no,
  title,
  children,
}: {
  no: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <header className="lg:col-span-4">
        <div className="font-display text-sm tabular-nums text-primary">/ {no}</div>
        <h2 className="mt-3 font-display text-2xl tracking-tight text-ink">{title}</h2>
      </header>
      <div className="space-y-8 lg:col-span-8">{children}</div>
    </section>
  );
}

function Field({
  label,
  required,
  error,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2.5 flex items-baseline justify-between">
        <label className="text-sm font-medium text-ink">
          {label}
          {required && <span className="ml-1 text-primary">*</span>}
        </label>
        {hint && !error && <span className="text-xs text-mute">{hint}</span>}
      </div>
      {children}
      {error && (
        <p className="mt-2 text-xs font-medium text-red-500">{error}</p>
      )}
    </div>
  );
}

function SuccessStep({ no, title, body }: { no: string; title: string; body: string }) {
  return (
    <div className="bg-paper p-6 sm:p-7">
      <div className="flex items-center gap-2 text-xs font-medium tabular-nums text-primary">
        <Check size={13} strokeWidth={2.5} />
        / {no}
      </div>
      <h3 className="mt-4 font-display text-lg tracking-tight text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-mute">{body}</p>
    </div>
  );
}
