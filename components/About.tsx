import { about } from "@/lib/content";

type Group =
  | { heading: string; items: { text: string; href?: string }[] }
  | { heading: string; rows: { term: string; detail: string }[] };

function GroupBlock({ group }: { group: Group }) {
  return (
    <div>
      <h3 className="text-eyebrow font-bold leading-none tracking-[-0.01em]">{group.heading}</h3>

      {"rows" in group ? (
        <dl className="mt-[0.95rem] space-y-[0.32rem] text-copy leading-[1.55] text-body">
          {group.rows.map((row) => (
            <div
              key={row.term}
              className="grid grid-cols-[minmax(0,12rem)_1fr] gap-x-[1rem]"
            >
              <dt>{row.term}</dt>
              <dd>{row.detail}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <ul className="mt-[0.95rem] space-y-[0.28rem] text-copy leading-[1.55] text-body">
          {group.items.map((item) => (
            <li key={item.text} className="w-fit">
              {item.href ? (
                <a
                  href={item.href}
                  className="underline decoration-line underline-offset-[0.18em] transition-colors hover:text-ink hover:decoration-ink"
                >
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
  const [contacto, educacion] = about.columns;
  const [intereses, herramientas] = [contacto.groups[1], educacion.groups[1]];

  // Orden de lectura del diseño: fila 1 (Contacto | Educación),
  // fila 2 (Intereses | Herramientas), fila 3 (Idiomas).
  const groups: Group[] = [
    contacto.groups[0],
    educacion.groups[0],
    intereses,
    herramientas,
    { heading: about.languages.heading, items: about.languages.items },
  ];

  return (
    <section className="pt-[clamp(6rem,50.7vw,53.57rem)]">
      <div className="shell grid gap-[clamp(2.5rem,3.5vw,3.5rem)] lg:grid-cols-[42.5%_1fr] lg:gap-0">
        <div>
        <h2 className="text-h2 font-bold leading-none tracking-[-0.02em]">{about.title}</h2>

          <figure className="mt-[clamp(0.6rem,0.45vw,0.5rem)] ml-[clamp(0rem,5.86vw,6.19rem)] w-[clamp(15rem,19.7vw,20.8rem)]">
            {/* TODO: reemplazar por la foto de perfil */}
            <div className="aspect-[333/490] w-full border-2 border-dashed border-dash" />
            <figcaption className="mt-[clamp(0.6rem,0.5vw,0.55rem)] -ml-[clamp(0rem,0.75vw,0.8rem)] w-[clamp(17rem,21.2vw,22.4rem)] text-center text-copy leading-[1.35] text-body">
              {about.bio}
            </figcaption>
          </figure>
        </div>

        <div className="grid grid-cols-1 gap-y-[clamp(2.5rem,4.2vw,4.43rem)] sm:grid-cols-2 lg:grid-cols-[43.4%_1fr] lg:gap-x-0 lg:pt-[1rem]">
          {groups.map((g) => (
            <GroupBlock key={g.heading} group={g} />
          ))}
        </div>
      </div>
    </section>
  );
}
