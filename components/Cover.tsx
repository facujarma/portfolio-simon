import { cover } from "@/lib/content";

export function Cover() {
  return (
    <section className="pt-[clamp(9rem,32.9vw,34.75rem)]">
      <div className="shell">
        <div className="relative inline-block text-name">
          {/* Bloques de color: decorativos, dimensionados en em respecto del nombre */}
          <span
            aria-hidden
            className="grain absolute left-[0.32em] top-[-1.45em] h-[2.17em] w-[4.37em] bg-linear-to-r from-slate-a to-slate-b"
          />
          <span
            aria-hidden
            className="grain absolute left-[2.52em] top-[-0.35em] h-[2.93em] w-[6.28em] bg-linear-to-r from-peach-a to-peach-b"
          />

          <p className="relative text-label font-medium leading-none tracking-[0.01em]">
            {cover.label}
          </p>
          <h1 className="relative mt-[0.27em] font-bold leading-[0.95] tracking-[0.008em]">
            {cover.name}
          </h1>
        </div>

        <p className="credit mt-[clamp(4rem,19.2vw,20.3rem)] text-copy text-body">
          {cover.credit.map((part, i) => (
            <span key={part}>
              {i > 0 && <span className="mx-[0.5em]">•</span>}
              {part}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
