import { extras } from "@/lib/content";

export function Extras() {
  return (
    <section id={extras.id} className="section scroll-mt-8 bg-cream">
      <div className="shell">
        <h2 className="heading">{extras.title}</h2>
        <p className="mt-8 max-w-3xl text-body leading-relaxed text-ink/70">{extras.body}</p>
      </div>
    </section>
  );
}
