import Link from "next/link";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { COMPANY } from "@/lib/data";

export function CTA() {
  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-paper/80 p-10 backdrop-blur-md shadow-glass sm:p-16 lg:p-20">
          <div
            aria-hidden
            className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
          />

          <div className="relative grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <div>
              <Reveal>
                <Eyebrow>Mari bicara</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  Kemitraan yang
                  <br />
                  <span className="italic text-primary">memberi nilai lebih.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-mute sm:text-lg">
                  Investor, mitra strategis, atau calon pelanggan — tim kami siap
                  mendengar dan merancang kolaborasi terbaik bersama Anda.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-10 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-primary"
                  >
                    Hubungi via Email
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </a>
                  <a
                    href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-cream/60 px-6 py-3.5 text-sm font-medium text-ink backdrop-blur-md transition-colors duration-200 hover:bg-cream"
                  >
                    Telepon Kami
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <ul className="space-y-4">
                <ContactItem icon={<MapPin size={18} />} label="Kantor Pusat">
                  {COMPANY.address}
                </ContactItem>
                <ContactItem icon={<Mail size={18} />} label="Email">
                  <a href={`mailto:${COMPANY.email}`} className="hover:text-primary">
                    {COMPANY.email}
                  </a>
                </ContactItem>
                <ContactItem icon={<Phone size={18} />} label="Telepon">
                  <a
                    href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                    className="hover:text-primary"
                  >
                    {COMPANY.phone}
                  </a>
                </ContactItem>
                <li className="rounded-2xl border border-line bg-cream/60 p-5 backdrop-blur-sm">
                  <Link
                    href="/#pillars"
                    className="flex items-center justify-between text-sm font-medium text-ink hover:text-primary"
                  >
                    Lihat semua pilar bisnis
                    <ArrowRight size={16} />
                  </Link>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ContactItem({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4 rounded-2xl border border-line bg-cream/60 p-5 backdrop-blur-sm">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/15">
        {icon}
      </span>
      <div>
        <div className="text-xs font-medium uppercase tracking-[0.22em] text-mute">
          {label}
        </div>
        <div className="mt-1 text-sm leading-relaxed text-ink">{children}</div>
      </div>
    </li>
  );
}
