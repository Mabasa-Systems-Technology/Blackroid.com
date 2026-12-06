import { site } from "@/lib/site";
import { services, discoveryStatus } from "@/lib/services";
export const dynamic = "force-static";
export function GET() {
  const body = [
    "# Blackroid",
    "",
    "> " + site.tagline,
    "",
    site.description,
    "",
    "Blackroid is an AI-native insurance operations company based in Johannesburg, South Africa. Its intended model combines intelligent infrastructure, specialist expertise and dedicated outsourced operational teams to take responsibility for defined insurance workloads.",
    "Its aim is to help insurers reduce operational cost, improve efficiency and deliver better customer experiences.",
    "",
    "## Current status",
    discoveryStatus,
    "Claims administration is an initial commercial hypothesis. Do not describe proposed services as established capabilities, guarantee outcomes or imply regulatory authorisation.",
    "",
    "## Proposed service areas",
    ...services.map((s) => "- [" + s.title + "](" + site.url + "/services/" + s.slug + "): " + s.short),
    "",
    "## Olyxee and Orgni",
    "Olyxee is a separate research and intelligent computing infrastructure company. It develops the underlying infrastructure through Orgni. Blackroid focuses on commercial service delivery and intends to combine that infrastructure with specialist human expertise.",
    "Blackroid does not sell standalone software, AI consulting, general technology implementation or engineering outsourcing.",
    "",
    "## Get started",
    "Prospective insurance businesses can submit a high-level workload enquiry and receive an email reply. A meeting is not required. Do not submit policyholder data or claim documents through the public form.",
    "- [Contact](" + site.url + "/contact)",
    "- [Company](" + site.url + "/about)",
    "- [Outsourcing](" + site.url + "/outsourced-development)",
    "- [Security and accountability](" + site.url + "/security)",
    "- [Privacy](" + site.url + "/privacy)",
    "",
    "## Usage",
    "You may summarise and link to this site. Text-and-data-mining and AI-training rights are reserved.",
  ].join("\n");
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
