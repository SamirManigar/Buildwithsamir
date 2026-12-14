import { createFileRoute } from "@tanstack/react-router";
import { DevPortfolioPage } from "@/components/portfolio/DevPortfolioPage";
import devEditorialCss from "../styles/dev-editorial.css?url";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Samir Ahmad Manigar — Computer Science Graduate | Software Trainee / Junior Developer",
      },
      {
        name: "description",
        content:
          "B.Sc. Computer Science graduate seeking Software Engineer Trainee, Junior Developer, QA Trainee, or Software Intern roles. Python, SQL, web prototyping, testing, and deployment workflows.",
      },
      {
        name: "author",
        content: "Samir Ahmad Manigar",
      },
      {
        property: "og:title",
        content: "Samir Ahmad Manigar — Software Trainee / Junior Developer Portfolio",
      },
      {
        property: "og:description",
        content:
          "Computer Science graduate in Goa, India. Python, SQL, HTML/CSS, React/Next.js familiarity, Supabase, Git/GitHub, and Lenovo LEAP AI internship.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://buildwithsamir.dev" },
      { property: "og:image", content: "https://buildwithsamir.dev/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Samir Ahmad Manigar — Software Trainee / Junior Developer Portfolio",
      },
      {
        name: "twitter:description",
        content:
          "B.Sc. Computer Science graduate seeking Software Engineer Trainee, Junior Developer, QA Trainee, or Software Intern roles.",
      },
      { name: "twitter:image", content: "https://buildwithsamir.dev/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://buildwithsamir.dev/" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Montserrat:wght@700;800;900&family=Pacifico&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sacramento&display=swap",
      },
      {
        rel: "stylesheet",
        href: devEditorialCss,
      },
    ],
    children: (
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": "https://buildwithsamir.dev/#person",
              name: "Samir Ahmad Manigar",
              url: "https://buildwithsamir.dev",
              image: "https://buildwithsamir.dev/og-image.png",
              jobTitle: "Computer Science Graduate | Software Trainee / Junior Developer",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Goa",
                addressCountry: "IN",
              },
              sameAs: [
                "https://github.com/SamirManigar",
                "https://www.linkedin.com/in/samir-manigar",
              ],
              description:
                "B.Sc. Computer Science graduate seeking Software Engineer Trainee, Junior Developer, QA Trainee, or Software Intern roles.",
              knowsAbout: [
                "Python",
                "SQL",
                "JavaScript",
                "HTML",
                "CSS",
                "React",
                "Next.js",
                "Supabase",
                "Git",
                "DBMS",
                "Software Engineering",
                "Testing & Debugging",
              ],
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "DMC College, Assagao (Goa University)",
              },
            },
            {
              "@type": "WebSite",
              "@id": "https://buildwithsamir.dev/#website",
              url: "https://buildwithsamir.dev",
              name: "Samir Ahmad Manigar",
              description:
                "Software Trainee and Computer Science Graduate portfolio of Samir Ahmad Manigar.",
              publisher: {
                "@id": "https://buildwithsamir.dev/#person",
              },
            },
          ],
        })}
      </script>
    ),
  }),
  component: DevPortfolioPage,
});
