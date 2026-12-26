import { BookingPopupSetup } from "./_components/booking";
import { Approach, ClosingInvitation, SiteFooter } from "./_components/closing";
import { Credentials } from "./_components/credentials";
import { Hero } from "./_components/hero";
import {
  Founder,
  Intro,
  Philosophy,
  Services,
  UnderstandingGrief,
  WhoISupport,
} from "./_components/story";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Intro />
        <Founder />
        <Services />
        <Philosophy />
        <UnderstandingGrief />
        <WhoISupport />
        <Credentials />
        <Approach />
        <ClosingInvitation />
      </main>
      <SiteFooter />
      <BookingPopupSetup />
    </>
  );
}
