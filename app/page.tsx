import { Approach, ClosingInvitation } from "./_components/closing";
import { Credentials } from "./_components/credentials";
import { Hero } from "./_components/hero";
import { Services } from "./_components/services";
import { SiteFooter } from "./_components/site-footer";
import { StructuredData } from "./_components/structured-data";
import {
  Founder,
  Intro,
  Philosophy,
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
      <StructuredData />
    </>
  );
}
