import { createFileRoute } from "@tanstack/react-router";
import { CampaignsPage } from "@/components/marketing/CampaignsPage";

const TITLE = "Campaigns & Outreach Case Notes | Samir Manigar Marketing Portfolio";
const DESCRIPTION =
  "Structured case documentation for RevQR, AurionStack, GapTuber, and VisioScript: project objectives, execution, tools, outreach experiments, and transparent outcomes.";

export const Route = createFileRoute("/marketing/campaigns")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "RevQR, GapTuber, VisioScript, AurionStack, Digital Outreach, Prospect Research, Content Workflows, Case Studies, Samir Manigar",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.buildwithsamir.dev/marketing/campaigns" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://www.buildwithsamir.dev/marketing/campaigns" }],
  }),
  component: CampaignsPage,
});
