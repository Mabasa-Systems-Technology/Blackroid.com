import { CtaBand } from "@/components/CtaBand";
import { Leadership } from "@/components/Leadership";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Leadership",
  description: "The leadership team at Blackroid, accountable for insurance transformation and engineering team outsourcing.",
  path: "/leadership",
});

export default function LeadershipPage() {
  return (
    <>
      <PageHero title="Leadership." compact />
      <Leadership title="Accountable for your results." />
      <CtaBand />
    </>
  );
}
