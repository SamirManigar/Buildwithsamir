import { createFileRoute } from "@tanstack/react-router";
import { MarketingPage } from "@/components/marketing/MarketingPage";

export const Route = createFileRoute("/marketing/")({
  head: () => ({
    meta: [
      { title: "Samir Manigar — Social Media Manager & Digital Marketing Portfolio" },
      {
        name: "description",
        content:
          "Social Media Manager & Digital Marketing portfolio of Samir Ahmad Manigar in Goa, India. Content strategy, YouTube & Instagram management, AI product ads, and targeted outreach.",
      },
      { name: "author", content: "Samir Ahmad Manigar" },
      {
        property: "og:title",
        content: "Samir Manigar — Social Media Manager & Digital Marketing Portfolio",
      },
      {
        property: "og:description",
        content:
          "Content creation, product video ads, and business outreach. A personal marketing portfolio by Samir Manigar in Goa, India.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://buildwithsamir.dev/marketing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://buildwithsamir.dev/marketing" }],
  }),
  component: MarketingPage,
});
