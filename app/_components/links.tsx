import type { ReactNode } from "react";

export const BOOKING_URL = "https://cal.com/ladona-holosgrief/30min";
export const CONTACT_EMAIL = "holosgrief@gmail.com";

type LinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function PrimaryButton({ href, children, className = "" }: LinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex rounded-[10px] bg-bronze px-[26px] py-4 text-[15px] leading-[18px] font-medium text-ink transition-colors hover:bg-bronze-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze-light ${className}`}
    >
      {children}
    </a>
  );
}

export function UnderlineLink({ href, children, className = "" }: LinkProps) {
  return (
    <a
      href={href}
      className={`text-[15px] leading-[18px] underline decoration-bronze decoration-1 underline-offset-[6px] transition-colors hover:decoration-2 ${className}`}
    >
      {children}
    </a>
  );
}
