import Image from "next/image";
import { team } from "@/lib/content";

export function TeamProjects() {
  return (
    <section id={team.id} className="section scroll-mt-8 bg-ink text-paper">
      <div className="shell">
        <h2 className="heading">{team.title}</h2>

        <div className="mt-16 space-y-16 md:mt-20 md:space-y-20">
          {team.entries.map((entry, i) => (
            <article key={entry.title} className={i > 0 ? "border-t border-paper/15 pt-16 md:pt-20" : ""}>
              <p className="text-small text-paper/50">{entry.eyebrow}</p>

              <h3 className="mt-4 flex items-center gap-4 text-display font-bold leading-[0.9] tracking-tight">
                {entry.title}
                {"icon" in entry && entry.icon && (
                  <Image
                    src={entry.icon}
                    alt=""
                    width={116}
                    height={114}
                    className="h-[0.62em] w-[0.62em] shrink-0 rounded-lg object-cover"
                  />
                )}
              </h3>

              {"subtitle" in entry && entry.subtitle && (
                <p className="mt-4 text-subhead font-semibold italic text-paper/80">
                  {entry.subtitle}
                </p>
              )}

              <p className="mt-8 max-w-2xl text-body leading-relaxed text-paper/65">{entry.body}</p>

              {"link" in entry && entry.link && (
                <a
                  href={entry.link.href}
                  className="mt-10 inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3 text-small text-paper/80 transition-colors hover:border-paper hover:text-paper"
                >
                  {entry.link.label}
                  <span aria-hidden>→</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
