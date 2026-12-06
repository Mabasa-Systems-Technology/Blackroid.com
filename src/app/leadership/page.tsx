import { CtaBand } from "@/components/CtaBand";
import { Leadership } from "@/components/Leadership";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Leadership",
  description:
    "Meet Blackroid's leadership as the company develops its insurance operations service model through customer discovery.",
  path: "/leadership",
});

export default function LeadershipPage() {
  return (
    <>
      <PageHero title="Leadership." compact />
      <Leadership title="The people behind Blackroid." />
      <CtaBand />
    </>
  );
}
