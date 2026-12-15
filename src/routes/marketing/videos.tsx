import { createFileRoute } from "@tanstack/react-router";
import { VideosPage } from "@/components/marketing/VideosPage";

const TITLE = "Video & Product Ad Concepts | Samir Manigar Marketing Portfolio";
const DESCRIPTION =
  "Self-initiated AI-assisted product advertising concepts, creator reel editing collaborations, and short-form video storyboards by Samir Ahmad Manigar.";

export const Route = createFileRoute("/marketing/videos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Product Ad Concepts, Short-Form Video, Creator Reels, AI-Assisted Video Workflows, Google Flow, CapCut, Clipchamp, Storyboarding, Samir Manigar",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.buildwithsamir.dev/marketing/videos" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://www.buildwithsamir.dev/marketing/videos" }],
  }),
  component: VideosPage,
});
