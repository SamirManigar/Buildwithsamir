import { createFileRoute } from "@tanstack/react-router";
import { VideosPage } from "@/components/marketing/VideosPage";

export const Route = createFileRoute("/marketing/videos")({
  head: () => ({
    meta: [
      { title: "Product Ads & Video Direction — Samir Manigar" },
      {
        name: "description",
        content:
          "Interactive product ad reels, Google Flow AI commercials, and YouTube creator packaging by Samir Ahmad Manigar.",
      },
      { property: "og:title", content: "Product Ads & Video Direction — Samir Manigar" },
      { property: "og:url", content: "https://buildwithsamir.dev/marketing/videos" },
    ],
    links: [{ rel: "canonical", href: "https://buildwithsamir.dev/marketing/videos" }],
  }),
  component: VideosPage,
});
