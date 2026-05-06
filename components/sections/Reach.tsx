import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const CITIES = [
  { name: "Purwokerto", note: "Kantor Pusat" },
  { name: "Bumiayu", note: "Property" },
  { name: "Purbalingga", note: "Property · Beauty" },
  { name: "Banjarnegara", note: "Property" },
  { name: "Tegal", note: "Property" },
  { name: "Slawi", note: "Beauty" },
  { name: "Pemalang", note: "Beauty" },
  { name: "Indramayu", note: "Property" },
  { name: "Cirebon", note: "Property" },
];

export function Reach() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 text-paper sm:py-36">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(15,118,110,0.4),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(201,169,110,0.18),transparent_50%)]"
      />
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Reveal>
              <Eyebrow className="text-primary-glow">
                <span className="h-px w-8 bg-primary-glow/60" />
                Jangkauan
              </Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-paper sm:text-5xl">
                Akar lokal.
                <br />
                <span className="italic text-primary-glow">Skala nasional.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-paper/70 sm:text-lg">
                Hadir di sembilan kota di Jawa Tengah dan Jawa Barat — dengan rencana
                ekspansi yang terukur dan disiplin terhadap lokasi-lokasi strategis baru.
              </p>
            </Reveal>
          </div>

          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-paper/10 sm:grid-cols-3">
            {CITIES.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.03}>
                <li className="group flex flex-col gap-1 bg-ink p-6 transition-colors duration-300 hover:bg-ink-soft sm:p-7">
                  <span className="font-display text-2xl text-paper sm:text-3xl">
                    {c.name}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-paper/55">
                    {c.note}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
