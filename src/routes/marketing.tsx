import { Outlet, createFileRoute } from "@tanstack/react-router";
import { MarketingHeader } from "@/components/marketing/MarketingChrome";
import marketingCss from "../styles/marketing.css?url";

export const Route = createFileRoute("/marketing")({
  head: () => ({
    meta: [
      { name: "theme-color", content: "#b80008" },
      { name: "msapplication-TileColor", content: "#b80008" },
      { name: "application-name", content: "Samir Manigar Marketing Portfolio" },
      { name: "author", content: "Samir Ahmad Manigar" },
      {
        name: "keywords",
        content:
          "Digital Content, Social Media Marketing, Growth Marketing, Short-Form Video, Product Ad Concepts, Content Strategy, YouTube SEO, AI Creative Workflows, Goa India, Samir Manigar",
      },
      { property: "og:site_name", content: "Samir Ahmad Manigar — Marketing Portfolio" },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://www.buildwithsamir.dev/marketing/portfolio-cover.png",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://www.buildwithsamir.dev/marketing/portfolio-cover.png",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Montserrat:wght@700;800;900&family=Pacifico&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sacramento&display=swap",
      },
      {
        rel: "stylesheet",
        href: marketingCss,
      },
    ],
  }),
  component: MarketingLayout,
});

function MarketingLayout() {
  return (
    <div className="marketing-shell min-h-screen bg-white text-[#141414]">
      <MarketingHeader />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
