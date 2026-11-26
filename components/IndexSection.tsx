import { index } from "@/lib/content";

export function IndexSection() {
  return (
    <section id="indice" className="section bg-cream">
      <div className="shell grid gap-8 md:grid-cols-[minmax(0,1fr)_2fr]">
        <h2 className="heading">{index.title}</h2>

        <ol className="space-y-2 md:pl-16">
          {index.items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-block text-subhead font-semibold text-ink/80 transition-colors hover:text-ink hover:underline hover:underline-offset-4"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
