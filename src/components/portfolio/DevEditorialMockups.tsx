import { useState } from "react";
import { CheckCircle2, Database, GitBranch, Layers, QrCode, Terminal } from "lucide-react";
import { ENGINEERING_WORKFLOW_ROWS, STACK } from "@/lib/portfolio-data";
import { DevPillBadge } from "./DevEditorialChrome";

/** Interactive mockup for Project 1: RevQR | Business Review QR Platform */
export function RevQRTechMockup() {
  const [tab, setTab] = useState<"flow" | "db" | "deploy">("flow");

  return (
    <div className="overflow-hidden rounded-2xl border border-white/20 bg-white text-[#111827] shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <QrCode size={16} className="text-[#0f3d91]" />
          <span className="text-xs font-extrabold">RevQR · Product Architecture</span>
        </div>
        <div className="flex gap-1">
          {[
            { id: "flow", label: "Onboarding Flow" },
            { id: "db", label: "Database Setup" },
            { id: "deploy", label: "Payment & Deploy" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
                tab === t.id
                  ? "bg-[#0f3d91] text-white"
                  : "bg-white text-slate-600 hover:bg-slate-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "flow" && (
        <div className="grid items-center gap-4 p-4 sm:grid-cols-[0.9fr_1.1fr]">
          <img
            src="/marketing/ad-revqr-standee.jpg"
            alt="RevQR local business QR product prototype"
            className="aspect-video w-full rounded-xl object-cover shadow"
          />
          <div className="space-y-2 text-xs">
            <p className="font-extrabold text-[#0f3d91]">Business-Facing Workflow</p>
            {[
              "1. Local business onboarding & profile link setup",
              "2. Unique QR generation mapped to review destination",
              "3. Counter presentation & customer scan verification",
            ].map((step) => (
              <div key={step} className="flex items-start gap-2 rounded-lg bg-slate-50 p-2">
                <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-[#0f3d91]" />
                <span className="font-medium text-slate-700">{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "db" && (
        <div className="p-4 text-xs">
          <div className="rounded-xl bg-[#0b1528] p-4 font-mono text-[11px] text-slate-200">
            <p className="text-sky-400">-- Core relational setup (DBMS / Supabase)</p>
            <p className="mt-2">businesses (id, name, category, review_url, created_at)</p>
            <p>qr_profiles (id, business_id, slug, active_status)</p>
            <p>onboarding_checks (id, business_id, verified, notes)</p>
          </div>
          <p className="mt-3 text-slate-600">
            Assisted with database schema structuring, onboarding data fields, and clean SQL
            validation checks.
          </p>
        </div>
      )}

      {tab === "deploy" && (
        <div className="grid gap-2.5 p-4 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-3">
            <p className="font-extrabold text-[#111827]">Payment Integration Prep</p>
            <p className="mt-1 text-slate-600">
              Prepared plan tiers, checkout touchpoints, and documentation for local business
              onboarding.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <p className="font-extrabold text-[#111827]">Deployment &amp; Refinement</p>
            <p className="mt-1 text-slate-600">
              Tested QR landing flows, fixed layout edge cases, and coordinated deployment updates.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/** Interactive mockup for Project 2: Lead Automation / Web Product Prototyping */
export function LeadAutomationMockup() {
  const [activeStage, setActiveStage] = useState(0);
  const stages = [
    {
      title: "Interface Refinement",
      tag: "UI / HTML / CSS",
      notes: "Iterated forms, status views, and responsive layout clarity across web prototypes.",
    },
    {
      title: "Integration & APIs",
      tag: "APIs / Supabase",
      notes: "Connected basic API endpoints, database storage, and automated workflow triggers.",
    },
    {
      title: "Testing & Deployment",
      tag: "QA / Vercel",
      notes: "Verified form validation, caught edge-case bugs, and coordinated build deployment.",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <Layers size={16} className="text-[#0f3d91]" />
          <span className="text-xs font-extrabold text-[#111827]">
            Web Prototype &amp; QA Workflow
          </span>
        </div>
        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-[#0f3d91]">
          SaaS-Style Iteration
        </span>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {stages.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setActiveStage(i)}
            className={`rounded-xl border p-3 text-left transition-all ${
              activeStage === i
                ? "border-[#0f3d91] bg-blue-50/70 shadow-sm"
                : "border-slate-200 bg-slate-50/50 hover:border-slate-300"
            }`}
          >
            <span className="text-[10px] font-bold text-[#0f3d91]">{s.tag}</span>
            <p className="mt-1 text-xs font-extrabold text-[#111827]">{s.title}</p>
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-[#0b1528] p-4 text-xs text-slate-200">
        <p className="font-bold text-sky-400">Active Focus: {stages[activeStage].title}</p>
        <p className="mt-1.5 leading-relaxed text-slate-300">{stages[activeStage].notes}</p>
      </div>
    </div>
  );
}

/** Interactive mockup for Project 3: Predictive Modeling Case Studies (Lenovo LEAP) */
export function PredictiveModelingMockup() {
  const [study, setStudy] = useState<"healthcare" | "retail">("healthcare");

  return (
    <div className="rounded-2xl border border-white/20 bg-[#0b1528] p-5 text-white shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Terminal size={15} className="text-sky-400" />
          <span className="text-xs font-extrabold">Lenovo LEAP · Python Case Studies</span>
        </div>
        <div className="flex gap-1.5">
          {(["healthcare", "retail"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setStudy(key)}
              className={`rounded-full px-3 py-1 text-[10px] font-bold capitalize transition-colors ${
                study === key
                  ? "bg-blue-600 text-white"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              {key} Study
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-black/35 p-4 font-mono text-[11px] leading-relaxed text-slate-200">
        {study === "healthcare" ? (
          <>
            <p className="text-sky-400"># Healthcare Predictive Modeling Case Study</p>
            <p className="mt-1">• Track: Supervised Learning Fundamentals (Python)</p>
            <p>• Steps: Data cleaning → Feature prep → Model evaluation</p>
            <p>• Focus: Structured analysis &amp; deadline assignment delivery</p>
          </>
        ) : (
          <>
            <p className="text-sky-400"># Retail Data Analysis &amp; Clustering Case Study</p>
            <p className="mt-1">• Track: Unsupervised Learning &amp; Data Basics</p>
            <p>• Steps: Exploratory summaries → Segment patterns → Insights</p>
            <p>• Focus: Translating data patterns into practical business takeaways</p>
          </>
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px]">
        {[
          ["60+ Hours", "Virtual AI Training"],
          ["Python", "Data Analysis"],
          ["ML Basics", "Supervised & Unsupervised"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-white/10 bg-white/5 p-2.5">
            <p className="font-extrabold text-sky-300">{k}</p>
            <p className="mt-0.5 text-slate-400">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Section 3: Engineering & Deployment Workflow Matrix (Bold Blue Section) */
export function EngineeringWorkflowMockup() {
  const [skillFilter, setSkillFilter] = useState<string>("All");
  const categories = ["All", ...STACK.map((s) => s.title)];
  const visibleGroups =
    skillFilter === "All" ? STACK : STACK.filter((s) => s.title === skillFilter);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left: Engineering & Deployment Workflow Table */}
      <div className="overflow-hidden rounded-xl bg-white text-[#111827] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-2">
            <GitBranch size={15} className="text-[#0f3d91]" />
            <span className="text-xs font-extrabold">Software &amp; Deployment Pipeline</span>
          </div>
          <span className="text-[10px] font-bold text-[#0f3d91]">Trainee / Junior Workflow</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead className="border-b border-slate-200 bg-slate-100/70 text-[10px] uppercase text-slate-500">
              <tr>
                <th className="px-3 py-2">Stage</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Practical Activities</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ENGINEERING_WORKFLOW_ROWS.map((row) => (
                <tr key={row.stage} className="hover:bg-slate-50">
                  <td className="px-3 py-2.5">
                    <span className="font-extrabold text-[#111827]">{row.stage}</span>
                    <span className="mt-0.5 block text-[10px] text-slate-500">{row.area}</span>
                  </td>
                  <td className="px-3 py-2.5">
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${row.statusClass}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-slate-700">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right: Filterable Technical Skills Matrix from CV */}
      <div className="overflow-hidden rounded-xl bg-white text-[#111827] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Database size={15} className="text-[#0f3d91]" />
            <span className="text-xs font-extrabold">Technical Skills Matrix</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSkillFilter(cat)}
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition-colors ${
                  skillFilter === cat
                    ? "bg-[#0f3d91] text-white"
                    : "bg-white text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 p-4 sm:grid-cols-2">
          {visibleGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
            >
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0f3d91]">
                {group.title}
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-700">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f3d91]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DevSectionBadgeRow({ label }: { label: string }) {
  return <DevPillBadge variant="white">{label}</DevPillBadge>;
}
