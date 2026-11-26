import { cover } from "@/lib/content";

export function Cover() {
  return (
    <header className="shell flex min-h-[85vh] flex-col justify-center overflow-hidden py-24">
      <div className="relative w-fit">
        {/* Los dos bloques del isotipo: decorativos, detrás del nombre */}
        <span
          aria-hidden
          className="absolute -left-[1.5rem] -top-[3.5rem] h-[5rem] w-[10rem] bg-gradient-to-r from-mist/90 to-mist/25 sm:-top-[4rem] sm:h-[7.5rem] sm:w-[15rem]"
        />
        <span
          aria-hidden
          className="absolute left-[7rem] top-0 h-[7rem] w-[13rem] bg-gradient-to-r from-sand to-sand/40 sm:left-[9rem] sm:-top-[0.25rem] sm:h-[10.5rem] sm:w-[21rem]"
        />

        <p className="relative text-small font-medium uppercase tracking-[0.18em]">{cover.label}</p>
        <h1 className="relative mt-3 text-display font-bold leading-[0.95] tracking-tight">
          {cover.name}
        </h1>
      </div>

      <p className="mt-24 text-small italic text-ink/60 md:mt-32">
        {cover.credit.map((part, i) => (
          <span key={part} className="inline-block whitespace-nowrap">
            {i > 0 && <span className="mx-2 text-ink/30">•</span>}
            {part}
          </span>
        ))}
      </p>
    </header>
  );
}
