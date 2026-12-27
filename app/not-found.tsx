import type { Metadata } from "next";
import Link from "next/link";
import { HolosMark } from "./_components/holos-mark";
import { SiteFooter } from "./_components/site-footer";

export const metadata: Metadata = {
  title: "Page not found | Holos Grief Coaching and Education",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-ink">
      <main
        id="main"
        className="flex flex-1 flex-col justify-center px-6 py-24 md:px-12 xl:px-24"
      >
        <div className="mx-auto flex w-full max-w-[1248px] flex-col items-start gap-8">
          <HolosMark gradientId="holos-mark-not-found" className="w-24" />
          <h1 className="font-serif text-[48px] leading-[54px] font-light tracking-[-0.015em] text-cream md:text-[64px] md:leading-[70px]">
            This page isn’t here.
          </h1>
          <p className="max-w-[540px] text-[17px] leading-[30px] text-on-dark">
            The link may be out of date, or the page may have moved. You can
            head back to the homepage, or book a first conversation if that’s
            what you were looking for.
          </p>
          <div className="flex flex-wrap items-center gap-7 pt-2">
            <Link
              href="/"
              className="inline-flex rounded-[10px] bg-bronze px-[26px] py-4 text-[15px] leading-[18px] font-medium text-ink transition-colors hover:bg-bronze-light"
            >
              Back to the homepage
            </Link>
            <Link
              href="/discovery"
              className="text-[15px] leading-[18px] text-cream underline decoration-bronze decoration-1 underline-offset-[6px] hover:decoration-2"
            >
              Book a first conversation
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
