import Image from "next/image";
import { selected } from "@/lib/content";

function Rule({ className = "" }: { className?: string }) {
  return <hr className={`border-0 border-t border-line ${className}`} />;
}

export function Selected() {
  return (
    <section className="pt-[clamp(4rem,6.5vw,6.83rem)]">
      <div className="shell">
        <h2 className="text-h2 font-bold leading-none tracking-[-0.02em]">{selected.title}</h2>
        <Rule className="mt-[clamp(0.75rem,1.1vw,1.15rem)]" />

        {selected.entries.map((entry, i) => {
          const withImages = "images" in entry && entry.images;

          return (
            <article key={entry.title} className="pt-[clamp(2.5rem,6.27vw,6.58rem)]">
              <p className="text-eyebrow font-bold leading-none">{entry.eyebrow}</p>

              <h3
                className={`mt-[clamp(0.75rem,1.5vw,1.55rem)] flex items-center gap-[0.25em] text-feature font-bold leading-[0.75] tracking-[-0.045em] ${
                  i === 1 ? "italic tracking-[-0.035em]" : ""
                }`}
              >
                {entry.title}
                {"icon" in entry && entry.icon && (
                  <Image
                    src={entry.icon}
                    alt=""
                    width={110}
                    height={110}
                    className="h-[0.95em] w-[0.95em] shrink-0 rounded-[0.12em] object-cover"
                  />
                )}
              </h3>

              {"subtitle" in entry && entry.subtitle && (
                <p className="mt-[clamp(0.5rem,1.15vw,1.2rem)] max-w-[21.5rem] text-eyebrow font-semibold italic leading-[1.05]">
                  {entry.subtitle}
                </p>
              )}

              {withImages ? (
                <div className="mt-[clamp(1rem,2.07vw,2.19rem)] grid gap-[clamp(2rem,3.3vw,3.4rem)] lg:grid-cols-[44.3%_1fr]">
                  <div className="grid grid-cols-2 gap-[clamp(0.5rem,1vw,1.05rem)]">
                    {entry.images!.map((img) => (
                      <figure key={img.caption}>
                        <Image
                          src={img.src}
                          alt={`${entry.title} — ${img.caption}`}
                          width={320}
                          height={478}
                          sizes="(min-width: 1024px) 21vw, 46vw"
                          className="aspect-[320/478] w-full object-cover"
                        />
                        <figcaption className="mt-[0.55em] text-caption text-body">
                          &quot;{img.caption}&quot;
                        </figcaption>
                      </figure>
                    ))}
                  </div>

                  <div className="flex flex-col items-start gap-[clamp(1.25rem,2.2vw,2.3rem)] lg:items-end lg:justify-between lg:text-right">
                    <div className="space-y-[1.05em] text-copy leading-[1.55] text-body lg:max-w-[43.6rem] lg:text-right">
                      {entry.body.map((p, k) => (
                        <p key={k}>{p}</p>
                      ))}
                    </div>

                    {"link" in entry && entry.link && (
                      <a
                        href={entry.link.href}
                        className="inline-flex items-center gap-[0.55em] rounded-full border border-line px-[1.55em] py-[0.7em] text-caption text-soft transition-colors hover:border-ink hover:text-ink"
                      >
                        {entry.link.label}
                        <span aria-hidden>→</span>
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <div className="mt-[clamp(0.6rem,0.85vw,0.9rem)] max-w-[62.5rem] space-y-[1.05em] text-copy leading-[1.55] text-body">
                  {entry.body.map((p, k) => (
                    <p key={k} className="underline decoration-line decoration-1 underline-offset-[0.22em]">
                      {p}
                    </p>
                  ))}
                </div>
              )}

              {i === 0 && <Rule className="mt-[clamp(2.5rem,7.9vw,8.3rem)]" />}
            </article>
          );
        })}
      </div>
    </section>
  );
}
