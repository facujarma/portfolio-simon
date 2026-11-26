import { projects } from "@/lib/content";

export function Projects() {
  return (
    <section id={projects.id} className="section scroll-mt-8">
      <div className="shell">
        <h2 className="heading">{projects.title}</h2>

        <div className="mt-14 space-y-24 md:mt-16 md:space-y-32">
          {projects.items.map((project, i) => {
            const flipped = i % 2 === 1;

            return (
              <article key={i} className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
                {/* Bloque del proyecto: título, imagen y año */}
                <div className={flipped ? "md:order-2" : ""}>
                  <h3 className="text-display font-bold leading-[0.95] tracking-tight">
                    {project.name}
                  </h3>

                  {/* TODO: imagen del proyecto */}
                  <div className="mt-8 aspect-[724/687] w-full bg-rule" />

                  <p className="mt-5 text-small font-semibold">{project.year}</p>
                </div>

                {/* Descripción: a la derecha del primero, a la izquierda del segundo */}
                <p
                  className={`max-w-md text-small leading-relaxed text-ink/70 md:pt-3 ${
                    flipped ? "md:order-1" : "md:justify-self-end"
                  }`}
                >
                  {project.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
