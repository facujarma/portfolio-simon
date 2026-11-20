import { index } from "@/lib/content";

export function Index() {
  return (
    <section className="pt-[clamp(5rem,13.1vw,13.9rem)]">
      <div className="shell">
        <h2 className="text-h2 font-bold leading-none tracking-[-0.02em]">{index.title}</h2>

        <ol className="mt-[clamp(1rem,3.05vw,3.22rem)] space-y-[clamp(0.5rem,0.95vw,1rem)] pl-[clamp(0.5rem,6.05vw,6.375rem)]">
        {index.items.map((item) => (
            <li
              key={item.link}
              className="text-eyebrow font-bold leading-[1.2] tracking-[-0.01em]"
            >
              <a href={item.link}>{item.name}</a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
