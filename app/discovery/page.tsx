import type { Metadata } from "next";
import Link from "next/link";
import { BookingCalendar } from "../_components/booking";
import { HolosMark } from "../_components/holos-mark";
import { SiteFooter } from "../_components/site-footer";
import { SITE_NAME } from "../_lib/site";

const title = `Book a first conversation | ${SITE_NAME}`;
const description = "Choose a time for a first conversation with Ladona Dawes.";
const shareImage = { url: "/opengraph-image.png", width: 1200, height: 630, alt: SITE_NAME };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/discovery" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/discovery",
    siteName: SITE_NAME,
    title,
    description,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

export default function DiscoveryPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-ink px-6 py-6 md:px-12 xl:px-24">
        <div className="mx-auto max-w-[1248px]">
          <Link href="/" className="inline-flex items-center gap-3.5" aria-label="Holos home">
            <HolosMark gradientId="holos-mark-discovery" className="h-[35px] w-12 shrink-0" />
            <span className="font-serif text-[26px] leading-8 font-medium tracking-[0.28em] text-cream">
              HOLOS
            </span>
          </Link>
        </div>
      </header>
      <main id="main" className="flex flex-1 flex-col gap-10 px-6 pt-16 pb-16 md:px-12 xl:px-24">
        <div className="mx-auto flex w-full max-w-[1248px] flex-col gap-4">
          <h1 className="font-serif text-[40px] leading-[46px] text-heading md:text-[52px] md:leading-[58px]">
            Book a first conversation
          </h1>
          <p className="text-[17px] leading-[30px]">
            The first conversation is a chance to see whether working together
            feels right. There’s no obligation to continue.
          </p>
        </div>
        <div className="mx-auto min-h-[720px] w-full max-w-[1248px] flex-1">
          <BookingCalendar />
        </div>
      </main>
      <SiteFooter className="pt-14" />
    </div>
  );
}
