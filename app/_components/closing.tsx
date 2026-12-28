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
            I’m not here to fix you. I listen. I ask questions and we go at a
            pace that feels right for you.
          </p>
          <p className="max-w-[640px] text-[17px] leading-[30px]">
            There is no right or wrong way to grieve, and there is no timeline
            you need to follow. This is a space where you can come as you are,
            speak openly, sit in silence, ask questions, or simply be heard.
            Together we will explore what matters to you, gently uncover
            possibilities, and when you’re ready, begin to develop a vision for
            what moving forward might look like.
          </p>
          <p className="max-w-[640px] text-[17px] leading-[30px]">
            My role isn’t to tell you how to find your way. It’s to walk
            alongside you as you discover your own.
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
          <div className="flex max-w-[760px] flex-col gap-5 text-[17px] leading-[30px] text-on-dark">
            <p>
              If something you’ve read here resonates with you, I’d like to
              invite you to reach out.
            </p>
            <p>
              We can begin with a conversation, get to know one another, and
              explore what support might look like for you. There’s no pressure
              and no expectation, just a place to start. I’d love to hear from
              you.
            </p>
            <p>
              You can book a first conversation or email me directly. I
              personally read every message and usually respond within two
              working days. You are welcome here.
            </p>
          </div>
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
