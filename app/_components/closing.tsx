import { BookFirstConversationButton, CONTACT_EMAIL, UnderlineLink } from "./links";

export function Approach() {
  return (
    <section className="px-6 pt-8 pb-24 md:px-12 lg:pt-12 lg:pb-[130px] xl:px-24">
      <div className="mx-auto max-w-[1248px] xl:pl-60">
        <div className="flex max-w-[760px] flex-col gap-5">
          <h2 className="font-serif text-[36px] leading-[44px] font-semibold tracking-[-0.01em] text-heading md:text-[44px] md:leading-[52px]">
            My approach
          </h2>
          <p className="max-w-[640px] text-[18px] leading-7 font-semibold text-heading">
            Witnessing rather than fixing, listening rather than prescribing,
            accompanying rather than directing.
          </p>
          <p className="max-w-[640px] text-[17px] leading-[30px]">
            I believe grief deserves space: room for honest conversations,
            meaningful reflection, and the freedom to express what you’re
            experiencing without judgment or expectation.
          </p>
          <h3 className="max-w-[640px] font-serif text-[30px] leading-[36px] font-medium text-heading italic md:text-[35px] md:leading-[42px]">
            You won’t be rushed or told how you should grieve.
          </h3>
          <div className="flex max-w-[640px] flex-col gap-5 text-[17px] leading-[30px]">
            <p>
              There is no right or wrong way to grieve and no timeline you need
              to follow. You can come as you are, speak openly, sit in silence,
              ask questions, or simply be heard.
            </p>
            <p className="max-w-[640px] font-serif text-[30px] leading-[36px] font-medium text-heading italic md:text-[35px] md:leading-[42px]">
              Every person’s experience of grief is different, and your journey
              is uniquely your own.
            </p>
            <p>
              I meet you where you are with compassion, curiosity, and respect.
              Together we will explore what matters to you, gently uncover
              possibilities, and when you’re ready, begin to shape a vision for
              what moving forward might look like.
            </p>
            <p>
              My role isn’t to tell you how to find your way; it’s to walk
              alongside you as you discover your own.
            </p>
            <p className="mt-2 text-[20px] leading-7 font-extrabold text-white">
              <span className="font-black text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.55)]">
                We
              </span>{" "}
              do not heal in silence.
            </p>
          </div>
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
              We can take some time to understand what you’re carrying and
              explore what support might look like for you. There’s no pressure
              and no expectation, just a place to start. I’d love to hear from
              you.
            </p>
            <p>
              Let’s begin with a conversation. Or you can email me directly. I
              personally read every message and respond within two
              working days. <strong>You are welcome here.</strong>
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
