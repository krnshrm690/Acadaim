import { Faq } from './_components/Faq';
import { FinalCta } from './_components/FinalCta';
import { Hero } from './_components/Hero';
import { HowItWorks } from './_components/HowItWorks';
import { MarketingFooter } from './_components/MarketingFooter';
import { Platform } from './_components/Platform';
import { Pricing } from './_components/Pricing';
import { Subjects } from './_components/Subjects';
import { Testimonials } from './_components/Testimonials';
import { TrustBar } from './_components/TrustBar';
import { Tutors } from './_components/Tutors';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Subjects />
      <HowItWorks />
      <Tutors />
      <Platform />
      <Testimonials />
      <Pricing />
      <Faq />
      <FinalCta />
      <MarketingFooter />
    </>
  );
}
