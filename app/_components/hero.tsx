import Link from "next/link";
import { HolosMark } from "./holos-mark";
import { BookFirstConversationButton, DISCOVERY_PATH, UnderlineLink } from "./links";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "How I help", href: "#how-i-help" },
  { label: "Training", href: "#training" },
  { label: "Workshops", href: "#how-i-help" },
];

function SiteHeader() {
  return (
    <header className="flex items-center justify-between gap-6">
      <Link href="/" className="flex items-center gap-3.5" aria-label="Holos home">
        <HolosMark gradientId="holos-mark-nav" className="h-[35px] w-12 shrink-0" />
        <span className="font-serif text-[26px] leading-8 font-medium tracking-[0.28em] text-cream">
          HOLOS
        </span>
      </Link>
      <nav className="flex items-center gap-10">
        <ul className="hidden items-center gap-10 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm leading-[18px] text-on-dark-nav transition-colors hover:text-cream"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <Link
          href={DISCOVERY_PATH}
          className="rounded-[10px] border border-bronze px-[22px] py-[11px] text-sm leading-[18px] text-cream transition-colors hover:bg-bronze hover:text-ink"
        >
          <span className="sm:hidden">Book</span>
          <span className="hidden sm:inline">Book a conversation</span>
        </Link>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section className="overflow-clip bg-ink px-6 pt-9 pb-24 md:px-12 lg:pb-[140px] xl:px-24">
      <div className="relative mx-auto max-w-[1248px]">
        <SiteHeader />
        <div
          id="main"
          tabIndex={-1}
          className="relative z-10 flex max-w-[680px] scroll-mt-8 flex-col gap-8 pt-20 outline-none lg:pt-[130px]"
        >
          <h1 className="max-w-[640px] font-serif text-[52px] leading-[56px] font-light tracking-[-0.015em] text-cream md:text-[76px] md:leading-[80px]">
            You can grieve while living fully.
          </h1>
          <p className="max-w-[540px] text-[17px] leading-[30px] text-on-dark md:text-lg md:leading-[31px]">
            I’m Ladona Dawes, a certified grief coach and educator. I’ve lived
            with loss for much of my life, and I now work with people who are
            finding their way through theirs.
          </p>
          <div className="flex flex-wrap items-center gap-7 pt-2">
            <BookFirstConversationButton />
            <UnderlineLink href="#training" className="text-cream">
              My training
            </UnderlineLink>
          </div>
          <p className="max-w-[520px] border-t border-rule-hero pt-6 text-sm leading-6 text-on-dark-muted">
            Certified Grief Coach and Grief Educator through Grief.com, trained
            by David Kessler and Nancy Levin. I also hold separate end-of-life
            doula certifications through Douglas College and Home Hospice
            Association.
          </p>
        </div>
        <HolosMark
          gradientId="holos-mark-hero"
          className="absolute top-[214px] -right-4 hidden w-[400px] lg:block xl:w-[520px]"
        />
      </div>
    </section>
  );
}
