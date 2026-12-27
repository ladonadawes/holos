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
      <Link href="/" className="flex flex-col items-center gap-0.5" aria-label="Holos home">
        <span className="flex items-center gap-3.5">
          <HolosMark gradientId="holos-mark-nav" className="h-[42px] w-[58px] shrink-0" />
          <span className="font-serif text-[30px] leading-9 font-medium tracking-[0.28em] text-cream">
            HOLOS
          </span>
        </span>
        <span className="text-xs leading-4 tracking-[0.08em] text-cream">
          Grief coaching and education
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
          className="relative z-10 flex max-w-[760px] scroll-mt-8 flex-col gap-8 pt-20 outline-none lg:pt-[130px]"
        >
          <h1 className="max-w-[640px] font-serif text-[52px] leading-[56px] font-light tracking-[-0.015em] text-cream md:text-[76px] md:leading-[80px]">
            You can grieve while living fully.
          </h1>
          <div className="flex max-w-[720px] flex-col gap-5 text-[17px] leading-[30px] text-on-dark md:text-lg md:leading-[31px]">
            <p>
              One of the most profound teachings I encountered while navigating
              my own grief and studying grief was an idea shared by Nancy Levin:
              We are always whole, like the moon. At the time, I didn’t feel
              whole. I felt shattered by loss, as though pieces of me had been
              taken away. The idea that I was still whole even in the midst of
              my grief was difficult to comprehend. And yet, something about
              those words stayed with me. They gave me hope. They offered me a
              light to walk towards, a different way of seeing myself and what
              it might mean to live with loss.
            </p>
            <p>
              I began to understand that perhaps grief doesn’t take away our
              wholeness. Perhaps we can experience profound loss, carry the
              love and the longing that come with it, and still find our way
              towards a life that feels meaningful and full. It was from this
              realization that Holos was conceived. Holos represents wholeness.
              It is rooted in the belief that we are always whole, even when
              grief leaves us feeling anything but. We don’t have to leave our
              grief behind to rediscover ourselves. And we don’t have to put our
              lives on hold because someone or something we love is no longer
              here.
            </p>
            <p>
              I believe we can grieve and live. We can honor what we’ve lost
              while making room for what is still possible. And we can find our
              way forward not by forgetting, but by learning to carry our grief
              differently.
            </p>
            <p>
              I’m Ladona Dawes, a certified grief coach and educator. Having
              lived with loss for most of my life, I understand how isolating
              grief can feel. My work is grounded in compassion, connection,
              and the belief that we don’t have to navigate it alone. Through
              conversation, reflection, and purposeful action, I walk alongside
              people as they discover their own vision for moving forward,
              reconnect with what matters to them, and begin to rediscover
              their wholeness. We do not have to heal in silence. We can grieve
              while living fully.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-7 pt-2">
            <BookFirstConversationButton />
            <UnderlineLink href="#training" className="text-cream">
              My training
            </UnderlineLink>
          </div>
        </div>
        <HolosMark
          gradientId="holos-mark-hero"
          className="absolute top-[214px] -right-4 hidden w-[400px] lg:block xl:w-[520px]"
        />
      </div>
    </section>
  );
}
