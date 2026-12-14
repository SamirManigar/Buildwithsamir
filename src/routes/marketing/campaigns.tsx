import { createFileRoute } from "@tanstack/react-router";
import { CampaignsPage } from "@/components/marketing/CampaignsPage";

export const Route = createFileRoute("/marketing/campaigns")({
  head: () => ({
    meta: [
      { title: "Campaigns & Outreach Systems — Samir Manigar" },
      {
        name: "description",
        content:
          "Local business prospecting, Reddit & WhatsApp outreach playbooks, and AI marketing automation systems by Samir Ahmad Manigar.",
      },
      { property: "og:title", content: "Campaigns & Outreach Systems — Samir Manigar" },
      { property: "og:url", content: "https://buildwithsamir.dev/marketing/campaigns" },
    ],
    links: [{ rel: "canonical", href: "https://buildwithsamir.dev/marketing/campaigns" }],
  }),
  component: CampaignsPage,
});
