import { createFileRoute } from "@tanstack/react-router";
import { MarketingPage } from "@/components/marketing/MarketingPage";

const TITLE = "Samir Manigar | Digital Content & Growth Marketing Portfolio";
const DESCRIPTION =
  "Explore Samir Manigar's digital marketing portfolio featuring independent social media projects, product advertising concepts, creator video work, AI-assisted content and digital outreach.";

export const Route = createFileRoute("/marketing/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.buildwithsamir.dev/marketing" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://www.buildwithsamir.dev/marketing" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": "https://www.buildwithsamir.dev/marketing#person",
              name: "Samir Ahmad Manigar",
              url: "https://www.buildwithsamir.dev/marketing",
              image: "https://www.buildwithsamir.dev/marketing/portfolio-cover.png",
              jobTitle: "Digital Content & Social Media Marketing",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Goa",
                addressCountry: "IN",
              },
              sameAs: [
                "https://www.instagram.com/pixeon_4k/",
                "https://www.youtube.com/@NoCreditAI",
                "https://www.youtube.com/@KuroRep",
                "https://www.linkedin.com/in/samir-manigar",
              ],
              description: DESCRIPTION,
              knowsAbout: [
                "Digital Content",
                "Social Media Marketing",
                "Content Planning",
                "YouTube SEO",
                "Short-Form Video Concepts",
                "AI-Assisted Creative Workflows",
                "Product Promotion",
                "Digital Outreach",
              ],
            },
            {
              "@type": "CollectionPage",
              "@id": "https://www.buildwithsamir.dev/marketing#webpage",
              url: "https://www.buildwithsamir.dev/marketing",
              name: TITLE,
              description: DESCRIPTION,
              about: { "@id": "https://www.buildwithsamir.dev/marketing#person" },
            },
          ],
        }),
      },
    ],
  }),
  component: MarketingPage,
});
