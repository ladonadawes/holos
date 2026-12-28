export function Intro() {
  return (
    <section
      id="about"
      className="scroll-mt-8 px-6 pt-24 pb-24 md:px-12 lg:pt-[150px] lg:pb-[140px]"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-9">
        <p className="-mb-6 font-serif text-[36px] leading-[44px] font-semibold text-heading md:text-[44px] md:leading-[52px]">
          Understanding grief
        </p>
        <h2 className="font-serif text-[28px] leading-[36px] font-semibold tracking-[-0.01em] text-heading md:text-[36px] md:leading-[44px]">
          Grief is part of being human. It deserves to be understood and no one
          should have to carry it alone.
        </h2>
        <div className="flex flex-col gap-6 text-[17px] leading-[30px]">
          <p>
            Grief is not something to overcome, fix or hide. It is an experience
            that deserves to be acknowledged, witnessed and accompanied.
          </p>
          <p>
            There is no right way to grieve, no timetable to follow, and no
            point at which you should feel you must be over it. Every person’s
            experience is different. Grief hurts because the person or
            something you have lost mattered. It can change how we see
            ourselves, our relationships, and the world around us, leaving us
            feeling fragmented, lost, or alone.
          </p>
          <p>
            Alongside the pain of loss, many of us carry other layers: the
            endless what-ifs, guilt, regret, unanswered questions, fear of
            forgetting, and the pressure to be strong or return to who we were
            before. Sometimes these layers weigh as heavily as the loss itself.
          </p>
          <p>But grief does not have to become the only story of our lives.</p>
          <p>
            At Holos, I believe we can learn to understand our grief, recognize
            some of the additional suffering we carry, and discover ways to
            live meaningfully alongside our losses.
          </p>
          <p className="font-bold text-heading">
            We are always whole, even in grief.
          </p>
          <p>
            Grief can make us feel as though we have been broken into pieces,
            yet we do not have to leave our grief behind to rediscover ourselves.
          </p>
          <p>
            We can honor what we have lost while remaining connected to what
            matters, making room for love, connection, joy, and purpose.
          </p>
          <p>
            We can grieve and live. We can move forward not by forgetting, but
            by learning to carry our grief differently.
          </p>
        </div>
      </div>
    </section>
  );
}

const SUPPORT_AREAS = [
  "Bereavement and the death of someone you love",
  "Anticipatory grief and the uncertainty of impending loss",
  "Estrangement and relationship loss",
  "Life transitions, changing identities and the loss of familiar roles",
  "Legacy, meaning-making and reflection",
  "Death literacy and end-of-life education",
];

export function WhoISupport() {
  return (
    <section className="px-6 pt-12 pb-24 md:px-12 lg:pt-20 lg:pb-40 xl:px-24">
      <div className="mx-auto flex max-w-[1248px] flex-col gap-10 lg:flex-row lg:gap-16 xl:gap-[120px]">
        <div className="flex flex-col gap-5 lg:w-[480px] lg:shrink-0 xl:w-[560px]">
          <h3 className="font-serif text-[36px] leading-[44px] font-semibold text-heading md:text-[44px] md:leading-[52px]">
            Who I support
          </h3>
          <p className="max-w-[460px] text-base leading-7 text-muted">
            Grief takes many forms, and not every loss is recognized or
            understood by the people around us.
          </p>
          <p className="max-w-[460px] text-base leading-7 text-muted">
            Holos offers education, coaching, and companionship for people
            navigating experiences such as:
          </p>
        </div>
        <div className="w-full">
          <ul className="w-full border-t border-rule">
            {SUPPORT_AREAS.map((area) => (
              <li
                key={area}
                className="border-b border-rule py-[18px] text-[17px] leading-[30px] text-heading"
              >
                {area}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[560px] text-base leading-7 text-muted">
            I also create opportunities for learning and connection through
            workshops and community programming.
          </p>
        </div>
      </div>
    </section>
  );
}
