"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useState } from "react";
import endOfLifeSupportImage from "../../public/images/services/end-of-life-doula-support.png";
import coachingImage from "../../public/images/services/grief-coaching.jpg";
import educationImage from "../../public/images/services/grief-education.jpg";
import workshopsImage from "../../public/images/services/workshops-group-programs.jpg";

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
      "One-to-one sessions where we explore what you are carrying, including the expectations you or others may have placed on your grief, and what might help you live meaningfully alongside it.",
  },
  {
    title: "Grief education",
    image: educationImage,
    imageAlt: "An open book beside a stack of books on a linen-covered table",
    description:
      "Understanding grief, its many forms, and the ways loss can affect our lives. Creating opportunities to learn, reflect, and recognize some of the experiences that may be shaping your grief.",
  },
  {
    title: "End-of-life doula support",
    image: endOfLifeSupportImage,
    imageAlt:
      "A woman with long dark hair listens to an older woman with short gray hair on a park bench among autumn trees",
    description:
      "Compassionate, non-medical support for individuals and families navigating the end of life, including presence, preparation, education, and support for loved ones.",
  },
  {
    title: "Workshops and group programs",
    image: workshopsImage,
    imageAlt: "Ivory mid-century chairs circle a marble table in a sunlit room with framed prints",
    description:
      "Opportunities to connect with others, share experiences, explore grief and legacy, and discover that we do not have to navigate loss alone.",
  },
];

function ServicePhoto({ service, sizes }: { service: Service; sizes: string }) {
  return (
    <>
      <Image
        src={service.image}
        alt={service.imageAlt}
        fill
        placeholder="blur"
        sizes={sizes}
        className="object-cover"
      />
      <div aria-hidden="true" className="photo-overlay absolute inset-0" />
    </>
  );
}

function ToggleIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span aria-hidden="true" className="relative size-4 shrink-0">
      <span className="absolute top-1/2 left-0 h-px w-4 -translate-y-1/2 bg-heading" />
      <span
        className={`absolute top-0 left-1/2 h-4 w-px -translate-x-1/2 bg-heading transition-transform duration-300 ${isOpen ? "scale-y-0" : "scale-y-100"}`}
      />
    </span>
  );
}

export function Services() {
  const [openIndex, setOpenIndex] = useState(0);
  const idPrefix = useId();

  return (
    <section id="how-i-help" className="scroll-mt-8 px-6 pb-24 md:px-12 lg:pb-40 xl:px-24">
      <div className="mx-auto grid max-w-[1248px] gap-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center">
        <div className="flex flex-col gap-10">
          <h2 className="font-serif text-[36px] leading-[44px] font-semibold text-heading md:text-[44px] md:leading-[52px]">
            How I Accompany You
          </h2>
          <ul>
            {SERVICES.map((service, index) => {
              const isOpen = index === openIndex;
              const panelId = `${idPrefix}-panel-${index}`;
              return (
                <li key={service.title} className="border-b border-rule">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left font-serif text-[28px] leading-9 font-medium text-heading"
                    >
                      {service.title}
                      <ToggleIcon isOpen={isOpen} />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-label={service.title}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-7 text-base leading-7">{service.description}</p>
                      <div className="relative mb-8 aspect-[4/3] overflow-hidden rounded-[14px] lg:hidden">
                        <ServicePhoto service={service} sizes="100vw" />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="relative hidden aspect-square overflow-hidden rounded-[20px] lg:block">
          {SERVICES.map((service, index) => (
            <div
              key={service.title}
              aria-hidden={index !== openIndex}
              className={`absolute inset-0 transition-opacity duration-500 ${index === openIndex ? "opacity-100" : "opacity-0"}`}
            >
              <ServicePhoto service={service} sizes="(min-width: 1440px) 720px, 60vw" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
