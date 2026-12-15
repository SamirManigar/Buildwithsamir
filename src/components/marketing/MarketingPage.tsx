import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  CheckCircle2,
  Film,
  Instagram,
  Mail,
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
  FACEBOOK_BULLETS,
  INSTAGRAM_BULLETS,
  LEVERAGING_AI_BULLETS,
  MARKETING_CONTACT,
  REAL_CREATOR_EDITS,
  REAL_PRODUCT_ADS,
  SKILL_CATEGORIES,
  SOFTWARE_TOOLS,
  TABLE_OF_CONTENTS,
  WHAT_I_CONTRIBUTE,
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
  MetaManagementMockup,
  YouTubeStudioMockup,
} from "./MarketingMockups";

export function MarketingPage() {
  return (
    <div className="marketing-shell overflow-x-hidden">
      {/* HERO: Deep Crimson Editorial Cover Banner */}
      <section className="behance-cover-bg relative px-4 py-12 text-white sm:px-8 sm:py-16 lg:py-20">
        <div className="relative mx-auto max-w-6xl border border-[#e01b22]/85 px-5 py-12 sm:px-12 sm:py-16 lg:py-20">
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
            <h1 className="animate-cover-in font-cover-display behance-portfolio-word select-none text-[18vw] uppercase leading-[0.86] sm:text-[15vw] lg:text-[13.5rem]">
              PORTFOLIO
            </h1>
            <p className="animate-cover-in-delay mt-4 text-base font-extrabold uppercase tracking-[0.18em] text-white sm:mt-5 sm:text-xl md:text-2xl">
              {MARKETING_CONTACT.name}
            </p>
            <p className="animate-cover-in-delay mt-1.5 text-xs font-bold uppercase tracking-[0.2em] text-red-200 sm:text-sm">
              {MARKETING_CONTACT.roleTitle} · {MARKETING_CONTACT.location}
            </p>
            <p className="animate-cover-in-delay mt-5 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              {MARKETING_CONTACT.summary}
            </p>

            <div className="animate-cover-in-delay mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#selected-work"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#960006] transition-transform hover:scale-[1.03] sm:text-sm"
              >
                View Projects <ArrowDown size={14} aria-hidden="true" />
              </a>
              <Link
                to="/marketing/videos"
                className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-black/25 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#960006] sm:text-sm"
              >
                <Film size={14} aria-hidden="true" />
                Watch Video Work
              </Link>
              <a
                href={MARKETING_CONTACT.resume}
                download="Samir_Manigar_Social_Media_Marketing_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#960006] sm:text-sm"
              >
                <BookOpenText size={14} aria-hidden="true" />
                Download Résumé
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#960006] sm:text-sm"
              >
                <Mail size={14} aria-hidden="true" />
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT: HELLO, I'M SAMIR + Education + Credentials + Clickable Profiles */}
      <section id="about-me" className="scroll-mt-16 bg-white py-16 text-[#141414] sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.9fr_1.05fr] lg:gap-10 lg:px-12">
          <MotionReveal direction="left">
            <div>
              <p className="font-behance-heavy text-4xl tracking-tight text-[#111] sm:text-5xl">
                HELLO, I&apos;M
              </p>
              <h2 className="font-behance-brush mt-1 text-6xl leading-[1.05] text-[#b80008] sm:text-7xl">
                {MARKETING_CONTACT.firstName}
              </h2>
              <p className="mt-4 text-lg font-bold text-[#141414] sm:text-xl">
                {MARKETING_CONTACT.roleTitle}
              </p>

              <h3 className="mt-6 text-base font-bold text-[#b80008]">About Me</h3>
              <p className="mt-2.5 text-sm leading-7 text-neutral-800 sm:text-[15px]">
                I&apos;m a <strong>B.Sc. Computer Science graduate</strong> (Goa University) with
                practical project experience across <strong>independent creator channels</strong> (
                <a
                  href={MARKETING_CONTACT.youtubeChannels[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#b80008] underline"
                >
                  @NoCreditAI
                </a>
                ,{" "}
                <a
                  href={MARKETING_CONTACT.youtubeChannels[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#b80008] underline"
                >
                  @KuroRep
                </a>
                ,{" "}
                <a
                  href={MARKETING_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#b80008] underline"
                >
                  @pixeon_4k
                </a>
                ), <strong>product promotion concepts</strong>, and{" "}
                <strong>digital outreach experiments</strong>. Completed the{" "}
                <strong>Lenovo LEAP NextGen Scholar AI internship</strong> (Summer 2025), and I
                bring a technical foundation in web products and automation as a practical
                differentiator in digital marketing and growth roles.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={MARKETING_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3.5 py-1.5 text-xs font-bold text-neutral-800 transition-colors hover:border-[#b80008] hover:text-[#b80008]"
                >
                  <Instagram size={13} aria-hidden="true" />
                  @pixeon_4k
                </a>
                {MARKETING_CONTACT.youtubeChannels.map((ch) => (
                  <a
                    key={ch.handle}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3.5 py-1.5 text-xs font-bold text-neutral-800 transition-colors hover:border-[#b80008] hover:text-[#b80008]"
                  >
                    <Youtube size={13} aria-hidden="true" />
                    {ch.handle}
                  </a>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* Center Editorial Studio Card */}
          <MotionReveal delay={80}>
            <div className="flex flex-col items-center">
              <div className="m-card-lift relative w-full max-w-[330px] overflow-hidden rounded-3xl border border-black/10 bg-neutral-100 shadow-2xl">
                <img
                  src="/marketing/creator-content.png"
                  alt="Samir Manigar creative workstation with video timeline, storyboard tablet, camera, and headphones"
                  className="aspect-[4/5] w-full object-cover grayscale contrast-125"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="inline-block rounded-full bg-[#b80008] px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                    Goa, India · Remote Friendly
                  </span>
                  <p className="mt-2 text-sm font-extrabold">@NoCreditAI · @KuroRep · @pixeon_4k</p>
                  <p className="text-[11px] text-white/85">
                    Independent Content · Product Concepts · Outreach
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Right: Education, Experience, Tools, Contact */}
          <MotionReveal direction="right" delay={120}>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-[#b80008]">Education</h3>
                <div className="mt-2.5 space-y-2.5">
                  {EDUCATION_LIST.map((edu) => (
                    <div key={edu.title} className="grid grid-cols-[100px_1fr] gap-3 text-xs">
                      <span className="font-semibold text-neutral-700">{edu.period}</span>
                      <div>
                        <p className="font-extrabold text-[#111]">{edu.title}</p>
                        <p className="font-semibold text-neutral-800">{edu.org}</p>
                        <p className="text-neutral-600">{edu.place}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#b80008]">Projects &amp; Training</h3>
                <div className="mt-2.5 space-y-2.5">
                  {CREDENTIALS_LIST.map((item) => (
                    <div key={item.title} className="grid grid-cols-[100px_1fr] gap-3 text-xs">
                      <span className="font-semibold text-neutral-700">{item.period}</span>
                      <div>
                        <p className="font-extrabold text-[#111]">{item.title}</p>
                        <p className="text-neutral-700">{item.org}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#b80008]">Tools &amp; Platforms</h3>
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
                <h3 className="text-sm font-bold text-[#b80008]">Direct Contact</h3>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  <div>
                    <span className="mb-1 block text-[10px] font-semibold text-neutral-600">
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
                    <span className="mb-1 block text-[10px] font-semibold text-neutral-600">
                      Phone / WhatsApp
                    </span>
                    <a
                      href={`https://wa.me/${MARKETING_CONTACT.whatsapp.slice(1)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block truncate rounded-full bg-[#b80008] px-4 py-2 text-center text-xs font-bold text-white transition-colors hover:bg-[#111]"
                    >
                      {MARKETING_CONTACT.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>

        {/* RECRUITER CONVERSION: What I Can Contribute */}
        <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="rounded-3xl border border-black/15 bg-neutral-50 p-6 sm:p-9">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b80008]">
                    For Hiring Teams &amp; Agencies
                  </p>
                  <h2 className="font-behance-heavy mt-1 text-3xl text-[#111] sm:text-4xl">
                    What I Can Contribute
                  </h2>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#b80008] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#111]"
                >
                  Open to Goa &amp; Remote Roles <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {WHAT_I_CONTRIBUTE.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-black/10 bg-white p-3.5 text-sm font-semibold text-[#111]"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-[#b80008]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SKILLS: 4 Organized Recruiter Categories (Bold Brand Red Section) */}
      <section id="skills" className="scroll-mt-16 bg-brand-red relative py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="font-behance-heavy text-5xl leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
                  Skills &amp;
                  <br />
                  Capabilities
                </h2>
              </div>
              <CurlyArrow
                color="#ffffff"
                direction="right-down"
                className="hidden h-20 w-24 sm:block"
              />
            </div>
          </MotionReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <MotionReveal key={cat.title} delay={idx * 60}>
                <div className="flex h-full flex-col rounded-2xl border border-white/25 bg-black/15 p-6 backdrop-blur-sm">
                  <PillOutlineBadge variant="white">{cat.title}</PillOutlineBadge>
                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-white">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TABLE OF CONTENTS (Crisp White Section) */}
      <section className="bg-white py-16 text-[#141414] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="relative mb-10">
              <span className="font-behance-script block text-5xl leading-none text-[#b80008] sm:text-6xl">
                Selected
              </span>
              <h2 className="font-behance-heavy -mt-3 text-5xl tracking-tight text-[#111] sm:text-7xl">
                Work Index
              </h2>
            </div>
          </MotionReveal>

          <div className="divide-y divide-black/75 border-y border-black/75">
            {TABLE_OF_CONTENTS.map((row, idx) => (
              <MotionReveal key={row.num} delay={idx * 40}>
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
                      className="shrink-0 text-neutral-500 transition-transform group-hover:translate-x-1 group-hover:text-[#b80008]"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK 1: Product Advertising Concepts (Bold Red Section — Strongest Work First) */}
      <section id="selected-work" className="scroll-mt-16 bg-white pb-6 pt-6 text-[#141414]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-baseline gap-4">
            <span className="font-behance-heavy text-4xl text-[#1e1e1e] sm:text-6xl">
              Selected Work
            </span>
          </div>
        </div>
      </section>

      <section
        id="product-ads-work"
        className="scroll-mt-16 bg-brand-red py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="font-behance-heavy text-4xl leading-[0.95] sm:text-6xl lg:text-7xl">
                  1. Product Ads
                </h2>
                <span className="font-behance-script mt-1 block text-5xl leading-none text-white sm:text-7xl">
                  &amp; Commercial Concepts
                </span>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
                  Self-initiated, unofficial 9:16 commercial concepts created to practice product
                  storytelling, visual direction, and AI-assisted video workflows with Google Flow,
                  CapCut, and Clipchamp. Not commissioned brand advertisements.
                </p>
              </div>

              <Link
                to="/marketing/videos"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-extrabold text-[#b80008] shadow-xl transition-transform hover:scale-[1.03] sm:text-sm"
              >
                <Play size={14} fill="currentColor" aria-hidden="true" />
                Open Full Video &amp; Product Ads Page
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REAL_PRODUCT_ADS.map((ad, idx) => (
              <MotionReveal key={ad.id} delay={idx * 70}>
                <ReelVideoCard video={ad} variant="dark" />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK 2: Creator Channels & Video Editing Samples (Crisp White Section) */}
      <section id="creator-work" className="scroll-mt-16 bg-white py-16 text-[#141414] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <h2 className="font-behance-heavy text-4xl leading-[0.95] text-[#1c1c1c] sm:text-6xl lg:text-7xl">
                  2. Creator Work
                </h2>
                <span className="font-behance-script mt-1 block text-5xl leading-none text-[#b80008] sm:text-7xl">
                  YouTube &amp; Reel Editing Samples
                </span>
              </div>

              <div className="grid h-20 w-28 place-items-center rounded-3xl bg-[#b80008] text-white shadow-xl">
                <Youtube size={48} aria-hidden="true" />
              </div>
            </div>
          </MotionReveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <MotionReveal direction="left">
              <YouTubeStudioMockup />
            </MotionReveal>
            <MotionReveal direction="right" delay={100}>
              <ul className="space-y-2.5 text-sm leading-relaxed text-neutral-800 sm:text-base">
                {YOUTUBE_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b80008]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </MotionReveal>
          </div>

          {/* Creator Reel Editing Samples (with transparent editor attribution) */}
          <MotionReveal delay={120}>
            <div className="mt-14 rounded-3xl border border-black/15 bg-neutral-50 p-5 sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#b80008]">
                    Creator Reel Editing · Production Collaborations
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-[#111] sm:text-2xl">
                    Short-Form Reel Editing &amp; Pacing Samples
                  </h3>
                  <p className="mt-1 max-w-2xl text-xs text-neutral-600 sm:text-sm">
                    Showcasing retention hooks, UI compositing, and narrative pacing produced in
                    collaboration with external video editors (contributions and credits noted on
                    each card).
                  </p>
                </div>
                <Link
                  to="/marketing/videos"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111] px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#b80008]"
                >
                  View All Videos <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {REAL_CREATOR_EDITS.map((video) => (
                  <ReelVideoCard key={video.id} video={video} variant="light" />
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SELECTED WORK 3: RevQR Promotional Project, Instagram & Ads Learning (Bold Red Section) */}
      <section id="revqr-social" className="scroll-mt-16 bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <h2 className="font-behance-heavy text-4xl leading-[0.95] sm:text-6xl lg:text-7xl">
                  3. RevQR &amp; Social
                </h2>
                <span className="font-behance-script mt-1 block text-5xl leading-none text-white sm:text-7xl">
                  Instagram &amp; Ad Structure Demos
                </span>
              </div>
              <div className="grid h-20 w-20 place-items-center rounded-3xl border-4 border-white">
                <Instagram size={42} aria-hidden="true" />
              </div>
            </div>
          </MotionReveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <MotionReveal direction="left">
              <InstagramShowcaseMockup />
            </MotionReveal>
            <MotionReveal direction="right" delay={100}>
              <div className="space-y-6">
                <ul className="space-y-2.5 text-sm leading-relaxed text-white sm:text-base">
                  {INSTAGRAM_BULLETS.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl border border-white/25 bg-black/20 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-red-200">
                    RevQR Promotional Experiment (Compliant Messaging)
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/95">
                    For <strong>RevQR</strong>, I prepared QR counter standee previews and product
                    explanations focused on one goal:{" "}
                    <strong>
                      &ldquo;Make it easier for customers to share their honest experience.&rdquo;
                    </strong>{" "}
                    No selective review filtering or automated rating claims.
                  </p>
                  <Link
                    to="/marketing/campaigns"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-white underline hover:text-red-200"
                  >
                    Read Full RevQR Case Breakdown <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal delay={120}>
            <div className="mt-14 space-y-6 border-t border-white/20 pt-12">
              <div>
                <h3 className="font-behance-heavy text-2xl sm:text-3xl">
                  Sample Campaign &amp; Meta Business Suite Demonstrations
                </h3>
                <ul className="mt-4 grid gap-2 text-sm text-white/95 sm:grid-cols-2">
                  {ADVERTISING_BULLETS.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <AdsManagerMockups />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SELECTED WORK 4: Content Planning, Calendars & Copywriting (Crisp White Section) */}
      <section
        id="content-planning"
        className="scroll-mt-16 bg-white py-16 text-[#141414] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <h2 className="font-behance-heavy text-4xl leading-[0.95] text-[#1c1c1c] sm:text-6xl lg:text-7xl">
                  4. Content
                  <br />
                  Planning
                </h2>
                <span className="font-behance-script mt-1 block text-5xl leading-none text-[#b80008] sm:text-7xl">
                  Calendars &amp; Copywriting
                </span>
              </div>

              <img
                src="/marketing/planning-workflow.png"
                alt="Overhead desk view of editorial content calendar grid, workflow sketch notebook, and color swatches"
                className="m-card-lift hidden h-36 w-60 rounded-xl border border-black/10 object-cover shadow-lg lg:block"
              />
            </div>

            <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1fr_auto]">
              <ul className="space-y-2 text-sm leading-relaxed text-neutral-800 sm:text-base">
                {CALENDAR_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b80008]" />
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

          <MotionReveal delay={80}>
            <div className="mt-10">
              <ContentCalendarMockups />
            </div>
          </MotionReveal>

          <MotionReveal delay={100}>
            <div className="mt-14 border-t border-black/10 pt-12">
              <h3 className="font-behance-heavy text-2xl text-[#111] sm:text-3xl">
                Meta Business Suite Scheduling Fundamentals
              </h3>
              <ul className="mt-3 mb-6 grid gap-2 text-sm text-neutral-700 sm:grid-cols-2">
                {FACEBOOK_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <MetaManagementMockup />
            </div>
          </MotionReveal>

          <MotionReveal delay={120}>
            <div className="mt-14 border-t border-black/10 pt-12">
              <h3 className="font-behance-heavy text-2xl text-[#111] sm:text-3xl">
                Creative Copywriting &amp; Caption Concepts
              </h3>
              <ul className="mt-3 mb-6 grid gap-2 text-sm text-neutral-700 sm:grid-cols-2">
                {COPYWRITING_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b80008]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <CopywritingSwipeCard />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SELECTED WORK 5: Outreach, Community & AI Workflows (Bold Red Section) */}
      <section id="outreach-ai" className="scroll-mt-16 bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="font-behance-heavy text-4xl leading-[0.95] sm:text-6xl lg:text-7xl">
                  5. Outreach
                  <br />
                  &amp; AI Workflows
                </h2>
                <span className="font-behance-script mt-1 block text-5xl leading-none text-white sm:text-7xl">
                  Research, Engagement &amp; Automation
                </span>
              </div>

              <Link
                to="/marketing/campaigns"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-extrabold text-[#b80008] shadow-xl transition-transform hover:scale-[1.03] sm:text-sm"
              >
                <Sparkles size={14} aria-hidden="true" />
                Explore Campaigns &amp; Outreach Case Studies
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-8 grid gap-2 text-sm leading-relaxed text-white/95 sm:grid-cols-2 sm:gap-x-8 sm:text-base">
              {ENGAGEMENT_BULLETS.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </MotionReveal>

          <MotionReveal delay={100}>
            <div className="mt-10">
              <AudienceEngagementMockups />
            </div>
          </MotionReveal>

          <MotionReveal delay={120}>
            <div className="mt-14 border-t border-white/20 pt-12">
              <h3 className="font-behance-heavy text-2xl sm:text-3xl">
                AI-Assisted Content &amp; Poster Workflow
              </h3>
              <ul className="mt-3 mb-8 grid gap-2 text-sm text-white/95 sm:grid-cols-2">
                {LEVERAGING_AI_BULLETS.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <AiBrandPosterCarousel />
            </div>
          </MotionReveal>
        </div>
      </section>

      <ThankYouFooter />
    </div>
  );
}
