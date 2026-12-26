import { BookFirstConversationButton, CONTACT_EMAIL, DISCOVERY_PATH, UnderlineLink } from "./links";

export function Approach() {
  return (
    <section className="px-6 py-24 md:px-12 lg:py-[130px] xl:px-24">
      <div className="mx-auto max-w-[1248px] xl:pl-60">
        <div className="flex max-w-[760px] flex-col gap-7">
          <h2 className="font-serif text-[40px] leading-[48px] tracking-[-0.01em] text-heading md:text-[52px] md:leading-[60px]">
            You won’t be rushed or told how you <em>should</em> grieve.
          </h2>
          <p className="max-w-[640px] text-[17px] leading-[30px]">
            I’m not here to fix you or hand you a plan. I listen, I ask
            questions, and we go at a pace that feels right to you. You don’t
            need to feel a certain way or reach a certain point before you get
            in touch.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ClosingInvitation() {
  return (
    <section
      id="contact"
      className="scroll-mt-8 bg-ink px-6 pt-24 pb-20 md:px-12 lg:pt-[150px] lg:pb-[120px] xl:px-24"
    >
      <div className="mx-auto flex max-w-[1248px] flex-col gap-16 lg:flex-row lg:items-start lg:gap-20 xl:gap-[120px]">
        <div className="flex flex-col gap-8 lg:w-[560px] lg:shrink-0 xl:w-[640px]">
          <h2 className="font-serif text-[48px] leading-[54px] font-light tracking-[-0.015em] text-cream md:text-[64px] md:leading-[70px]">
            You don’t have to do this alone.
          </h2>
          <p className="max-w-[540px] text-[17px] leading-[30px] text-on-dark">
            If you’d like to talk, you can book a time or email me directly. I
            read every message myself and usually reply within [two working
            days].
          </p>
          <div className="flex flex-wrap items-center gap-7 pt-2">
            <BookFirstConversationButton />
            <UnderlineLink href={`mailto:${CONTACT_EMAIL}`} className="text-cream">
              {CONTACT_EMAIL}
            </UnderlineLink>
          </div>
        </div>
        <div className="flex w-full flex-col lg:pt-4">
          <h3 className="pb-5 font-serif text-[28px] leading-[34px] font-medium text-cream">
            The practical side
          </h3>
          <p className="border-t border-rule-dark py-4 text-[15px] leading-7 text-on-dark">
            Sessions are 60 minutes, by video or in person in the GTA.
          </p>
          <p className="border-y border-rule-dark py-4 text-[15px] leading-7 text-on-dark">
            The first conversation is a chance to see whether working together
            feels right. There’s no obligation to continue.
          </p>
        </div>
      </div>
    </section>
  );
}

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Training", href: "#training" },
  { label: "Workshops", href: "#how-i-help" },
  { label: "Book", href: DISCOVERY_PATH },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink px-6 pb-14 md:px-12 xl:px-24">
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
