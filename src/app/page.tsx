import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Clients } from "@/components/home/Clients";
import { CustomerStory } from "@/components/home/CustomerStory";
import { HomeCta } from "@/components/home/HomeCta";
import { ClaimsOutcomeToggle } from "@/components/home/ClaimsOutcomeToggle";
import { InsuranceStoryScroll } from "@/components/home/InsuranceStoryScroll";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ClaimsOutcomeToggle />
      <InsuranceStoryScroll />
      <Clients />
      <CustomerStory />
      <HomeCta />
    </>
  );
}
