import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpenText,
  BriefcaseBusiness,
  Code2,
  Cpu,
  GraduationCap,
  QrCode,
  Workflow,
} from "lucide-react";
import {
  CERTIFICATIONS,
  DEV_SKILLS_CORE_OTHER,
  DEV_SKILLS_PROGRAMMING_WEB,
  DEV_TABLE_OF_CONTENTS,
  DEV_TOOLS_BADGES,
  EDUCATION,
  PROFILE,
  PROJECTS,
  TIMELINE,
} from "@/lib/portfolio-data";
import {
  DevCurlyArrow,
  DevHeader,
  DevPillBadge,
  DevReveal,
  DevThankYouFooter,
} from "./DevEditorialChrome";
import {
  EngineeringWorkflowMockup,
  LeadAutomationMockup,
  PredictiveModelingMockup,
  RevQRTechMockup,
} from "./DevEditorialMockups";

export function DevPortfolioPage() {
  const revqr = PROJECTS[0];
  const leadAuto = PROJECTS[1];
  const predictive = PROJECTS[2];

  return (
    <div id="top" className="dev-shell min-h-screen overflow-x-hidden bg-white text-[#111827]">
      <DevHeader />

      {/* SLIDE 1: Deep Professional Navy-Blue Editorial Cover Banner */}
      <section className="dev-cover-bg relative px-4 py-12 text-white sm:px-8 sm:py-16 lg:py-20">
        <div className="relative mx-auto max-w-6xl border border-[#3b82f6]/80 px-5 py-14 sm:px-12 sm:py-20 lg:py-24">
          <span className="absolute -left-1.5 -top-1.5 h-3 w-3 bg-[#3b82f6]" aria-hidden="true" />
          <span className="absolute -right-1.5 -top-1.5 h-3 w-3 bg-[#3b82f6]" aria-hidden="true" />
          <span
            className="absolute -bottom-1.5 -left-1.5 h-3 w-3 bg-[#3b82f6]"
            aria-hidden="true"
          />
          <span
            className="absolute -bottom-1.5 -right-1.5 h-3 w-3 bg-[#3b82f6]"
            aria-hidden="true"
          />

          <div className="flex flex-col items-center text-center">
            <h1 className="dev-animate-cover font-cover-display dev-portfolio-word select-none text-[21vw] uppercase leading-[0.86] sm:text-[18vw] lg:text-[15.5rem]">
              PORTFOLIO
            </h1>
            <p className="dev-animate-cover-delay mt-4 text-sm font-medium uppercase tracking-[0.22em] text-white/95 sm:mt-6 sm:text-xl md:text-2xl">
              SOFTWARE TRAINEE &amp; JUNIOR DEVELOPER
            </p>
            <p className="dev-animate-cover-delay mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-blue-100/75 sm:text-sm">
              SAMIR AHMAD MANIGAR · B.SC. COMPUTER SCIENCE · GOA, INDIA
            </p>

            <div className="dev-animate-cover-delay mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#about-me"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0b2e6b] transition-transform hover:scale-[1.03] sm:text-sm"
              >
                Explore Portfolio <ArrowDown size={14} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.resume}
                download="Samir_Ahmad_Manigar_CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-black/25 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0b2e6b] sm:text-sm"
              >
                <BookOpenText size={14} aria-hidden="true" />
                Download CV (PDF)
              </a>
              <Link
                to="/marketing"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold text-white/90 transition-colors hover:border-white hover:text-white sm:text-sm"
              >
                Marketing Portfolio ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 2: HELLO, I'M SAMIR — Summary, Workspace Visual, Education, Experience, Stack & Contact */}
      <section id="about-me" className="bg-white py-16 text-[#111827] sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.9fr_1.05fr] lg:gap-10 lg:px-12">
          {/* Left: Hello + Brush Name + Professional Summary */}
          <DevReveal direction="left">
            <div>
              <p className="font-behance-heavy text-4xl tracking-tight text-[#111827] sm:text-5xl">
                HELLO, I&apos;M
              </p>
              <h2 className="font-behance-brush mt-1 text-6xl leading-[1.05] text-[#0f3d91] sm:text-7xl">
                {PROFILE.firstName}
              </h2>
              <p className="mt-4 text-base font-bold text-[#111827] sm:text-lg">{PROFILE.role}</p>

              <h3 className="mt-6 text-base font-bold text-[#0f3d91]">Professional Summary</h3>
              <p className="mt-2.5 text-sm leading-7 text-slate-700 sm:text-[15px]">
                <strong>B.Sc. Computer Science graduate</strong> seeking{" "}
                <strong>
                  Software Engineer Trainee, Junior Developer, QA Trainee, or Software Intern
                </strong>{" "}
                roles. Currently building programming fundamentals in <strong>Python</strong> and
                strengthening knowledge of <strong>databases, software engineering</strong>, and{" "}
                <strong>web technologies</strong>. Hands-on with{" "}
                <strong>
                  AI-assisted product prototyping, deployment workflows, testing, documentation
                </strong>
                , and software refinement.
              </p>
            </div>
          </DevReveal>

          {/* Center: Editorial Monochrome / Slate-Blue Developer Studio Card */}
          <DevReveal delay={100}>
            <div className="flex flex-col items-center">
              <div className="d-card-lift relative w-full max-w-[335px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-2xl">
                <img
                  src="/dev-studio.jpg"
                  alt="Samir Manigar software development and database planning desk"
                  className="aspect-[4/5] w-full object-cover contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06183b]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="inline-block rounded-full bg-[#0f3d91] px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                    {PROFILE.location} · {PROFILE.languages}
                  </span>
                  <p className="mt-2 text-sm font-extrabold">B.Sc. Computer Science (2023–2026)</p>
                  <p className="text-[11px] text-blue-100/80">
                    Python · SQL · Web Prototyping · Testing &amp; Deploy
                  </p>
                </div>
              </div>
            </div>
          </DevReveal>

          {/* Right: Education, Experience, Technical Tools, Contact */}
          <DevReveal direction="right" delay={140}>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-[#0f3d91]">Education</h3>
                <div className="mt-2.5 grid grid-cols-[105px_1fr] gap-3 text-xs">
                  <span className="font-semibold text-slate-600">{EDUCATION.period}</span>
                  <div>
                    <p className="font-extrabold text-[#111827]">{EDUCATION.degree}</p>
                    <p className="font-semibold text-slate-800">{EDUCATION.school}</p>
                    <p className="text-slate-500">{EDUCATION.coursework}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0f3d91]">Experience &amp; Internship</h3>
                <div className="mt-2.5 space-y-2.5">
                  {TIMELINE.map((item) => (
                    <div key={item.title} className="grid grid-cols-[105px_1fr] gap-3 text-xs">
                      <span className="font-semibold text-slate-600">{item.period}</span>
                      <div>
                        <p className="font-extrabold text-[#111827]">{item.title}</p>
                        <p className="text-slate-600">{item.org}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0f3d91]">Software &amp; Stack</h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {DEV_TOOLS_BADGES.map((tool) => (
                    <div
                      key={tool.name}
                      className="d-card-lift inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-[#111827]"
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
                <h3 className="text-sm font-bold text-[#0f3d91]">Contact</h3>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  <div>
                    <span className="mb-1 block text-[10px] font-semibold text-slate-500">
                      Email
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate rounded-full bg-[#111827] px-4 py-2 text-center text-xs font-bold text-white transition-colors hover:bg-[#0f3d91]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <div>
                    <span className="mb-1 block text-[10px] font-semibold text-slate-500">
                      Phone / GitHub
                    </span>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block truncate rounded-full bg-[#0f3d91] px-4 py-2 text-center text-xs font-bold text-white transition-colors hover:bg-[#111827]"
                    >
                      {PROFILE.phoneDisplay} · GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </DevReveal>
        </div>
      </section>

      {/* SLIDE 3: SKILLS & CORE KNOWLEDGE (Bold Royal Blue Section) */}
      <section id="skills" className="scroll-mt-16 bg-brand-blue py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:px-12">
          <DevReveal direction="left">
            <div className="flex flex-col justify-between gap-10">
              <div className="flex items-start gap-4">
                <div className="d-card-lift w-64 rounded-2xl border border-white/20 bg-white p-4 text-[#111827] shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-[11px] font-extrabold text-[#0f3d91]">CV CORE STACK</span>
                    <Code2 size={15} className="text-[#0f3d91]" />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-bold">
                    {[
                      "Python",
                      "SQL",
                      "HTML & CSS",
                      "React / Next",
                      "Supabase",
                      "Git / GitHub",
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-[#0f3d91]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <DevCurlyArrow
                  color="#ffffff"
                  direction="right-down"
                  className="mt-8 hidden h-24 w-28 sm:block"
                />
              </div>

              <div>
                <h2 className="font-behance-heavy text-5xl leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
                  Skills &amp;
                  <br />
                  Knowledge
                </h2>
              </div>
            </div>
          </DevReveal>

          <DevReveal direction="right" delay={120}>
            <div className="space-y-10">
              <div>
                <DevPillBadge variant="white">Programming &amp; Web</DevPillBadge>
                <ul className="mt-5 grid gap-2 text-sm leading-relaxed text-white/95 sm:text-base">
                  {DEV_SKILLS_PROGRAMMING_WEB.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <DevPillBadge variant="white">Core Knowledge &amp; Other</DevPillBadge>
                <ul className="mt-5 grid gap-2 text-sm leading-relaxed text-white/95 sm:text-base">
                  {DEV_SKILLS_CORE_OTHER.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </DevReveal>
        </div>
      </section>

      {/* SLIDE 4: TABLE OF CONTENTS (Crisp White Section) */}
      <section className="bg-white py-16 text-[#111827] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <DevReveal>
            <div className="relative mb-10">
              <span className="font-behance-script block text-5xl leading-none text-[#0f3d91] sm:text-6xl">
                Table of
              </span>
              <h2 className="font-behance-heavy -mt-3 text-5xl tracking-tight text-[#111827] sm:text-7xl">
                Contents
              </h2>
            </div>
          </DevReveal>

          <div className="divide-y divide-slate-900/75 border-y border-slate-900/75">
            {DEV_TABLE_OF_CONTENTS.map((row, idx) => (
              <DevReveal key={row.num} delay={idx * 45}>
                <a
                  href={row.href}
                  className="group grid items-center gap-3 py-5 transition-colors hover:bg-blue-50/50 sm:grid-cols-[1.15fr_0.85fr] sm:gap-8 sm:px-3 sm:py-6"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-cover-display text-2xl text-[#111827] group-hover:text-[#0f3d91] sm:text-3xl">
                      {row.num}
                    </span>
                    <span className="font-cover-display text-2xl tracking-wide text-[#111827] group-hover:text-[#0f3d91] sm:text-3xl">
                      {row.title}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm leading-snug text-slate-700 sm:text-base">{row.desc}</p>
                    <ArrowRight
                      size={16}
                      className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#0f3d91]"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              </DevReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 5: 1. Featured Projects Header Divider */}
      <section id="projects" className="scroll-mt-16 bg-white pb-8 pt-10 text-[#111827]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <DevReveal>
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-behance-heavy text-5xl text-[#111827] sm:text-7xl">1.</span>
              <h2 className="font-behance-heavy text-3xl tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
                Featured Projects
              </h2>
            </div>
            <div className="mt-4 flex justify-center">
              <div className="h-10 border-l-[3px] border-dashed border-slate-800" />
            </div>
          </DevReveal>
        </div>
      </section>

      {/* PROJECT 1: RevQR | Business Review QR Platform (Bold Royal Blue Section) */}
      <section className="bg-brand-blue py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <DevReveal>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <h3 className="font-behance-heavy text-4xl leading-none sm:text-6xl lg:text-7xl">
                  {revqr.name}
                </h3>
                <span className="font-behance-script -mt-2 block text-6xl leading-none text-white sm:text-7xl lg:text-8xl">
                  review platform
                </span>
              </div>
              <div className="flex items-center gap-4">
                <DevCurlyArrow
                  color="#ffffff"
                  direction="down-loop"
                  className="hidden h-20 w-20 sm:block"
                />
                <div className="grid h-20 w-20 place-items-center rounded-3xl border-4 border-white sm:h-24 sm:w-24">
                  <QrCode size={46} aria-hidden="true" />
                </div>
              </div>
            </div>
          </DevReveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
            <DevReveal direction="left">
              <RevQRTechMockup />
            </DevReveal>
            <DevReveal direction="right" delay={120}>
              <div className="space-y-4">
                <DevPillBadge variant="white">{revqr.tagline}</DevPillBadge>
                <ul className="space-y-2.5 text-sm leading-relaxed text-white/95 sm:text-base">
                  {revqr.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-2">
                  {revqr.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-bold text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </DevReveal>
          </div>
        </div>
      </section>

      {/* PROJECT 2: Lead Automation / Web Product Prototyping (Crisp White Section) */}
      <section className="bg-white py-16 text-[#111827] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <DevReveal>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="grid h-20 w-20 place-items-center rounded-3xl bg-[#0f3d91] text-white shadow-lg sm:h-24 sm:w-24">
                  <Workflow size={44} aria-hidden="true" />
                </div>
                <DevCurlyArrow
                  color="#111827"
                  direction="right-down"
                  className="hidden h-20 w-24 sm:block"
                />
              </div>

              <div className="text-right">
                <h3 className="font-behance-heavy text-4xl leading-none text-[#111827] sm:text-6xl lg:text-7xl">
                  {leadAuto.name}
                </h3>
                <span className="font-behance-script -mt-2 block text-6xl leading-none text-[#0f3d91] sm:text-7xl lg:text-8xl">
                  web prototyping
                </span>
              </div>
            </div>
          </DevReveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr]">
            <DevReveal direction="left">
              <div className="space-y-4">
                <DevPillBadge variant="dark">{leadAuto.tagline}</DevPillBadge>
                <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {leadAuto.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f3d91]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-2">
                  {leadAuto.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </DevReveal>
            <DevReveal direction="right" delay={120}>
              <LeadAutomationMockup />
            </DevReveal>
          </div>
        </div>
      </section>

      {/* PROJECT 3: Predictive Modeling Case Studies (Bold Royal Blue Section) */}
      <section className="bg-brand-blue py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <DevReveal>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <h3 className="font-behance-heavy text-4xl leading-none sm:text-6xl lg:text-7xl">
                  Predictive
                </h3>
                <span className="font-behance-script -mt-2 block text-6xl leading-none text-white sm:text-7xl lg:text-8xl">
                  modeling studies
                </span>
              </div>

              <div className="flex items-center gap-4">
                <DevCurlyArrow
                  color="#ffffff"
                  direction="right-down"
                  className="hidden h-20 w-24 sm:block"
                />
                <div className="grid h-20 w-24 place-items-center rounded-3xl bg-white text-[#0f3d91] shadow-xl sm:h-24 sm:w-28">
                  <Cpu size={48} aria-hidden="true" />
                </div>
              </div>
            </div>
          </DevReveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <DevReveal direction="left">
              <PredictiveModelingMockup />
            </DevReveal>
            <DevReveal direction="right" delay={120}>
              <div className="space-y-4">
                <DevPillBadge variant="white">{predictive.tagline}</DevPillBadge>
                <ul className="space-y-2.5 text-sm leading-relaxed text-white/95 sm:text-base">
                  {predictive.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-2">
                  {predictive.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-bold text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </DevReveal>
          </div>
        </div>
      </section>

      {/* SECTION 2: Experience & Lenovo LEAP Internship (Crisp White Section) */}
      <section id="experience" className="scroll-mt-16 bg-white py-16 text-[#111827] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <DevReveal>
            <div>
              <h2 className="font-behance-heavy text-4xl leading-[0.95] text-[#111827] sm:text-6xl lg:text-7xl">
                2. Experience
              </h2>
              <span className="font-behance-script mt-1 block text-5xl leading-none text-[#0f3d91] sm:text-7xl">
                &amp; Lenovo LEAP Internship
              </span>
            </div>
          </DevReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {TIMELINE.map((entry, idx) => (
              <DevReveal key={entry.title} delay={idx * 100}>
                <article
                  id={idx === 1 ? "internship" : undefined}
                  className="d-card-lift flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0f3d91] px-3 py-1 text-[11px] font-bold text-white">
                        <BriefcaseBusiness size={12} aria-hidden="true" />
                        {entry.org}
                      </span>
                      <span className="text-xs font-extrabold text-slate-600">{entry.period}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-extrabold text-[#111827] sm:text-2xl">
                      {entry.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                      {entry.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f3d91]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </DevReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Engineering & Deployment Workflow (Bold Royal Blue Section) */}
      <section id="workflow" className="scroll-mt-16 bg-brand-blue py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <DevReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="font-behance-heavy text-4xl leading-[0.95] sm:text-6xl lg:text-7xl">
                  3. Engineering
                </h2>
                <span className="font-behance-script mt-1 block text-5xl leading-none text-white sm:text-7xl">
                  &amp; Deployment Workflow
                </span>
              </div>
              <DevCurlyArrow
                color="#ffffff"
                direction="down-loop"
                className="hidden h-20 w-20 lg:block"
              />
            </div>
          </DevReveal>

          <DevReveal delay={100}>
            <div className="mt-10">
              <EngineeringWorkflowMockup />
            </div>
          </DevReveal>
        </div>
      </section>

      {/* SECTION 4: Education & Certifications (Crisp White Section) */}
      <section id="education" className="scroll-mt-16 bg-white py-16 text-[#111827] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <DevReveal>
            <div>
              <h2 className="font-behance-heavy text-4xl leading-[0.95] text-[#111827] sm:text-6xl lg:text-7xl">
                4. Education
              </h2>
              <span className="font-behance-script mt-1 block text-5xl leading-none text-[#0f3d91] sm:text-7xl">
                &amp; Certifications
              </span>
            </div>
          </DevReveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <DevReveal direction="left">
              <div className="d-card-lift h-full rounded-3xl border border-slate-200 bg-[#0b1528] p-7 text-white shadow-xl sm:p-9">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-3.5 py-1 text-xs font-bold">
                    <GraduationCap size={14} aria-hidden="true" /> Degree
                  </span>
                  <span className="text-xs font-bold text-blue-200">{EDUCATION.period}</span>
                </div>
                <h3 className="mt-5 text-2xl font-extrabold leading-snug sm:text-3xl">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-2 text-sm font-semibold text-blue-200">{EDUCATION.school}</p>
                <div className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-200">
                  <p>• {EDUCATION.major}</p>
                  <p>• Relevant Coursework: {EDUCATION.coursework}</p>
                </div>
              </div>
            </DevReveal>

            <DevReveal direction="right" delay={120}>
              <div className="space-y-3.5">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.name}
                    className="d-card-lift flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm"
                  >
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#0f3d91] text-white">
                      <Award size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-[#111827]">{cert.name}</h3>
                      <p className="mt-0.5 text-xs text-slate-600">{cert.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </DevReveal>
          </div>
        </div>
      </section>

      <DevThankYouFooter />
    </div>
  );
}
