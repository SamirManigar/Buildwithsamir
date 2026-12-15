import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Film, Mail, Workflow } from "lucide-react";
import { CAMPAIGN_PROJECTS, MARKETING_CONTACT } from "@/lib/marketing-data";
import { MotionReveal, PillOutlineBadge, ThankYouFooter } from "./MarketingChrome";

const OUTREACH_SCRIPTS = [
  {
    id: "whatsapp",
    label: "WhatsApp Intro Draft",
    target: "Outreach Experiment · Goa Local Businesses (Google Business Profile)",
    subject: "Sample QR counter preview for easier customer review access",
    lines: [
      "Hi [Owner Name], Samir here from Goa. While looking at local café listings on Google Maps, I built a quick RevQR counter standee preview tailored to your shop.",
      "It gives walk-in guests a simple scan-to-review link right at the counter so it's easier for customers to share their honest experience on Google.",
      "Happy to send over the 15-second preview image or clip if you'd like to take a look.",
    ],
  },
  {
    id: "reddit",
    label: "Reddit Value-First Draft",
    target: "Research & Community Note · r/smallbusiness",
    subject: "Removing friction from customer feedback access",
    lines: [
      "In local business discussions, the main friction usually isn't willingness — it's customers having to search the business name after leaving.",
      "Placing a direct QR link at the counter or receipt makes customer feedback easier to access without pressuring guests or filtering ratings.",
      "I've been prototyping this simple flow in RevQR and testing how local venues present it.",
    ],
  },
  {
    id: "email",
    label: "AurionStack Follow-Up Draft",
    target: "Experiment · Email Workflow Structure",
    subject: "Follow-up draft with relevant product overview",
    lines: [
      "Following up on my earlier note — sharing a concise summary of how the workflow organizes prospect research and follow-up status.",
      "Instead of sending generic pitches, each message is tailored to the business context observed during research.",
      "Let me know if you'd like to review a brief walkthrough.",
    ],
  },
];

export function CampaignsPage() {
  const [scriptId, setScriptId] = useState("whatsapp");
  const activeScript = OUTREACH_SCRIPTS.find((s) => s.id === scriptId) ?? OUTREACH_SCRIPTS[0];

  return (
    <div className="marketing-shell overflow-x-hidden">
      {/* Crimson Header */}
      <section className="behance-cover-bg px-4 py-12 text-white sm:px-8 sm:py-16">
        <div className="relative mx-auto max-w-6xl border border-[#e01b22]/85 px-6 py-12 sm:px-12 sm:py-16">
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

          <Link
            to="/marketing"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/90 hover:text-white"
          >
            <ArrowLeft size={14} aria-hidden="true" /> Back to Marketing Portfolio
          </Link>

          <div className="animate-cover-in mt-5 max-w-4xl">
            <h1 className="font-cover-display behance-portfolio-word text-6xl uppercase leading-[0.9] sm:text-8xl">
              CAMPAIGNS
            </h1>
            <p className="font-behance-script -mt-2 text-5xl text-white sm:text-6xl">
              &amp; Outreach Case Notes
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              Structured documentation of my independent projects and outreach experiments — RevQR,
              AurionStack, GapTuber, and VisioScript — clearly separating completed builds,
              experiments, and unmeasured outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Structured 8-Part Case Studies (Crisp White Section) */}
      <section className="bg-white py-16 text-[#141414] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="mb-10 border-b border-black/10 pb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b80008]">
                Verified Project Documentation
              </p>
              <h2 className="font-behance-heavy mt-1 text-3xl text-[#111] sm:text-5xl">
                Independent Projects &amp; Experiments
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-700">
                Each project below uses a transparent 8-part structure distinguishing completed work
                from outreach experiments, without fabricated metrics.
              </p>
            </div>
          </MotionReveal>

          <div className="grid gap-8 lg:grid-cols-2">
            {CAMPAIGN_PROJECTS.map((proj, idx) => (
              <MotionReveal key={proj.id} delay={idx * 60}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-black/15 bg-neutral-50 p-6 shadow-sm sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-4">
                      <h3 className="text-xl font-extrabold text-[#111] sm:text-2xl">
                        {proj.name}
                      </h3>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          proj.statusBadge === "Completed Work"
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {proj.statusBadge}
                      </span>
                    </div>

                    <dl className="mt-5 space-y-3 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                      <div>
                        <dt className="font-extrabold text-[#111]">1. Project overview</dt>
                        <dd className="mt-0.5">{proj.overview}</dd>
                      </div>
                      <div>
                        <dt className="font-extrabold text-[#111]">2. Objective</dt>
                        <dd className="mt-0.5">{proj.objective}</dd>
                      </div>
                      <div>
                        <dt className="font-extrabold text-[#111]">3. Target audience</dt>
                        <dd className="mt-0.5">{proj.targetAudience}</dd>
                      </div>
                      <div>
                        <dt className="font-extrabold text-[#111]">4. Problem addressed</dt>
                        <dd className="mt-0.5">{proj.problemAddressed}</dd>
                      </div>
                      <div>
                        <dt className="font-extrabold text-[#111]">5. My contribution</dt>
                        <dd className="mt-0.5">{proj.myContribution}</dd>
                      </div>
                      <div>
                        <dt className="font-extrabold text-[#111]">
                          6. Creative or technical execution
                        </dt>
                        <dd className="mt-0.5">{proj.execution}</dd>
                      </div>
                      <div>
                        <dt className="font-extrabold text-[#111]">7. Tools used</dt>
                        <dd className="mt-1.5 flex flex-wrap gap-1.5">
                          {proj.toolsUsed.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-neutral-300 bg-white px-2.5 py-0.5 text-[11px] font-bold text-neutral-800"
                            >
                              {tool}
                            </span>
                          ))}
                        </dd>
                      </div>
                      <div className="rounded-xl border border-neutral-200 bg-white p-3">
                        <dt className="font-extrabold text-[#b80008]">8. Actual outcome</dt>
                        <dd className="mt-0.5 font-medium text-neutral-800">{proj.outcome}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bold Red Section: Visual Mockups & Outreach Copy Experiments */}
      <section className="bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <PillOutlineBadge variant="white">
                  <Workflow size={16} aria-hidden="true" /> Outreach &amp; Visual Demonstrations
                </PillOutlineBadge>
                <h2 className="font-behance-heavy mt-5 text-4xl leading-none sm:text-6xl">
                  Drafts, Visuals &amp; Planning
                </h2>
                <span className="font-behance-script mt-1 block text-5xl text-white sm:text-6xl">
                  experiments &amp; demonstrations
                </span>
              </div>

              <Link
                to="/marketing/videos"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#b80008] hover:bg-neutral-100 sm:text-sm"
              >
                <Film size={14} aria-hidden="true" /> Watch Video Concepts
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <MotionReveal direction="left">
              <div className="space-y-4">
                <img
                  src="/marketing/local-outreach.png"
                  alt="RevQR cafe counter QR standee visual mockup next to espresso cup and phone"
                  className="m-card-lift w-full rounded-2xl border border-white/25 object-cover shadow-2xl"
                />
                <img
                  src="/marketing/planning-workflow.png"
                  alt="Editorial content planning grid and workflow diagram notebook"
                  className="m-card-lift w-full rounded-2xl border border-white/25 object-cover shadow-2xl"
                />
              </div>
            </MotionReveal>

            <MotionReveal direction="right" delay={100}>
              <div className="space-y-6">
                {/* Interactive Outreach Draft Switcher */}
                <div className="rounded-2xl border border-black/15 bg-white p-6 text-[#111] shadow-2xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                      Outreach Copy Templates (Demonstration)
                    </span>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
                      Sample Drafts
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {OUTREACH_SCRIPTS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setScriptId(s.id)}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                          scriptId === s.id
                            ? "bg-[#b80008] text-white"
                            : "bg-neutral-100 text-neutral-800 hover:bg-neutral-200"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <p className="mt-3 text-[11px] font-bold text-[#b80008]">{activeScript.target}</p>
                  <p className="mt-0.5 text-xs font-extrabold text-[#111]">
                    Focus: {activeScript.subject}
                  </p>
                  <div className="mt-3 space-y-2 text-xs leading-relaxed text-neutral-800">
                    {activeScript.lines.map((line, i) => (
                      <p key={i} className="rounded-lg bg-neutral-50 p-3">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${MARKETING_CONTACT.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#b80008] hover:bg-neutral-100"
                  >
                    <Mail size={14} aria-hidden="true" /> Email Samir
                  </a>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 rounded-full border border-white/60 px-5 py-2.5 text-xs font-bold text-white hover:bg-white hover:text-[#b80008]"
                  >
                    CS / Dev Portfolio <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <ThankYouFooter />
    </div>
  );
}
