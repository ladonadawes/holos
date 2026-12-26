import Link from "next/link";
import type { ReactNode } from "react";

export const DISCOVERY_PATH = "/discovery";

export const CONTACT_EMAIL = "holosgrief@gmail.com";

const primaryButtonStyles =
  "inline-flex rounded-[10px] bg-bronze px-[26px] py-4 text-[15px] leading-[18px] font-medium text-ink transition-colors hover:bg-bronze-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze-light";

export function BookFirstConversationButton() {
  return (
    <Link href={DISCOVERY_PATH} className={primaryButtonStyles}>
      Book a first conversation
    </Link>
  );
}

type UnderlineLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function UnderlineLink({ href, children, className = "" }: UnderlineLinkProps) {
  return (
    <a
      href={href}
      className={`text-[15px] leading-[18px] underline decoration-bronze decoration-1 underline-offset-[6px] transition-colors hover:decoration-2 ${className}`}
    >
      {children}
    </a>
  );
}
