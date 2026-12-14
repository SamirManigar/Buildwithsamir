import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Film,
  Mail,
  MessageCircle,
  Search,
  Send,
  Workflow,
} from "lucide-react";
import { MotionReveal, PillOutlineBadge, ThankYouFooter } from "./MarketingChrome";

const OUTREACH_SCRIPTS = [
  {
    id: "whatsapp",
    label: "WhatsApp Local Demo",
    target: "Goa Cafés, Clinics & Salons (Google Business Profile)",
    subject: "Quick QR review standee mockup for your counter",
    lines: [
      "Hi [Owner Name], Samir here from Goa — visited your Google Maps listing and noticed customers clearly love your service, though only a few leave written reviews.",
      "I built a custom tap/QR counter standee preview (RevQR) so guests can leave a 5-star review in 5 seconds before leaving the table.",
      "Can I share a 15-second video preview tailored with your café name?",
    ],
  },
  {
    id: "reddit",
    label: "Reddit Value-First Reply",
    target: "r/smallbusiness · r/restaurateur · SaaS threads",
    subject: "Helpful breakdown before pitching",
    lines: [
      "What worked best in our local tests wasn't asking harder — it was removing the 4 clicks between 'good meal' and 'Google review box'.",
      "Put the QR link right at the point of waiting (bill folder or counter standee) so staff don't have to awkwardly remind people.",
      "Happy to share the simple landing-page flow we use for RevQR if you want to test it.",
    ],
  },
  {
    id: "email",
    label: "AurionStack Email Follow-Up",
    target: "Automated Lead-Gen & Follow-Up Sequence",
    subject: "Quick follow-up + 2-min workflow walkthrough",
    lines: [
      "Following up on our earlier note — organized the prospect research & content gap breakdown into a 3-point summary.",
      "Instead of generic templates, each touchpoint links directly to a custom product demo or video reel.",
      "Reply 'YES' if you'd like me to send the live preview link.",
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
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/80 hover:text-white"
          >
            <ArrowLeft size={14} /> Back to Marketing Portfolio
          </Link>

          <div className="animate-cover-in mt-5 max-w-4xl">
            <h1 className="font-cover-display behance-portfolio-word text-6xl uppercase leading-[0.9] sm:text-8xl">
              CAMPAIGNS
            </h1>
            <p className="font-behance-script -mt-2 text-5xl text-white sm:text-6xl">
              &amp; Outreach Systems
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              How I pair creative content with real business outreach: RevQR local prospecting,
              Reddit community listening, WhatsApp product demos, and AurionStack email automation.
            </p>
          </div>
        </div>
      </section>

      {/* White Section: RevQR Outreach Funnel & Interactive Scripts */}
      <section className="bg-white py-16 text-[#141414] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <MotionReveal direction="left">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b80008]">
                  Case Focus · RevQR &amp; Local Businesses
                </p>
                <h2 className="font-behance-heavy mt-2 text-4xl leading-tight text-[#111] sm:text-5xl">
                  Research First. Pitch With Proof.
                </h2>
                <p className="mt-4 text-sm leading-7 text-neutral-700 sm:text-base">
                  For <strong>RevQR</strong> (an independent QR-based customer review platform), I
                  combine Google Business Profile audits, Reddit community research, targeted
                  WhatsApp product outreach, and structured email follow-ups.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      icon: Search,
                      num: "01",
                      title: "GBP & Reddit Research",
                      desc: "Find local hospitality venues with strong footfall but low online review momentum.",
                    },
                    {
                      icon: Compass,
                      num: "02",
                      title: "Custom Product Mockup",
                      desc: "Prepare a tailored QR/NFC counter preview before sending a single message.",
                    },
                    {
                      icon: MessageCircle,
                      num: "03",
                      title: "Targeted WhatsApp Pitch",
                      desc: "Short, respectful message focused on the customer's 5-second experience.",
                    },
                    {
                      icon: Send,
                      num: "04",
                      title: "Automated Follow-Up",
                      desc: "Track responses and run clean email follow-ups through AurionStack workflows.",
                    },
                  ].map(({ icon: Icon, num, title, desc }) => (
                    <div
                      key={num}
                      className="m-card-lift rounded-2xl border border-black/10 bg-neutral-50 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-cover-display text-xl text-[#b80008]">{num}</span>
                        <Icon size={16} className="text-neutral-600" />
                      </div>
                      <h3 className="mt-2 text-sm font-extrabold text-[#111]">{title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-600">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </MotionReveal>

            <MotionReveal direction="right" delay={120}>
              <div className="space-y-4">
                <img
                  src="/marketing/local-outreach.png"
                  alt="RevQR cafe table standee and WhatsApp outreach mockup"
                  className="m-card-lift w-full rounded-2xl border border-black/10 object-cover shadow-xl"
                />

                {/* Interactive Outreach Script Switcher */}
                <div className="rounded-2xl border border-black/15 bg-white p-5 shadow-lg">
                  <div className="flex flex-wrap gap-1.5 border-b border-neutral-100 pb-3">
                    {OUTREACH_SCRIPTS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setScriptId(s.id)}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                          scriptId === s.id
                            ? "bg-[#b80008] text-white"
                            : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-[11px] font-bold text-[#b80008]">{activeScript.target}</p>
                  <p className="mt-0.5 text-xs font-extrabold text-[#111]">
                    Angle: {activeScript.subject}
                  </p>
                  <div className="mt-3 space-y-2 text-xs leading-relaxed text-neutral-700">
                    {activeScript.lines.map((line, i) => (
                      <p key={i} className="rounded-lg bg-neutral-50 p-2.5">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Bold Red Section: Technical Edge (GapTuber, VisioScript, AurionStack) */}
      <section className="bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <PillOutlineBadge variant="white">
                  <Workflow size={16} /> Technical Marketing Edge
                </PillOutlineBadge>
                <h2 className="font-behance-heavy mt-5 text-4xl leading-none sm:text-6xl">
                  Built With Code &amp; AI
                </h2>
                <span className="font-behance-script mt-1 block text-5xl text-white sm:text-6xl">
                  for faster creative output
                </span>
              </div>

              <Link
                to="/marketing/videos"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#b80008] hover:bg-neutral-100 sm:text-sm"
              >
                <Film size={14} /> Watch Product Ads &amp; Reels
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <MotionReveal direction="left">
              <img
                src="/marketing/planning-workflow.png"
                alt="Editorial planning notebook and workflow diagram"
                className="m-card-lift w-full rounded-2xl border border-white/25 object-cover shadow-2xl"
              />
            </MotionReveal>

            <MotionReveal direction="right" delay={120}>
              <div className="space-y-4">
                {[
                  {
                    name: "GapTuber — YouTube Market Intelligence",
                    desc: "Custom Next.js + Chrome extension pipeline using Llama 3.3 to spot outlier topics and competitor content gaps for @NoCreditAI and @KuroRep.",
                  },
                  {
                    name: "VisioScript — Video Scripting Automation",
                    desc: "Turns raw video ideas into structured hooks, talking points, and production outlines so publishing stays consistent every week.",
                  },
                  {
                    name: "AurionStack — Email & Lead-Gen Workflows",
                    desc: "Organizes prospect lists, automates follow-up tracking, and connects product landing pages directly to WhatsApp and email outreach.",
                  },
                ].map((proj) => (
                  <div
                    key={proj.name}
                    className="m-card-lift rounded-2xl border border-white/25 bg-black/15 p-5 backdrop-blur-sm"
                  >
                    <h3 className="text-base font-extrabold text-white">{proj.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/85">{proj.desc}</p>
                  </div>
                ))}

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="mailto:sameermanigar643@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#b80008]"
                  >
                    <Mail size={14} /> Email Samir
                  </a>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 rounded-full border border-white/50 px-5 py-2.5 text-xs font-bold text-white hover:bg-white hover:text-[#b80008]"
                  >
                    View Full Dev Portfolio <ArrowUpRight size={14} />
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
