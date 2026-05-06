import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { COMPANY, VALUES } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <Eyebrow>Tentang SGI</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
                Sebuah ekosistem,
                <br />
                <span className="italic text-primary">empat pilar nilai.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-mute sm:text-lg">
                Berakar di {COMPANY.headquarters} sejak {COMPANY.founded}, SGI tumbuh dari
                satu kawasan hunian menjadi grup multi-sektor yang melayani Indonesia.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.22em] text-mute">
                    Berdiri
                  </dt>
                  <dd className="mt-2 font-display text-2xl text-ink">{COMPANY.founded}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.22em] text-mute">
                    Pusat
                  </dt>
                  <dd className="mt-2 font-display text-2xl text-ink">Purwokerto</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div id="values" className="space-y-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <article className="group relative overflow-hidden rounded-3xl border border-line bg-paper/80 p-7 backdrop-blur-md transition-all duration-500 hover:-translate-y-0.5 hover:bg-paper hover:shadow-card sm:p-9">
                  <div className="flex items-start gap-6">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 font-display text-sm text-primary ring-1 ring-primary/15">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl leading-tight text-ink sm:text-[1.7rem]">
                        {v.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-mute">
                        {v.body}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-primary/0 blur-3xl transition-colors duration-500 group-hover:bg-primary/15"
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
