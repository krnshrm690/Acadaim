import { FinalCta } from './_components/FinalCta';
import { Hero } from './_components/Hero';
import { MarketingFooter } from './_components/MarketingFooter';
import { Statistics } from './_components/Statistics';
import { Subjects } from './_components/Subjects';
import { Testimonials } from './_components/Testimonials';
import { Tutors } from './_components/Tutors';
import { WhyChooseUs } from './_components/WhyChooseUs';

export default function HomePage() {
  return (
    <>
      <Hero />
      <main>
        <Subjects />
        <Tutors />
        <WhyChooseUs />
        <Testimonials />
        <Statistics />
        <FinalCta />
      </main>
      <MarketingFooter />
    </>
  );
}
