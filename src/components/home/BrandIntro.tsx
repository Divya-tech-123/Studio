import { RevealImage } from "@/components/animations/RevealImage";
import { Stagger } from "@/components/animations/Stagger";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";

const facts = [
  { k: "6", v: "disciplines under one roof" },
  { k: "7", v: "clear stages, start to finish" },
  { k: "1", v: "point of contact for you" },
];

export function BrandIntro() {
  return (
    <section className="py-20 lg:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionLabel>About Studio R</SectionLabel>
          <h2 className="type-lg mt-4">More than design. A complete build partner.</h2>
          <p className="lede mt-6 text-body">
            Studio R is an integrated design-build company. Our architects, engineers, site teams and interior designers work from one brief and one plan â€” so what
            is drawn is what gets built.
          </p>
          <p className="mt-4 text-body/85">
            Where specialist trades are needed, we bring in trusted partners and coordinate them for you. You get one team to talk to, from the first sketch to the day
            you move in.
          </p>
          <Stagger className="mt-10 grid grid-cols-3 gap-3">
            {facts.map((f) => (
              <div key={f.v} data-stagger className="rounded-xl bg-sand p-4 sm:p-5">
                <p className="font-serif text-4xl font-normal text-ink sm:text-5xl">{f.k}</p>
                <p className="mt-1 text-sm leading-snug text-muted">{f.v}</p>
              </div>
            ))}
          </Stagger>
          <TextLink href="/about" className="mt-8">
            More about us
          </TextLink>
        </div>
        <div className="relative">
          <RevealImage src="/images/interior-warm.png
" alt="Warm timber-lined living space â€” visualisation" className="aspect-[4/5] w-full overflow-hidden rounded-2xl sm:aspect-[5/4] lg:aspect-[4/5]" sizes="(min-width:1024px) 45vw, 100vw" label="Visualisation" parallax={6} />
          <div className="absolute -bottom-6 -left-4 hidden max-w-[15rem] rounded-xl border border-line bg-white p-4 shadow-[0_18px_40px_-28px_rgba(16,16,16,0.45)] sm:block lg:-left-10">
            <p className="text-sm font-semibold text-ink">Design + build together</p>
            <p className="mt-1 text-sm text-muted">Fewer surprises on site, because buildability is checked while we design.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
