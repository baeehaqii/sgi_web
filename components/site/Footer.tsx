import Link from "next/link";
import Image from "next/image";
import { COMPANY, PILLARS } from "@/lib/data";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden bg-ink text-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-primary/40 blur-3xl"
      />
      <Container className="relative py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Image
                src="/fav_sg.png"
                alt="Sapphire Graha Investama"
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-lg text-paper">Sapphire</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-paper/60">
                  Graha Investama
                </span>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-paper/70">
              {COMPANY.description}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-paper/60">
              Pilar Bisnis
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-paper/85">
              {PILLARS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/#${p.slug}`}
                    className="transition-colors hover:text-primary-glow"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-paper/60">
              Perusahaan
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-paper/85">
              <li>
                <Link href="/#about" className="hover:text-primary-glow">
                  Tentang SGI
                </Link>
              </li>
              <li>
                <Link href="/#timeline" className="hover:text-primary-glow">
                  Perjalanan
                </Link>
              </li>
              <li>
                <Link href="/#values" className="hover:text-primary-glow">
                  Nilai Inti
                </Link>
              </li>
              <li>
                <Link href="/karir" className="hover:text-primary-glow">
                  Karir
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-primary-glow">
                  Kemitraan
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-paper/60">
              Kontak
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-paper/85">
              <li>{COMPANY.address}</li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="hover:text-primary-glow">
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                  className="hover:text-primary-glow"
                >
                  {COMPANY.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-paper/10 pt-8 text-xs text-paper/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} PT Sapphire Graha Investama. Seluruh hak cipta
            dilindungi.
          </p>
          <p className="font-display italic tracking-wide text-paper/70">
            Delivering More Virtue.
          </p>
        </div>
      </Container>
    </footer>
  );
}
