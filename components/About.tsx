import Image from "next/image";
import { about } from "@/lib/content";

type Group =
  | { heading: string; items: { text: string; href?: string }[] }
  | { heading: string; rows: { term: string; detail: string }[] };

function GroupBlock({ group }: { group: Group }) {
  return (
    <div>
      <h3 className="eyebrow">{group.heading}</h3>

      {"rows" in group ? (
        <dl className="mt-3 space-y-1 text-small text-ink/75">
          {group.rows.map((row) => (
            <div key={row.term} className="grid grid-cols-[7.5rem_1fr] gap-4">
              <dt>{row.term}</dt>
              <dd>{row.detail}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <ul className="mt-3 space-y-1 text-small text-ink/75">
          {group.items.map((item) => (
            <li key={item.text}>
              {item.href ? (
                <a href={item.href} className="underline decoration-rule transition-colors hover:text-ink hover:decoration-ink">
                  {item.text}
                </a>
              ) : (
                item.text
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function About() {
  const [left, right] = about.columns;

  return (
    <section id={about.id} className="shell section scroll-mt-8">
      <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        {/* Foto + bio */}
        <div>
          <h2 className="heading">{about.title}</h2>

          <figure className="mt-8 w-full max-w-sm">
            <Image
              src={about.photo.src}
              alt={about.photo.alt}
              width={720}
              height={960}
              sizes="(min-width: 1024px) 24rem, 90vw"
              className="aspect-[3/4] w-full object-cover"
            />
            <figcaption className="mt-4 text-small leading-relaxed text-ink/65">
              {about.bio}
            </figcaption>
          </figure>
        </div>

        {/* Datos en dos columnas */}
        <div className="grid gap-x-16 gap-y-12 sm:grid-cols-2">
          <GroupBlock group={left[0]} />
          <GroupBlock group={right[0]} />
          <GroupBlock group={left[1]} />
          <GroupBlock group={right[1]} />
          <div className="sm:col-span-2">
            <h3 className="eyebrow">{about.languages.heading}</h3>
            <p className="mt-3 text-small text-ink/75">{about.languages.items.join(" · ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
