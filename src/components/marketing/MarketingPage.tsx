import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Film,
  Instagram,
  Linkedin,
  Play,
  Sparkles,
  Youtube,
} from "lucide-react";
import {
  ADVERTISING_BULLETS,
  CALENDAR_BULLETS,
  COPYWRITING_BULLETS,
  CREDENTIALS_LIST,
  EDUCATION_LIST,
  ENGAGEMENT_BULLETS,
  EXPERTISE_LIST,
  FACEBOOK_BULLETS,
  INSTAGRAM_BULLETS,
  LEVERAGING_AI_BULLETS,
  LINKEDIN_BULLETS,
  MARKETING_CONTACT,
  REAL_CREATOR_EDITS,
  REAL_PRODUCT_ADS,
  SKILLS_LIST,
  SOFTWARE_TOOLS,
  TABLE_OF_CONTENTS,
  YOUTUBE_BULLETS,
} from "@/lib/marketing-data";
import {
  CurlyArrow,
  MotionReveal,
  PillOutlineBadge,
  ReelVideoCard,
  ThankYouFooter,
} from "./MarketingChrome";
import {
  AdsManagerMockups,
  AiBrandPosterCarousel,
  AudienceEngagementMockups,
  ContentCalendarMockups,
  CopywritingSwipeCard,
  InstagramShowcaseMockup,
  LinkedInAnalyticsMockup,
  MetaManagementMockup,
  YouTubeStudioMockup,
} from "./MarketingMockups";

export function MarketingPage() {
  return (
    <div className="marketing-shell overflow-x-hidden">
      {/* SLIDE 1: Deep Crimson Editorial Cover Banner */}
      <section className="behance-cover-bg relative px-4 py-12 text-white sm:px-8 sm:py-16 lg:py-20">
        <div className="relative mx-auto max-w-6xl border border-[#e01b22]/85 px-5 py-14 sm:px-12 sm:py-20 lg:py-24">
          {/* Four corner anchor squares matching Behance Slide 1 */}
          <span className="absolute -left-1.5 -top-1.5 h-3 w-3 bg-[#e01b22]" aria-hidden="true" />
          <span className="absolute -right-1.5 -top-1.5 h-3 w-3 bg-[#e01b22]" aria-hidden="true" />
          <span
            className="absolute -bottom-1.5 -left-1.5 h-3 w-3 bg-[#e01b22]"
            aria-hidden="true"
          />
          <span
            className="absolute -bottom-1.5 -right-1.5 h-3 w-3 bg-[#e01b22]"
            aria-hidden="true"
          />

          <div className="flex flex-col items-center text-center">
            <h1 className="animate-cover-in font-cover-display behance-portfolio-word select-none text-[21vw] uppercase leading-[0.86] sm:text-[18vw] lg:text-[15.5rem]">
              PORTFOLIO
            </h1>
            <p className="animate-cover-in-delay mt-4 text-sm font-medium uppercase tracking-[0.22em] text-white/95 sm:mt-6 sm:text-xl md:text-2xl">
              SOCIAL MEDIA MANAGER
            </p>
            <p className="animate-cover-in-delay mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/70 sm:text-sm">
              SAMIR AHMAD MANIGAR · CONTENT · PRODUCT ADS · OUTREACH · GOA
            </p>

            <div className="animate-cover-in-delay mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#about-me"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#960006] transition-transform hover:scale-[1.03] sm:text-sm"
              >
                Explore Portfolio <ArrowDown size={14} aria-hidden="true" />
              </a>
              <Link
                to="/marketing/videos"
                className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-black/25 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#960006] sm:text-sm"
              >
                <Film size={14} aria-hidden="true" />
                Video &amp; Product Ads
              </Link>
              <Link
                to="/marketing/campaigns"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold text-white/90 transition-colors hover:border-white hover:text-white sm:text-sm"
              >
                Campaigns &amp; Outreach <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 2: HELLO, I'M SAMIR — About Me, B&W Center Cutout, Education, Credentials, Tools, Contact */}
      <section id="about-me" className="bg-white py-16 text-[#141414] sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.9fr_1.05fr] lg:gap-10 lg:px-12">
          {/* Left: Hello + Brush Name + About Me */}
          <MotionReveal direction="left">
            <div>
              <p className="font-behance-heavy text-4xl tracking-tight text-[#111] sm:text-5xl">
                HELLO, I&apos;M
              </p>
              <h2 className="font-behance-brush mt-1 text-6xl leading-[1.05] text-[#b80008] sm:text-7xl">
                {MARKETING_CONTACT.firstName}
              </h2>
              <p className="mt-4 text-lg font-bold text-[#141414] sm:text-xl">
                Social Media &amp; Digital Marketing
              </p>

              <h3 className="mt-6 text-base font-bold text-[#b80008]">About Me</h3>
              <p className="mt-2.5 text-sm leading-7 text-neutral-800 sm:text-[15px]">
                <strong>Social Media &amp; Digital Marketing</strong> builder with hands-on
                experience across <strong>Instagram, YouTube, Meta, and Digital Products</strong>.
                Skilled in <strong>content strategy, audience &amp; competitor research</strong>,{" "}
                <strong>YouTube SEO</strong>, <strong>AI product ad creation</strong>, and{" "}
                <strong>targeted WhatsApp &amp; email outreach</strong>. Experienced in building{" "}
                <strong>content calendars</strong>, writing platform-specific hooks, editing{" "}
                <strong>motion Reels &amp; product commercials</strong>, and combining creative
                execution with <strong>technical automation</strong>.
              </p>
            </div>
          </MotionReveal>

          {/* Center: B&W Editorial Studio Portrait / Creator Visual Card (matching Slide 2 B&W centerpiece) */}
          <MotionReveal delay={100}>
            <div className="flex flex-col items-center">
              <div className="m-card-lift relative w-full max-w-[330px] overflow-hidden rounded-3xl border border-black/10 bg-neutral-100 shadow-2xl">
                <img
                  src="/marketing/creator-content.png"
                  alt="Samir Manigar creative video and social media editing desk"
                  className="aspect-[4/5] w-full object-cover grayscale contrast-125"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="animate-float-badge inline-block rounded-full bg-[#b80008] px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                    Goa, India · 15°29&prime; N
                  </span>
                  <p className="mt-2 text-sm font-extrabold">@NoCreditAI · @KuroRep · @pixeon_4k</p>
                  <p className="text-[11px] text-white/75">
                    Creator Content · Product Ads · RevQR Outreach
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Right: Education, Experience & Certifications, Software & Tools, Contact */}
          <MotionReveal direction="right" delay={150}>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-[#b80008]">Education</h3>
                <div className="mt-2.5 space-y-2.5">
                  {EDUCATION_LIST.map((edu) => (
                    <div key={edu.title} className="grid grid-cols-[95px_1fr] gap-3 text-xs">
                      <span className="font-semibold text-neutral-700">{edu.period}</span>
                      <div>
                        <p className="font-extrabold text-[#111]">{edu.title}</p>
                        <p className="font-semibold text-neutral-800">{edu.org}</p>
                        <p className="text-neutral-500">{edu.place}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#b80008]">Experience &amp; Credentials</h3>
                <div className="mt-2.5 space-y-2.5">
                  {CREDENTIALS_LIST.map((item) => (
                    <div key={item.title} className="grid grid-cols-[95px_1fr] gap-3 text-xs">
                      <span className="font-semibold text-neutral-700">{item.period}</span>
                      <div>
                        <p className="font-extrabold text-[#111]">{item.title}</p>
                        <p className="text-neutral-600">{item.org}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#b80008]">Software &amp; Tools</h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SOFTWARE_TOOLS.map((tool) => (
                    <div
                      key={tool.name}
                      className="m-card-lift inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-neutral-50 px-2.5 py-1.5 text-[11px] font-bold text-[#111]"
                    >
                      <span
                        className="grid h-5 w-5 place-items-center rounded text-[9px] font-black text-white"
                        style={{ backgroundColor: tool.color }}
                      >
                        {tool.short}
                      </span>
                      {tool.name}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#b80008]">Contact</h3>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  <div>
                    <span className="mb-1 block text-[10px] font-semibold text-neutral-500">
                      Email
                    </span>
                    <a
                      href={`mailto:${MARKETING_CONTACT.email}`}
                      className="block truncate rounded-full bg-[#111] px-4 py-2 text-center text-xs font-bold text-white transition-colors hover:bg-[#b80008]"
                    >
                      {MARKETING_CONTACT.email}
                    </a>
                  </div>
                  <div>
                    <span className="mb-1 block text-[10px] font-semibold text-neutral-500">
                      WhatsApp / Instagram
                    </span>
                    <a
                      href={`https://wa.me/${MARKETING_CONTACT.whatsapp.slice(1)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block truncate rounded-full bg-[#b80008] px-4 py-2 text-center text-xs font-bold text-white transition-colors hover:bg-[#111]"
                    >
                      {MARKETING_CONTACT.whatsappDisplay} · @pixeon_4k
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SLIDE 3: SKILLS & EXPERTISE (Bold Brand Red Section) */}
      <section className="bg-brand-red relative py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:px-12">
          {/* Left: Top Visual Collage + Curly Arrow + Huge "Skills & Expertise" */}
          <MotionReveal direction="left">
            <div className="flex flex-col justify-between gap-10">
              <div className="flex items-start gap-4">
                <div className="m-card-lift grid w-60 grid-cols-3 gap-1 rounded-xl bg-white p-1.5 shadow-2xl">
                  {[
                    "/marketing/ad-revqr-standee.jpg",
                    "/marketing/ad-skincare-flow.jpg",
                    "/marketing/ad-streetwear-drop.jpg",
                    "/marketing/ad-tech-gadget.jpg",
                    "/marketing/social-creative.png",
                    "/marketing/planning-workflow.png",
                    "/marketing/local-outreach.png",
                    "/marketing/creator-content.png",
                    "/marketing/portfolio-cover.png",
                  ].map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt="Creative sample"
                      className="aspect-square w-full rounded-sm object-cover"
                    />
                  ))}
                </div>
                <CurlyArrow
                  color="#ffffff"
                  direction="right-down"
                  className="mt-8 hidden h-24 w-28 sm:block"
                />
              </div>

              <div>
                <h2 className="font-behance-heavy text-5xl leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
                  Skills &amp;
                  <br />
                  Expertise
                </h2>
              </div>
            </div>
          </MotionReveal>

          {/* Right: Pill Outline Badges + White Bullet Lists */}
          <MotionReveal direction="right" delay={120}>
            <div className="space-y-10">
              <div>
                <PillOutlineBadge variant="white">Skills</PillOutlineBadge>
                <ul className="mt-5 grid gap-2 text-sm leading-relaxed text-white/95 sm:text-base">
                  {SKILLS_LIST.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <PillOutlineBadge variant="white">Expertise</PillOutlineBadge>
                <ul className="mt-5 grid gap-2 text-sm leading-relaxed text-white/95 sm:text-base">
                  {EXPERTISE_LIST.map((exp) => (
                    <li key={exp} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SLIDE 4: TABLE OF CONTENTS (Crisp White Section with 6 Full-Width Rows) */}
      <section className="bg-white py-16 text-[#141414] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="relative mb-10">
              <span className="font-behance-script block text-5xl leading-none text-[#b80008] sm:text-6xl">
                Table of
              </span>
              <h2 className="font-behance-heavy -mt-3 text-5xl tracking-tight text-[#111] sm:text-7xl">
                Contents
              </h2>
            </div>
          </MotionReveal>

          <div className="divide-y divide-black/75 border-y border-black/75">
            {TABLE_OF_CONTENTS.map((row, idx) => (
              <MotionReveal key={row.num} delay={idx * 45}>
                <a
                  href={row.href}
                  className="group grid items-center gap-3 py-5 transition-colors hover:bg-neutral-50 sm:grid-cols-[1.15fr_0.85fr] sm:gap-8 sm:px-3 sm:py-6"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-cover-display text-2xl text-[#111] group-hover:text-[#b80008] sm:text-3xl">
                      {row.num}
                    </span>
                    <span className="font-cover-display text-2xl tracking-wide text-[#111] group-hover:text-[#b80008] sm:text-3xl">
                      {row.title}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm leading-snug text-neutral-700 sm:text-base">{row.desc}</p>
                    <ArrowRight
                      size={16}
                      className="shrink-0 text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-[#b80008]"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 5: 1. Social Media Management Header Divider */}
      <section
        id="social-media-management"
        className="scroll-mt-16 bg-white pb-8 pt-10 text-[#141414]"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-behance-heavy text-5xl text-[#1e1e1e] sm:text-7xl">1.</span>
              <h2 className="font-behance-heavy text-3xl tracking-tight text-[#1e1e1e] sm:text-5xl lg:text-6xl">
                Social Media Management
              </h2>
            </div>
            <div className="mt-4 flex justify-center">
              <div className="h-10 border-l-[3px] border-dashed border-neutral-800" />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SLIDE 6: Instagram Management (Bold Red Section) */}
      <section className="bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="relative">
                <h3 className="font-behance-heavy text-4xl leading-none sm:text-6xl lg:text-7xl">
                  Instagram
                </h3>
                <span className="font-behance-script -mt-2 block text-6xl leading-none text-white sm:text-7xl lg:text-8xl">
                  management
                </span>
              </div>
              <div className="flex items-center gap-4">
                <CurlyArrow
                  color="#ffffff"
                  direction="down-loop"
                  className="hidden h-20 w-20 sm:block"
                />
                <div className="grid h-20 w-20 place-items-center rounded-3xl border-4 border-white sm:h-24 sm:w-24">
                  <Instagram size={48} strokeWidth={2.2} aria-hidden="true" />
                </div>
              </div>
            </div>
          </MotionReveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <MotionReveal direction="left">
              <InstagramShowcaseMockup />
            </MotionReveal>
            <MotionReveal direction="right" delay={120}>
              <ul className="space-y-2.5 text-sm leading-relaxed text-white/95 sm:text-base">
                {INSTAGRAM_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </MotionReveal>
          </div>

          {/* Real Edited Reels Showcase (from edits/ folder) placed directly in Social Media Management */}
          <MotionReveal delay={140}>
            <div className="mt-14 rounded-3xl border border-white/25 bg-black/20 p-5 backdrop-blur-sm sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/75">
                    Real Edited Reels · CapCut &amp; Clipchamp
                  </p>
                  <h4 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
                    Motion Design &amp; Creator Reels
                  </h4>
                </div>
                <Link
                  to="/marketing/videos"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#b80008] transition-transform hover:scale-[1.02]"
                >
                  Open Full Video Studio <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {REAL_CREATOR_EDITS.map((video) => (
                  <ReelVideoCard key={video.id} video={video} variant="dark" />
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SLIDE 7: Facebook / Meta Management (White Section) */}
      <section className="bg-white py-16 text-[#141414] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-[#0866FF] text-white shadow-lg sm:h-24 sm:w-24">
                  <span className="font-behance-heavy text-5xl sm:text-6xl">f</span>
                </div>
                <CurlyArrow
                  color="#141414"
                  direction="right-down"
                  className="hidden h-20 w-24 sm:block"
                />
              </div>

              <div className="text-right">
                <h3 className="font-behance-heavy text-4xl leading-none text-[#1c1c1c] sm:text-6xl lg:text-7xl">
                  Facebook
                </h3>
                <span className="font-behance-script -mt-2 block text-6xl leading-none text-[#1c1c1c] sm:text-7xl lg:text-8xl">
                  management
                </span>
              </div>
            </div>
          </MotionReveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <MotionReveal direction="left">
              <ul className="space-y-2.5 text-sm leading-relaxed text-neutral-800 sm:text-base">
                {FACEBOOK_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </MotionReveal>
            <MotionReveal direction="right" delay={120}>
              <MetaManagementMockup />
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* SLIDE 8: YouTube Management (Bold Red Section) */}
      <section className="bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <h3 className="font-behance-heavy text-4xl leading-none sm:text-6xl lg:text-7xl">
                  Youtube
                </h3>
                <span className="font-behance-script -mt-2 block text-6xl leading-none text-white sm:text-7xl lg:text-8xl">
                  management
                </span>
              </div>

              <div className="flex items-center gap-4">
                <CurlyArrow
                  color="#ffffff"
                  direction="right-down"
                  className="hidden h-20 w-24 sm:block"
                />
                <div className="grid h-20 w-28 place-items-center rounded-3xl bg-white text-[#b80008] shadow-xl sm:h-24 sm:w-32">
                  <Youtube size={52} aria-hidden="true" />
                </div>
              </div>
            </div>
          </MotionReveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <MotionReveal direction="left">
              <YouTubeStudioMockup />
            </MotionReveal>
            <MotionReveal direction="right" delay={120}>
              <ul className="space-y-2.5 text-sm leading-relaxed text-white/95 sm:text-base">
                {YOUTUBE_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* SLIDE 9: LinkedIn & Outreach Management (White Section) */}
      <section className="bg-white py-16 text-[#141414] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="grid h-20 w-20 place-items-center rounded-2xl bg-[#0A66C2] text-white shadow-lg sm:h-24 sm:w-24">
                  <Linkedin size={46} aria-hidden="true" />
                </div>
                <CurlyArrow
                  color="#141414"
                  direction="right-down"
                  className="hidden h-20 w-24 sm:block"
                />
              </div>

              <div className="text-right">
                <h3 className="font-behance-heavy text-4xl leading-none text-[#1c1c1c] sm:text-6xl lg:text-7xl">
                  Linkedin
                </h3>
                <span className="font-behance-script -mt-2 block text-6xl leading-none text-[#1c1c1c] sm:text-7xl lg:text-8xl">
                  management
                </span>
              </div>
            </div>
          </MotionReveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr]">
            <MotionReveal direction="left">
              <ul className="space-y-2.5 text-sm leading-relaxed text-neutral-800 sm:text-base">
                {LINKEDIN_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </MotionReveal>
            <MotionReveal direction="right" delay={120}>
              <LinkedInAnalyticsMockup />
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* SLIDE 10: 2. Content Calendar & Strategy (Bold Red Section) */}
      <section
        id="content-calendar"
        className="scroll-mt-16 bg-brand-red py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <h2 className="font-behance-heavy text-4xl leading-[0.95] sm:text-6xl lg:text-7xl">
                  2. Content
                  <br />
                  Calendar
                </h2>
                <span className="font-behance-script mt-1 block text-5xl leading-none text-white sm:text-7xl">
                  &amp; Strategy
                </span>
              </div>

              <div className="hidden items-center gap-4 lg:flex">
                <img
                  src="/marketing/planning-workflow.png"
                  alt="Content planning notebook and schedule swatches"
                  className="m-card-lift h-36 w-60 rounded-xl border border-white/25 object-cover shadow-xl"
                />
              </div>
            </div>

            <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1fr_auto]">
              <ul className="space-y-2 text-sm leading-relaxed text-white/95 sm:text-base">
                {CALENDAR_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <CurlyArrow
                color="#ffffff"
                direction="down-loop"
                className="hidden h-24 w-24 lg:block"
              />
            </div>
          </MotionReveal>

          <MotionReveal delay={120}>
            <div className="mt-10">
              <ContentCalendarMockups />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SLIDE 11: 3. Audience Engagement & Community Building (White Section) */}
      <section
        id="audience-engagement"
        className="scroll-mt-16 bg-white py-16 text-[#141414] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <h2 className="font-behance-heavy text-4xl leading-[0.96] text-[#1c1c1c] sm:text-6xl lg:text-7xl">
                  3. Audience
                  <br />
                  Engagement
                </h2>
                <span className="font-behance-script mt-1 block text-5xl leading-none text-[#1c1c1c] sm:text-7xl">
                  &amp; Community Building
                </span>
              </div>

              <img
                src="/marketing/local-outreach.png"
                alt="RevQR local business cafe counter and WhatsApp outreach"
                className="m-card-lift hidden h-32 w-56 rounded-xl border border-black/10 object-cover shadow-lg lg:block"
              />
            </div>

            <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1fr_auto]">
              <ul className="space-y-2 text-sm leading-relaxed text-neutral-800 sm:text-base">
                {ENGAGEMENT_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <CurlyArrow
                color="#141414"
                direction="left-down"
                className="hidden h-20 w-24 lg:block"
              />
            </div>
          </MotionReveal>

          <MotionReveal delay={120}>
            <div className="mt-10">
              <AudienceEngagementMockups />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SLIDE 12: 4. Advertising, Product Ads & Campaign Strategy (Bold Red Section) */}
      <section id="advertising" className="scroll-mt-16 bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="font-behance-heavy text-4xl leading-[0.95] sm:text-6xl lg:text-7xl">
                  4. Advertising
                </h2>
                <span className="font-behance-script mt-1 block text-5xl leading-none text-white sm:text-7xl">
                  &amp; Campaign Strategy
                </span>
              </div>

              <Link
                to="/marketing/videos"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-extrabold text-[#b80008] shadow-xl transition-transform hover:scale-[1.03] sm:text-sm"
              >
                <Play size={14} fill="currentColor" aria-hidden="true" />
                Open Video &amp; Product Ads Page
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-8 grid gap-2 text-sm leading-relaxed text-white/95 sm:grid-cols-2 sm:gap-x-8 sm:text-base">
              {ADVERTISING_BULLETS.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </MotionReveal>

          <MotionReveal delay={100}>
            <div className="mt-10">
              <AdsManagerMockups />
            </div>
          </MotionReveal>

          {/* Real Product Ads Video Showcase (from products ads/ folder) */}
          <MotionReveal delay={140}>
            <div className="mt-12 rounded-3xl border border-white/25 bg-black/20 p-5 backdrop-blur-sm sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/75">
                    Real Product Ad Commercials · Google Flow, CapCut &amp; Clipchamp
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
                    9:16 Commercial Product Ad Films
                  </h3>
                </div>
                <Link
                  to="/marketing/videos"
                  className="inline-flex items-center gap-2 rounded-full border border-white px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#b80008]"
                >
                  Watch All Reels &amp; Storyboards <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {REAL_PRODUCT_ADS.map((ad) => (
                  <ReelVideoCard key={ad.id} video={ad} variant="dark" />
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SLIDE 13: 5. Creative Content & Copywriting (White Section) */}
      <section
        id="creative-copywriting"
        className="scroll-mt-16 bg-white py-16 text-[#141414] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div>
              <h2 className="font-behance-heavy text-4xl leading-[0.95] text-[#1c1c1c] sm:text-6xl lg:text-7xl">
                5. Creative
                <br />
                Content
              </h2>
              <span className="font-behance-script mt-1 block text-5xl leading-none text-[#1c1c1c] sm:text-7xl">
                &amp; Copywriting
              </span>
            </div>

            <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1fr_auto]">
              <ul className="space-y-2 text-sm leading-relaxed text-neutral-800 sm:text-base">
                {COPYWRITING_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <CurlyArrow
                color="#141414"
                direction="down-loop"
                className="hidden h-24 w-20 lg:block"
              />
            </div>
          </MotionReveal>

          <MotionReveal delay={120}>
            <div className="mt-10">
              <CopywritingSwipeCard />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SLIDE 14: 6. Leveraging AI (Bold Red Section) */}
      <section id="leveraging-ai" className="scroll-mt-16 bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="font-behance-heavy text-4xl leading-[0.95] sm:text-6xl lg:text-7xl">
                  6. Leveraging
                </h2>
                <span className="font-behance-script mt-1 block text-6xl leading-none text-white sm:text-7xl">
                  Ai
                </span>
              </div>

              <Link
                to="/marketing/campaigns"
                className="inline-flex items-center gap-2 rounded-full border border-white/60 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#b80008] sm:text-sm"
              >
                <Sparkles size={14} aria-hidden="true" />
                Explore Outreach &amp; Automation Systems
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-8 grid gap-2 text-sm leading-relaxed text-white/95 sm:grid-cols-2 sm:gap-x-8 sm:text-base">
              {LEVERAGING_AI_BULLETS.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </MotionReveal>

          <MotionReveal delay={120}>
            <div className="mt-10">
              <AiBrandPosterCarousel />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SLIDE 15: Thank You & Contact Footer */}
      <ThankYouFooter />
    </div>
  );
}
