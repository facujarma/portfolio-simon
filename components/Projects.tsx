"use client";

import { useRef, useState } from "react";
import { projects } from "@/lib/content";

export function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? el.clientWidth) + 40;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const progress = max > 0 ? el.scrollLeft / max : 0;
    setActive(Math.round(progress * (projects.items.length - 1)));
  };

  return (
    <section id={projects.id} className="section scroll-mt-8">
      <div className="shell">
        <h2 className="heading">{projects.title}</h2>
      </div>

      <div className="shell">
        <div
          ref={track}
          onScroll={onScroll}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-10 overflow-x-auto pb-2"
        >
          {projects.items.map((project, i) => (
            <article key={i} className="w-[82vw] max-w-[44rem] shrink-0 snap-start">
              <h3 className="text-display font-bold leading-[0.95] tracking-tight">
                {project.name}
              </h3>

              <div className="mt-8 grid gap-6 sm:grid-cols-[1.15fr_1fr]">
                {/* TODO: imagen del proyecto */}
                <div className="aspect-[724/687] w-full bg-rule" />
                <p className="text-small leading-relaxed text-ink/70">{project.description}</p>
              </div>

              <p className="mt-5 text-small font-semibold">{project.year}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Controles del carrusel */}
      <div className="mt-12 bg-rule">
        <div className="shell flex items-center justify-between py-10 md:py-14">
          <button
            type="button"
            onClick={() => goTo(-1)}
            aria-label="Proyecto anterior"
            className="text-5xl leading-none transition-opacity hover:opacity-40 md:text-6xl"
          >
            ←
          </button>

          <span className="text-small uppercase tracking-[0.22em] text-ink/45">
            {String(active + 1).padStart(2, "0")} / {String(projects.items.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={() => goTo(1)}
            aria-label="Proyecto siguiente"
            className="text-5xl leading-none transition-opacity hover:opacity-40 md:text-6xl"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
