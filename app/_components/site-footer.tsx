import { DISCOVERY_PATH } from "./links";

const FOOTER_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Training", href: "/#training" },
  { label: "Workshops", href: "/#how-i-help" },
  { label: "Book", href: DISCOVERY_PATH },
];

export function SiteFooter({ className = "" }: { className?: string }) {
  return (
    <footer className={`bg-ink px-6 pb-14 md:px-12 xl:px-24 ${className}`}>
      <div className="mx-auto flex max-w-[1248px] flex-col gap-12">
        <aside className="flex flex-col gap-2 rounded-[14px] bg-ink-raised p-7 md:flex-row md:gap-6">
          <h2 className="text-sm leading-[26px] font-medium text-cream md:w-[220px] md:shrink-0">
            If you need help right now
          </h2>
          <p className="text-sm leading-[26px] text-on-dark">
            Grief coaching and education are supportive services and do not
            replace medical or mental health care. If you are in crisis or
            thinking about suicide, call or text 9-8-8 to reach the Suicide
            Crisis Helpline, any time. In an emergency, call 911.
          </p>
        </aside>
        <div className="flex flex-col gap-8 border-t border-rule-dark-subtle pt-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2.5">
            <span className="font-serif text-2xl leading-[30px] font-medium tracking-[0.28em] text-cream">
              HOLOS
            </span>
            <span className="font-serif text-xl leading-6 text-bronze-light italic">
              We do not heal in silence.
            </span>
          </div>
          <div className="flex flex-col gap-4 text-[13px] leading-4 text-on-dark-muted lg:flex-row lg:items-center lg:gap-9">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-9 gap-y-2">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition-colors hover:text-cream">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <span>© 2026 Holos Grief Coaching and Education, holosgrief.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
