const CREDENTIAL_GROUPS = [
  {
    title: "Certifications",
    entries: [
      { name: "Certified Grief Educator", issuer: "David Kessler, Grief.com" },
      { name: "Certified Grief Coach", issuer: "David Kessler and Nancy Levin, Grief.com" },
      {
        name: "End-of-life Doula Certification",
        issuer: "Douglas College",
      },
      {
        name: "End-of-life Doula Certification",
        issuer: "Home Hospice Association",
      },
    ],
  },
  {
    title: "University study",
    entries: [
      { name: "BA, Economics and Communications", issuer: "Simon Fraser University" },
    ],
  },
  {
    title: "Practice and further training",
    entries: [
      { name: "Grief group moderator and support", issuer: "David Kessler, Grief.com" },
      { name: "Hospice volunteer", issuer: "Ian Anderson House" },
      { name: "Neurolinguistic Programming Practitioner", issuer: "" },
      { name: "Reiki Levels 1 and 2", issuer: "Practitioner training" },
    ],
  },
];

export function Credentials() {
  return (
    <section
      id="training"
      className="scroll-mt-8 training-patina px-6 py-24 md:px-12 lg:py-[140px] xl:px-24"
    >
      <div className="mx-auto flex max-w-[1248px] flex-col gap-12 lg:gap-14">
        <div className="flex flex-col gap-5">
          <h2 className="font-serif text-[36px] leading-[44px] font-semibold text-heading md:text-[44px] md:leading-[52px]">
            Training and credentials
          </h2>
          <div className="flex flex-col gap-3 text-[17px] leading-[30px]">
            <p>My training spans grief education, coaching and end-of-life care.</p>
            <p>
              Each credential can be confirmed with the organization that
              issued it.
            </p>
          </div>
        </div>
        <div className="border-t border-bronze">
          {CREDENTIAL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="flex flex-col gap-6 border-b border-rule-sand py-9 last:border-b-0 md:flex-row md:gap-0"
            >
              <h3 className="font-serif text-[28px] leading-9 font-medium text-heading md:w-[260px] md:shrink-0 md:pr-6 lg:w-[360px]">
                {group.title}
              </h3>
              <dl className="flex w-full flex-col gap-5 md:gap-[22px]">
                {group.entries.map((entry) => (
                  <div
                    key={`${entry.name}-${entry.issuer}`}
                    className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6"
                  >
                    <dt className="text-base leading-7 font-medium text-heading">
                      {entry.name}
                    </dt>
                    {entry.issuer && (
                      <dd className="text-[15px] leading-[18px] text-muted-warm md:w-[300px] md:shrink-0 lg:w-[380px]">
                        {entry.issuer}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
