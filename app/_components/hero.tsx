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
    <section className="overflow-clip bg-ink px-6 pt-9 pb-6 md:px-12 xl:px-24">
      <div className="relative mx-auto max-w-[1248px]">
        <SiteHeader />
        <div
          id="main"
          tabIndex={-1}
          className="relative z-10 flex max-w-[760px] scroll-mt-8 flex-col gap-8 pt-20 outline-none lg:pt-[130px]"
        >
          <p className="-mb-5 font-serif text-[36px] leading-[44px] font-semibold text-cream md:text-[44px] md:leading-[52px]">
            The Holos Philosophy
          </p>
          <h1 className="max-w-[640px] font-serif text-[34px] leading-[40px] font-light tracking-[-0.015em] text-cream md:text-[48px] md:leading-[54px]">
            You can grieve while living fully.
          </h1>
          <div className="flex max-w-[720px] flex-col gap-5 text-[17px] leading-[30px] text-on-dark md:text-lg md:leading-[31px]">
            <p>
              One of the most profound teachings I encountered while navigating
              my own grief and studying grief was an idea shared by Nancy Levin:
              {" "}
              <strong className="text-[1.12em] font-extrabold text-white">
                We are always whole, like the moon.
              </strong>{" "}
              At the time, I didn’t feel whole. I felt shattered by loss, as
              though pieces of me had been taken away. The idea that I was
              still whole even in the midst of my grief was difficult to
              comprehend. And yet, something about
              those words stayed with me. They gave me hope, a light to walk
              towards, and a different way of seeing myself and
              what it might mean to live with loss.
            </p>
            <p>
              Through my own experiences of loss and years of learning about
              grief, I began to understand that perhaps grief doesn’t take
              away our wholeness. We can experience profound loss, carry the
              love and longing that come with it, and still find our way
              towards a life that feels meaningful and fulfilling.
            </p>
            <p>It was from this realization that Holos was conceived.</p>
            <p>Holos represents wholeness.</p>
            <p>
              It is rooted in the belief that we’re always whole, even when
              grief leaves us feeling anything but. We don’t have to leave our
              grief behind to rediscover ourselves, and we don’t have to put our
              lives on hold because someone or something we love is no longer
              here.
            </p>
            <p>
              I believe we can grieve and live fully. We can honor what we’ve
              lost while making room for what is still possible. We can find our way
              forward, not by forgetting, but by learning to carry our grief
              differently.
            </p>
            <p>
              Through conversation, reflection, and purposeful action, I walk
              alongside people as they reconnect with what matters to them,
              develop a vision for moving forward, and begin to see possibilities
              they may not have imagined.
            </p>
            <p>
              I’m Ladona Dawes, a certified grief coach and educator. Having
              lived with loss for much of my life, I understand how isolating
              grief can feel. My work is grounded in compassion, connection,
              and the belief that we don’t have to navigate grief alone. It is
              a privilege to walk alongside others as they find their own way
              forward.
            </p>
            <p className="mt-2 text-[22px] leading-8 font-extrabold text-white">
              We do not heal in silence.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-7 pt-2">
            <BookFirstConversationButton />
            <UnderlineLink href="#training" className="text-cream">
              My training
            </UnderlineLink>
          </div>
          <div
            aria-hidden="true"
            className="mt-6 aspect-[5/6] w-60 rounded-[27px] bg-cream ring-1 ring-bronze/40 md:w-72"
          />
        </div>
        <HolosMark
          gradientId="holos-mark-hero"
          className="absolute top-[214px] -right-4 hidden w-[400px] lg:block xl:w-[520px]"
        />
      </div>
    </section>
  );
}
