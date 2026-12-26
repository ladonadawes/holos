import { BookFirstConversationButton, CONTACT_EMAIL, UnderlineLink } from "./links";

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
      <div className="mx-auto max-w-[1248px]">
        <div className="flex flex-col gap-8">
          <h2 className="font-serif text-[48px] leading-[54px] font-light tracking-[-0.015em] text-cream md:text-[64px] md:leading-[70px]">
            You don’t have to do this alone.
          </h2>
          <p className="text-[17px] leading-[30px] text-on-dark">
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
      </div>
    </section>
  );
}
