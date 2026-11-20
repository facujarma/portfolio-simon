import { projects } from "@/lib/content";

export function Projects() {
  return (
    <section className="pt-[clamp(4rem,11.15vw,11.77rem)]">
      <div className="shell">
        <h2 className="text-h2 font-bold leading-none tracking-[-0.02em]">{projects.title}</h2>

        <div className="mt-[clamp(1rem,1.9vw,2rem)] grid items-start gap-[clamp(2rem,3.5vw,3.7rem)] lg:grid-cols-[48.8%_1fr]">
          <div>
            <h3 className="text-h3 font-bold leading-[0.9] tracking-[-0.035em]">
              {projects.name}
            </h3>
            {/* TODO: imagen del proyecto */}
            <div className="mt-[clamp(1.25rem,1.8vw,1.9rem)] aspect-[723/687] w-full bg-placeholder" />
            <p className="mt-[clamp(1.25rem,2.35vw,2.48rem)] text-eyebrow font-bold leading-none">
              {projects.year}
            </p>
          </div>

          <div className="max-w-[46.5rem] space-y-[1.15em] text-right text-copy leading-[1.55] text-body lg:ml-auto">
            {projects.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
