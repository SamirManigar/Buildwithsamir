import { Outlet, createFileRoute } from "@tanstack/react-router";
import { MarketingHeader } from "@/components/marketing/MarketingChrome";
import marketingCss from "../styles/marketing.css?url";

export const Route = createFileRoute("/marketing")({
  head: () => ({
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
