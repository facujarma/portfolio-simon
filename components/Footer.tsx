import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-ink py-16 text-paper md:py-24">
      <div className="shell grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="space-y-2">
          <p className="text-display font-bold leading-[1.05] tracking-tight text-sand">
            {footer.lead}
          </p>
          <p className="text-display font-bold leading-[1.05] tracking-tight text-mist">
            {footer.action}
          </p>
        </div>

        <ul className="space-y-3 text-body text-paper/70 md:border-l md:border-paper/15 md:pl-16">
          {footer.contacts.map((contact) => (
            <li key={contact.label}>
              <a
                href={contact.href}
                className="transition-colors hover:text-paper hover:underline hover:underline-offset-4"
              >
                {contact.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
