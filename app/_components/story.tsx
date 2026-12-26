import Image, { type StaticImageData } from "next/image";
import companionshipImage from "../../public/images/services/companionship.jpg";
import coachingImage from "../../public/images/services/grief-coaching.jpg";
import educationImage from "../../public/images/services/grief-education.jpg";
import workshopsImage from "../../public/images/services/workshops.jpg";

export function Intro() {
  return (
    <section className="px-6 pt-24 pb-24 md:px-12 lg:pt-[150px] lg:pb-[140px]">
      <div className="mx-auto flex max-w-[768px] flex-col gap-9">
        <h2 className="font-serif text-[34px] leading-[42px] tracking-[-0.01em] text-heading md:text-[44px] md:leading-[54px]">
          Grief is part of being human. It deserves to be understood, and no one
          should have to carry it alone.
        </h2>
        <div className="flex flex-col gap-6 text-[17px] leading-[30px]">
          <p>
            Loss can change how you see yourself, the people around you and the
            world. Many people tell me they feel fragmented, or alone in it even
            when others are close by. That pain is real, and I won’t pretend I
            can take it away.
          </p>
          <p>
            What I can offer is time, attention and an understanding of how
            grief works. With that, many people find they can carry their loss
            and still live a life that feels like their own.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Founder() {
  return (
    <section id="about" className="scroll-mt-8 px-6 pb-24 md:px-12 lg:pb-40 xl:px-24">
      <div className="mx-auto flex max-w-[1248px] flex-col gap-12 lg:flex-row lg:items-center lg:gap-16 xl:gap-28">
        <div
          aria-hidden="true"
          className="aspect-[13/16] w-full max-w-[520px] shrink-0 rounded-[20px] bg-linear-160 from-portrait-from to-portrait-to lg:w-[440px] xl:w-[520px]"
        />
        <div className="flex flex-col gap-[26px]">
          <h2 className="font-serif text-[40px] leading-[46px] text-heading md:text-[52px] md:leading-[58px]">
            Why I do this work
          </h2>
          <p className="text-[17px] leading-[30px]">
            I’ve been through several losses, a difficult childhood and years of
            grief that didn’t seem to ease. For a long time I carried it without
            really understanding it, and I know how isolating that can be.
          </p>
          <p className="text-[17px] leading-[30px]">
            Things began to shift when I learned more about grief and when
            someone finally listened to me without trying to fix anything. I
            started Holos to offer other people that same kind of space. I’m
            also living with anticipatory grief right now, so this work is still
            personal for me.
          </p>
          <div className="flex flex-col gap-1 pt-3">
            <span className="font-serif text-[30px] leading-9 text-heading italic">
              Ladona Dawes
            </span>
            <span className="text-sm leading-[18px] text-muted">
              Certified Grief Coach and Grief Educator, End-of-life Doula
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

type Service = {
  title: string;
  image: StaticImageData;
  imageAlt: string;
  description: string;
};

const SERVICES: Service[] = [
  {
    title: "Grief coaching",
    image: coachingImage,
    imageAlt: "Two cups of tea on a wooden table by a sunlit window",
    description:
      "One-to-one sessions where we look at what you are carrying, including the expectations you or others have put on your grief, and what might help you live alongside it.",
  },
  {
    title: "Grief education",
    image: educationImage,
    imageAlt: "An open book beside a stack of books on a linen-covered table",
    description:
      "Clear explanations of how grief works and why it can affect sleep, memory, relationships and your sense of who you are. Understanding this often makes people feel less alone.",
  },
  {
    title: "Companionship",
    image: companionshipImage,
    imageAlt: "Two people sitting together on a park bench among autumn trees",
    description:
      "Sometimes you don’t need advice. You need someone to sit with you and listen while you talk about the person you lost. I can do that.",
  },
  {
    title: "Workshops and community",
    image: workshopsImage,
    imageAlt: "A bright room with chairs gathered in a circle among plants",
    description:
      "Small group sessions to learn about grief and meet others who understand. Upcoming dates are listed on the Workshops page.",
  },
];

export function Services() {
  return (
    <section id="how-i-help" className="scroll-mt-8 px-6 pb-24 md:px-12 lg:pb-40 xl:px-24">
      <div className="mx-auto flex max-w-[1248px] flex-col gap-10">
        <h2 className="font-serif text-[40px] leading-[46px] text-heading md:text-[52px] md:leading-[58px]">
          How I can help
        </h2>
        <ul className="border-t border-rule">
          {SERVICES.map((service) => (
            <li
              key={service.title}
              className="grid gap-x-12 gap-y-3 border-b border-rule py-8 md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[380px_minmax(0,440px)_300px] lg:justify-between"
            >
              <h3 className="font-serif text-[30px] leading-9 font-medium text-heading md:col-start-1 md:row-start-1 md:self-end lg:self-center">
                {service.title}
              </h3>
              <p className="text-base leading-7 md:col-start-1 md:row-start-2 md:self-start lg:col-start-2 lg:row-start-1 lg:self-center">
                {service.description}
              </p>
              <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-[14px] md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 lg:col-start-3 lg:row-span-1">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 300px, (min-width: 768px) 260px, 100vw"
                  className="object-cover"
                />
                <div aria-hidden="true" className="photo-overlay absolute inset-0" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section className="bg-ink px-6 py-24 md:px-12 lg:py-[120px] xl:px-24">
      <div className="mx-auto flex max-w-[1248px] flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-24">
        <h2 className="max-w-[560px] font-serif text-[44px] leading-[50px] font-light tracking-[-0.01em] text-cream md:text-[56px] md:leading-[62px] lg:shrink-0">
          We are always whole, even in grief.
        </h2>
        <p className="max-w-[560px] text-[17px] leading-[30px] text-on-dark lg:pt-2">
          Grief can make you feel as if you’ve been broken into pieces. I
          believe that something whole remains, even when you can’t see it yet.
          Holos comes from the Greek word for whole, and that idea sits
          underneath everything I do.
        </p>
      </div>
    </section>
  );
}

export function UnderstandingGrief() {
  return (
    <section className="px-6 pt-24 pb-12 md:px-12 lg:pt-[140px] lg:pb-[60px]">
      <div className="mx-auto flex max-w-[768px] flex-col gap-6 text-[17px] leading-[30px]">
        <h2 className="font-serif text-[34px] leading-[42px] text-heading md:text-[44px] md:leading-[54px]">
          There is no right way to grieve.
        </h2>
        <p>
          There’s no timetable, and no point at which you should be over it.
          Grief hurts because the person or thing you lost mattered.
        </p>
        <p>
          Alongside the pain of loss, many of us carry other layers: the endless
          what-ifs, guilt, regret, unanswered questions, fear of forgetting, and
          pressure to be strong or to return to who we were before.
        </p>
        <p>
          Part of my work is helping you notice these layers. Sometimes they
          weigh as much as the loss itself, and naming them can make them
          lighter. I’ll make room for whatever you feel, so grief doesn’t become
          the only story of your life.
        </p>
      </div>
    </section>
  );
}

const SUPPORT_AREAS = [
  "Bereavement and the death of someone you love",
  "Anticipatory grief and the uncertainty of a coming loss",
  "Estrangement and relationship loss",
  "Life transitions, changing identities and lost roles",
  "Legacy, meaning-making and reflection",
  "Death literacy and end-of-life education",
];

export function WhoISupport() {
  return (
    <section className="px-6 pt-12 pb-24 md:px-12 lg:pt-20 lg:pb-40 xl:px-24">
      <div className="mx-auto flex max-w-[1248px] flex-col gap-10 lg:flex-row lg:gap-16 xl:gap-[120px]">
        <div className="flex flex-col gap-5 lg:w-[480px] lg:shrink-0 xl:w-[560px]">
          <h3 className="font-serif text-[34px] leading-10 font-medium text-heading">
            Who I support
          </h3>
          <p className="max-w-[460px] text-base leading-7 text-muted">
            Grief takes many forms, and not every loss is recognized by the
            people around us.
          </p>
        </div>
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
      </div>
    </section>
  );
}
