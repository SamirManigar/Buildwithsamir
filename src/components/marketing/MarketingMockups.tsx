import { useState } from "react";
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Heart,
  Info,
  MessageCircle,
  MoreHorizontal,
  Play,
  Send,
  Share2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  AI_POSTER_SLIDES,
  CALENDAR_TRACKER_ROWS,
  COPY_SWIPES,
  MARKETING_CONTACT,
  WEEKLY_MATRIX,
} from "@/lib/marketing-data";
import { PillOutlineBadge } from "./MarketingChrome";

const IG_GRID_IMAGES = [
  { src: "/marketing/ad-revqr-standee.jpg", tag: "RevQR Counter Concept" },
  { src: "/marketing/ad-skincare-flow.jpg", tag: "Skincare AI Concept" },
  { src: "/marketing/ad-streetwear-drop.jpg", tag: "Apparel Drop Concept" },
  { src: "/marketing/ad-tech-gadget.jpg", tag: "Audio Launch Concept" },
  { src: "/marketing/creator-content.png", tag: "Creator Desk Setup" },
  { src: "/marketing/social-creative.png", tag: "Visual Moodboard" },
  { src: "/marketing/planning-workflow.png", tag: "Content Planning" },
  { src: "/marketing/local-outreach.png", tag: "Local Outreach Visual" },
  { src: "/marketing/portfolio-cover.png", tag: "Portfolio Cover" },
];

function MockupDisclaimer({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <p
      className={`mt-3 flex items-start gap-1.5 rounded-lg px-2.5 py-2 text-[11px] leading-snug ${
        dark
          ? "border border-white/15 bg-black/25 text-white/90"
          : "border border-neutral-200 bg-neutral-100 text-neutral-700"
      }`}
    >
      <Info size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </p>
  );
}

/** Instagram Grid Concept + Illustrative Reel Insights UI Mockup */
export function InstagramShowcaseMockup() {
  const [selectedTile, setSelectedTile] = useState(0);

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-end">
      {/* iPhone Frame */}
      <div className="w-[248px] shrink-0 overflow-hidden rounded-[28px] border-[5px] border-[#111] bg-white text-[#111] shadow-2xl">
        <div className="flex items-center justify-between px-4 pt-2.5 pb-1 text-[10px] font-bold">
          <span>Preview</span>
          <div className="h-3 w-14 rounded-full bg-[#111]" />
          <span>IG</span>
        </div>
        <div className="flex items-center justify-between border-b border-neutral-100 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <ChevronLeft size={14} />
            <a
              href={MARKETING_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-extrabold text-[#111] hover:text-[#b80008]"
            >
              @pixeon_4k
            </a>
          </div>
          <a
            href={MARKETING_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md bg-[#111] px-2.5 py-0.5 text-[10px] font-bold text-white hover:bg-[#b80008]"
          >
            Profile <ExternalLink size={9} aria-hidden="true" />
          </a>
        </div>
        <div className="px-3 py-2">
          <p className="text-[10px] font-bold text-neutral-900">Pixeon 4K · Visual Concepts</p>
          <p className="text-[9px] text-neutral-600">Reels · Product Concepts · Goa</p>
        </div>
        <div className="grid grid-cols-3 gap-0.5 bg-neutral-100 p-0.5">
          {IG_GRID_IMAGES.map((tile, idx) => (
            <button
              key={tile.src}
              type="button"
              onClick={() => setSelectedTile(idx)}
              className={`group relative aspect-square overflow-hidden focus:outline-none ${
                selectedTile === idx ? "ring-2 ring-[#b80008]" : ""
              }`}
              title={`Preview ${tile.tag}`}
            >
              <img src={tile.src} alt={tile.tag} className="h-full w-full object-cover" />
              <span className="absolute bottom-0.5 right-0.5 rounded bg-black/75 px-1 text-[8px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                {tile.tag}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Illustrative Reel Insights UI Card */}
      <div className="w-full max-w-[285px] rounded-2xl border border-black/10 bg-white p-4 text-[#111] shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
          <span className="text-xs font-extrabold">Reel Insights (Sample UI)</span>
          <span className="rounded bg-red-50 px-2 py-0.5 text-[9px] font-bold text-[#b80008]">
            {IG_GRID_IMAGES[selectedTile].tag}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-5 gap-1 text-center">
          {[
            { icon: Play, label: "Plays" },
            { icon: Heart, label: "Likes" },
            { icon: MessageCircle, label: "Replies" },
            { icon: Send, label: "Shares" },
            { icon: Bookmark, label: "Saves" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="rounded-lg bg-neutral-50 py-2">
              <Icon size={12} className="mx-auto text-[#b80008]" aria-hidden="true" />
              <span className="mt-1 block text-[9px] font-semibold text-neutral-700">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-neutral-50 p-3">
          <div>
            <p className="text-[10px] font-semibold text-neutral-600">Metrics Reviewed</p>
            <p className="mt-0.5 text-xs font-extrabold text-neutral-900">Reach &amp; Saves</p>
            <p className="mt-1 text-[10px] text-neutral-600">
              Evaluating 3s hook clarity &amp; shareability
            </p>
          </div>
          <svg viewBox="0 0 48 48" className="h-12 w-12 shrink-0" aria-hidden="true">
            <circle cx="24" cy="24" r="18" fill="none" stroke="#e5e7eb" strokeWidth="6" />
            <circle
              cx="24"
              cy="24"
              r="18"
              fill="none"
              stroke="#0f3d7a"
              strokeWidth="6"
              strokeDasharray="88 113"
              strokeLinecap="round"
              transform="rotate(-90 24 24)"
            />
          </svg>
        </div>

        <MockupDisclaimer text="Illustrative dashboard mockup — not live campaign performance data." />
      </div>
    </div>
  );
}

/** Meta Business Suite Sample Planner + Illustrative Insights Card */
export function MetaManagementMockup() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const slots = [
    { day: "Mon", time: "6:15 PM", label: "RevQR Concept", color: "bg-pink-100 text-pink-900" },
    { day: "Tue", time: "12:00 PM", label: "Carousel Draft", color: "bg-blue-100 text-blue-900" },
    { day: "Wed", time: "7:00 PM", label: "Pixeon Visual", color: "bg-pink-100 text-pink-900" },
    { day: "Thu", time: "6:15 PM", label: "Product Demo", color: "bg-blue-100 text-blue-900" },
    { day: "Fri", time: "5:30 PM", label: "Flow AI Reel", color: "bg-red-100 text-red-900" },
    { day: "Sat", time: "11:00 AM", label: "Story Q&A", color: "bg-amber-100 text-amber-900" },
    {
      day: "Sun",
      time: "4:00 PM",
      label: "Weekly Review",
      color: "bg-neutral-100 text-neutral-800",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-end">
        <div className="w-full rounded-xl border border-black/15 bg-white p-3.5 shadow-xl">
          <div className="mb-3 flex items-center justify-between border-b border-neutral-100 pb-2">
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#0866FF] px-2 py-0.5 text-[10px] font-bold text-white">
                Meta Business Suite
              </span>
              <span className="text-[11px] font-semibold text-neutral-700">
                Sample Content Planner
              </span>
            </div>
            <span className="text-[10px] font-bold text-neutral-500">Demo Queue</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {days.map((d) => (
              <div key={d} className="text-[10px] font-bold text-neutral-600">
                {d}
              </div>
            ))}
            {slots.map((s) => (
              <div
                key={s.day}
                className="flex min-h-[76px] flex-col justify-between rounded-lg border border-neutral-100 bg-neutral-50/70 p-1.5 text-left"
              >
                <span className="text-[9px] font-semibold text-neutral-500">{s.time}</span>
                <span
                  className={`rounded px-1 py-0.5 text-[9px] font-bold leading-tight ${s.color}`}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-[210px] shrink-0 rounded-2xl bg-[#111318] p-3.5 text-white shadow-2xl">
          <div className="flex items-center justify-between text-[10px] text-neutral-300">
            <span>Insights UI</span>
            <span className="text-sky-300">Sample View</span>
          </div>
          <div className="mt-2 flex gap-1.5 text-[9px]">
            <span className="rounded-full bg-white/15 px-2 py-0.5 font-semibold">Views</span>
            <span className="rounded-full px-2 py-0.5 text-neutral-300">Engagement</span>
          </div>
          <p className="mt-3 text-xs font-bold">Sample Trend Shape</p>
          <svg viewBox="0 0 180 56" className="mt-2 h-14 w-full" aria-hidden="true">
            <path
              d="M4 48 L35 45 L62 41 L88 43 L115 30 L138 34 L156 12 L176 22"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <div className="mt-2 space-y-1 border-t border-white/10 pt-2 text-[10px] text-neutral-300">
            <div className="flex justify-between">
              <span>Hook holds</span>
              <span className="font-bold text-white">Concept</span>
            </div>
            <div className="flex justify-between">
              <span>Reply tracking</span>
              <span className="font-bold text-white">Workflow</span>
            </div>
          </div>
        </div>
      </div>

      <MockupDisclaimer text="Illustrative dashboard mockup — not live campaign performance data. Familiar with Meta Business Suite and social media analytics fundamentals." />
    </div>
  );
}

/** YouTube Studio Workflow Switcher for @NoCreditAI & @KuroRep */
export function YouTubeStudioMockup() {
  const [channel, setChannel] = useState<"nocredit" | "kurorep">("nocredit");

  const channels = {
    nocredit: {
      handle: "@NoCreditAI",
      url: "https://www.youtube.com/@NoCreditAI",
      focus: "Independent YouTube Channel · AI Tools & Workflows",
      pipeline: "GapTuber Research → VisioScript Outline → YouTube SEO Packaging",
      metrics: [
        { label: "Packaging Focus", value: "CTR + Hook" },
        { label: "Outline Tool", value: "VisioScript" },
        { label: "Topic Research", value: "GapTuber" },
        { label: "Formats", value: "16:9 + Shorts" },
      ],
    },
    kurorep: {
      handle: "@KuroRep",
      url: "https://www.youtube.com/@KuroRep",
      focus: "Independent Creator Project · Short & Long-Form Video",
      pipeline: "Competitor Analysis → Thumbnail Direction → Retention Review",
      metrics: [
        { label: "Packaging Focus", value: "Retention" },
        { label: "Edit Tools", value: "CapCut / Clipchamp" },
        { label: "Visual Kit", value: "Canva + Flow" },
        { label: "Platform", value: "YouTube Studio" },
      ],
    },
  };

  const active = channels[channel];

  return (
    <div className="rounded-2xl border border-white/15 bg-[#16171a] p-5 text-white shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-xs text-neutral-200">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff0000]" />
          <span className="font-bold text-white">YouTube Studio Workflow</span>
        </div>
        <div className="flex gap-1.5">
          {(["nocredit", "kurorep"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setChannel(key)}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                channel === key
                  ? "bg-[#b80008] text-white"
                  : "bg-white/10 text-neutral-200 hover:bg-white/20"
              }`}
            >
              {key === "nocredit" ? "@NoCreditAI" : "@KuroRep"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <a
            href={active.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-white hover:text-red-300"
          >
            {active.handle} <ExternalLink size={12} aria-hidden="true" />
          </a>
          <p className="mt-0.5 text-xs text-neutral-300">{active.focus}</p>
        </div>
      </div>

      <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-1 text-[11px] text-sky-300">
        <TrendingUp size={12} /> {active.pipeline}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {active.metrics.map((m) => (
          <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <p className="text-[10px] text-neutral-300">{m.label}</p>
            <p className="mt-1 text-xs font-bold text-white">{m.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-[#101114] p-3">
        <div className="mb-1 flex items-center justify-between text-[10px] text-neutral-300">
          <span>Illustrative Retention &amp; Packaging Workflow View</span>
          <span className="text-sky-300">Demonstration UI</span>
        </div>
        <svg viewBox="0 0 400 72" className="h-16 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="ytArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 62 L55 56 L110 52 L165 44 L220 38 L275 26 L330 30 L398 10 L398 72 L0 72 Z"
            fill="url(#ytArea)"
          />
          <path
            d="M0 62 L55 56 L110 52 L165 44 L220 38 L275 26 L330 30 L398 10"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      <MockupDisclaimer
        dark
        text="Illustrative dashboard mockup — shows channel packaging workflow for @NoCreditAI and @KuroRep, not live analytics metrics."
      />
    </div>
  );
}

/** Sample Content Calendar & Weekly Platform Matrix */
export function ContentCalendarMockups() {
  const [filter, setFilter] = useState<string>("All");
  const channels = ["All", "Instagram", "YouTube", "Outreach"];
  const visibleRows =
    filter === "All"
      ? CALENDAR_TRACKER_ROWS
      : CALENDAR_TRACKER_ROWS.filter((r) => r.channel === filter);

  return (
    <div className="space-y-4">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Sample Content Tracker */}
        <div className="overflow-hidden rounded-xl border border-black/15 bg-white text-[#111] shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 bg-neutral-50 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-emerald-600" />
              <span className="text-xs font-extrabold">Sample Content Tracker (Template)</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {channels.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setFilter(ch)}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition-colors ${
                    filter === ch
                      ? "bg-[#b80008] text-white"
                      : "bg-white text-neutral-700 hover:bg-neutral-200"
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px]">
              <thead className="border-b border-neutral-200 bg-neutral-100/70 text-[10px] uppercase text-neutral-600">
                <tr>
                  <th className="px-3 py-2">Channel</th>
                  <th className="px-3 py-2">Stage</th>
                  <th className="px-3 py-2">Content Concept</th>
                  <th className="px-3 py-2">Format</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {visibleRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50">
                    <td className="px-3 py-2.5 font-semibold">
                      <span
                        className={`inline-block rounded px-1.5 py-0.5 text-[10px] ${row.channelColor}`}
                      >
                        {row.channel}
                      </span>
                      <span className="mt-0.5 block text-[9px] text-neutral-500">{row.brand}</span>
                    </td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${row.statusColor}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-medium text-neutral-800">{row.topic}</td>
                    <td className="px-3 py-2.5 text-neutral-600">{row.format}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sample Weekly Platform Matrix */}
        <div className="overflow-hidden rounded-xl border border-black/15 bg-white text-[#111] shadow-xl">
          <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-4 py-2.5">
            <span className="text-xs font-extrabold">Weekly Content Matrix (Mon – Sun)</span>
            <span className="text-[10px] font-semibold text-neutral-600">Planning Workflow</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[10px]">
              <thead className="border-b border-neutral-200 bg-neutral-100 text-neutral-700">
                <tr>
                  <th className="px-2.5 py-2">Track</th>
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                    <th key={d} className="px-2 py-2">
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {WEEKLY_MATRIX.map((row) => (
                  <tr key={row.platform}>
                    <td className="px-2.5 py-2.5 font-extrabold">
                      <span
                        className={`inline-block rounded px-1.5 py-0.5 text-[9px] ${row.badgeClass}`}
                      >
                        {row.platform}
                      </span>
                    </td>
                    {row.days.map((task, i) => (
                      <td key={i} className="px-2 py-2.5 align-top text-neutral-700">
                        {task}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <MockupDisclaimer text="Sample content planning workflow — demonstration template illustrating how topics, formats, and schedules are organized." />
    </div>
  );
}

/** Illustrative Engagement Insights + Community & Outreach Mockup */
export function AudienceEngagementMockups() {
  const [tab, setTab] = useState<"ig" | "reddit">("ig");

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {[
            {
              title: "Post Insights",
              subtitle: "Overview",
              ringPct: 78,
              accent: "#c026d3",
              rows: [
                ["Hook Hold", "3s+"],
                ["Profile Visits", "Tracked"],
                ["Shares & Saves", "Reviewed"],
              ],
            },
            {
              title: "Reach",
              subtitle: "Discovery",
              ringPct: 68,
              accent: "#e11d48",
              rows: [
                ["Home Feed", "Core"],
                ["Reels Explore", "Discovery"],
                ["Profile Clicks", "Intent"],
              ],
            },
            {
              title: "Engagement",
              subtitle: "Community",
              ringPct: 84,
              accent: "#a855f7",
              rows: [
                ["Comment Replies", "Helpful"],
                ["DM Inquiries", "Tracked"],
                ["Story Polls", "Feedback"],
              ],
            },
          ].map((card) => (
            <div
              key={card.subtitle}
              className="rounded-2xl border border-neutral-800 bg-[#0d0e11] p-3 text-white shadow-xl"
            >
              <p className="text-[9px] text-neutral-300">{card.title}</p>
              <p className="text-xs font-bold">{card.subtitle}</p>
              <div className="my-3 flex justify-center">
                <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
                  <circle cx="24" cy="24" r="17" fill="none" stroke="#262626" strokeWidth="5" />
                  <circle
                    cx="24"
                    cy="24"
                    r="17"
                    fill="none"
                    stroke={card.accent}
                    strokeWidth="5"
                    strokeDasharray={`${card.ringPct} 107`}
                    strokeLinecap="round"
                    transform="rotate(-90 24 24)"
                  />
                </svg>
              </div>
              <div className="space-y-1.5 border-t border-white/10 pt-2 text-[9px] text-neutral-200">
                {card.rows.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-1">
                    <span className="truncate text-neutral-400">{k}</span>
                    <span className="font-semibold text-white">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <MockupDisclaimer
          dark
          text="Illustrative dashboard mockup — not live campaign performance data."
        />
      </div>

      {/* Interactive Community & Outreach Example Card */}
      <div className="rounded-2xl border border-black/15 bg-white p-5 text-[#111] shadow-xl">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <span className="text-sm font-extrabold text-[#111]">
            Sample Replies &amp; Research Notes
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("ig")}
              className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                tab === "ig" ? "bg-[#111] text-white" : "bg-neutral-100 text-neutral-700"
              }`}
            >
              Comment Tone
            </button>
            <button
              type="button"
              onClick={() => setTab("reddit")}
              className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                tab === "reddit" ? "bg-[#b80008] text-white" : "bg-neutral-100 text-neutral-700"
              }`}
            >
              Reddit &amp; GBP
            </button>
          </div>
        </div>

        {tab === "ig" ? (
          <div className="mt-4 space-y-4 text-xs">
            <div className="flex gap-2.5">
              <div className="h-7 w-7 shrink-0 rounded-full bg-neutral-200" />
              <div>
                <p>
                  <span className="font-bold">sample.cafe</span> Does a RevQR standee work on both
                  iPhone &amp; Android without an app?
                </p>
                <div className="mt-2 flex gap-2 border-l-2 border-[#b80008] pl-3">
                  <p>
                    <span className="font-bold text-[#b80008]">revqr_demo</span> Yes — guests scan
                    with their standard camera or tap NFC to open your Google review page directly,
                    making honest customer feedback easier to access.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-2.5">
              <div className="h-7 w-7 shrink-0 rounded-full bg-neutral-200" />
              <div>
                <p>
                  <span className="font-bold">creator.query</span> How was this product ad concept
                  put together?
                </p>
                <div className="mt-2 flex gap-2 border-l-2 border-[#b80008] pl-3">
                  <p>
                    <span className="font-bold text-[#b80008]">@pixeon_4k</span> Concept scenes were
                    prototyped with Google Flow, then cut and paced in CapCut!
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-3 text-xs">
            <div className="rounded-xl bg-neutral-50 p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#b80008]">
                Reddit Community Research
              </p>
              <p className="mt-1 font-semibold text-neutral-900">
                Studying real local-business friction points before drafting product messaging.
              </p>
              <p className="mt-1.5 text-neutral-700">
                Focus: make Google review links easier to access at the counter without pressuring
                or filtering customer feedback.
              </p>
            </div>
            <div className="rounded-xl bg-neutral-50 p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                Google Business Profile Research
              </p>
              <p className="mt-1 text-neutral-700">
                Review local listings to understand business context before sending tailored
                WhatsApp outreach introductions.
              </p>
            </div>
          </div>
        )}

        <MockupDisclaimer text="Sample interaction & research demonstration — not live client comment data." />
      </div>
    </div>
  );
}

/** Meta Ads & Google Ads Sample Structure Cards (Explicitly Labeled) */
export function AdsManagerMockups() {
  return (
    <div className="space-y-4">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Sample Meta Ads Structure */}
        <div className="space-y-4">
          <PillOutlineBadge variant="white">Meta Ads Manager (Sample Structure)</PillOutlineBadge>
          <div className="overflow-hidden rounded-xl bg-white text-[#111] shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-3.5 py-2 text-[11px] font-bold">
              <span>Sample Campaign › RevQR Concept › Reels Layout</span>
              <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] text-amber-900">
                Demonstration Only
              </span>
            </div>
            <div className="grid gap-3 p-3.5 sm:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-2 border-r border-neutral-100 pr-2 text-[11px]">
                <div className="rounded-lg bg-blue-50 p-2 font-semibold text-blue-900">
                  Sample Goal: Local Awareness
                </div>
                <div className="rounded-lg bg-neutral-50 p-2 text-neutral-700">
                  <p className="font-bold text-neutral-900">Placements</p>
                  <p className="text-[10px]">IG Reels · FB Stories · Feed</p>
                </div>
                <div className="rounded-lg bg-neutral-50 p-2 text-neutral-700">
                  <p className="font-bold text-neutral-900">Audience Study</p>
                  <p className="text-[10px]">Goa Hospitality &amp; Local Businesses</p>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-neutral-200">
                <div className="flex items-center justify-between px-2.5 py-1.5 text-[10px]">
                  <span className="font-bold">RevQR · Sample Preview</span>
                  <MoreHorizontal size={12} />
                </div>
                <img
                  src="/marketing/ad-revqr-standee.jpg"
                  alt="RevQR QR standee counter preview concept"
                  className="aspect-video w-full object-cover"
                />
                <div className="flex items-center justify-between bg-neutral-50 px-2.5 py-2 text-[10px]">
                  <span className="font-bold">Scan to leave a Google review</span>
                  <span className="rounded bg-[#111] px-2 py-0.5 font-bold text-white">
                    Learn More
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sample Google Ads / YouTube Structure */}
        <div className="space-y-4">
          <PillOutlineBadge variant="white">Google Ads Manager (Sample Structure)</PillOutlineBadge>
          <div className="overflow-hidden rounded-xl bg-white text-[#111] shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-3.5 py-2 text-[11px] font-bold">
              <span>Google Ads · Video &amp; Channel Concept</span>
              <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] text-amber-900">
                Demonstration Only
              </span>
            </div>
            <div className="grid gap-3 p-4 sm:grid-cols-[0.42fr_0.58fr]">
              <div className="space-y-1.5 border-r border-neutral-100 pr-2 text-[11px]">
                {[
                  "Asset Studio",
                  "Campaigns",
                  "Audience Segments",
                  "Linked YouTube",
                  "Budgets",
                ].map((item, i) => (
                  <div
                    key={item}
                    className={`rounded-md px-2.5 py-1.5 font-semibold ${
                      i === 3 ? "bg-blue-600 text-white" : "text-neutral-700"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center justify-center rounded-xl border border-neutral-200 p-4 text-center">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-red-600 text-white">
                  <Play size={16} fill="currentColor" />
                </div>
                <p className="mt-2 text-xs font-extrabold text-neutral-900">
                  YouTube &amp; Video Asset Layout
                </p>
                <p className="mt-1 text-[10px] leading-relaxed text-neutral-600">
                  Illustrates how 16:9 product video concepts and creator channels pair with search
                  and video placements.
                </p>
                <span className="mt-3 rounded-md bg-neutral-800 px-3 py-1 text-[10px] font-bold text-white">
                  Sample Campaign Structure
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MockupDisclaimer
        dark
        text="Sample campaign structure — demonstration only. Familiar with Meta Business Suite and social media analytics fundamentals; currently developing practical Ads Manager and Google Ads skills."
      />
    </div>
  );
}

/** Copywriting & Caption Concept Swipe Card */
export function CopywritingSwipeCard() {
  const [activeId, setActiveId] = useState(COPY_SWIPES[0].id);
  const swipe = COPY_SWIPES.find((s) => s.id === activeId) ?? COPY_SWIPES[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PillOutlineBadge variant="dark">{swipe.badge}</PillOutlineBadge>
        <div className="flex flex-wrap gap-1.5">
          {COPY_SWIPES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                activeId === item.id
                  ? "bg-[#b80008] text-white"
                  : "border border-neutral-300 bg-white text-neutral-800 hover:border-[#111]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-[#18191c] text-white shadow-2xl">
        <div className="grid md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative bg-black">
            <img
              src={swipe.image}
              alt={`${swipe.label} promotional copy visual`}
              className="h-full max-h-[340px] w-full object-cover"
            />
            <span className="absolute left-3 top-3 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-bold">
              @{swipe.handle}
            </span>
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-3.5">
                  <Heart size={18} className="fill-[#e11d48] text-[#e11d48]" aria-hidden="true" />
                  <MessageCircle size={18} aria-hidden="true" />
                  <Share2 size={18} aria-hidden="true" />
                </div>
                <Bookmark size={18} aria-hidden="true" />
              </div>

              <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-neutral-200 sm:text-sm">
                <p>
                  <span className="font-extrabold uppercase tracking-wide text-white">
                    {swipe.handle}
                  </span>{" "}
                  {swipe.hook}
                </p>
                {swipe.body.map((p, i) => (
                  <p key={i} className="text-neutral-300">
                    {p}
                  </p>
                ))}
                <ul className="space-y-1 pt-1 text-neutral-200">
                  {swipe.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="pt-1 font-semibold text-white">{swipe.cta}</p>
                <p className="text-[11px] text-sky-400">{swipe.hashtags}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 5-Slide Red & Paper Brand Poster Carousel */
export function AiBrandPosterCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PillOutlineBadge variant="white">
          <Sparkles size={16} aria-hidden="true" /> AI-Assisted Carousel Concept
        </PillOutlineBadge>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setActiveSlide(
                (prev) => (prev - 1 + AI_POSTER_SLIDES.length) % AI_POSTER_SLIDES.length,
              )
            }
            aria-label="Previous slide"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/50 text-white hover:bg-white hover:text-[#b80008]"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-xs font-bold text-white">
            Slide 0{activeSlide + 1} / 0{AI_POSTER_SLIDES.length}
          </span>
          <button
            type="button"
            onClick={() => setActiveSlide((prev) => (prev + 1) % AI_POSTER_SLIDES.length)}
            aria-label="Next slide"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/50 text-white hover:bg-white hover:text-[#b80008]"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {AI_POSTER_SLIDES.map((slide, idx) => {
          const isPhoneFocused = idx === activeSlide;
          return (
            <button
              key={slide.page}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={`group relative flex flex-col justify-between overflow-hidden text-left transition-all ${
                isPhoneFocused
                  ? "rounded-[26px] border-[5px] border-[#111] bg-[#780005] p-3.5 shadow-2xl lg:-translate-y-2"
                  : "rounded-xl border border-white/25 bg-[#780005] p-3 opacity-95 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between text-[9px] font-bold text-white/90">
                <span>@pixeon_4k</span>
                <span>Slide {slide.page}</span>
              </div>

              <div className="my-3 rounded-md bg-[#f3ead8] p-3.5 text-[#141414] shadow-md">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="h-2.5 w-8 rounded-full bg-[#b80008]/20" />
                  <span className="h-3 w-3 rounded-full bg-neutral-400/50" />
                </div>
                <p className="font-behance-heavy text-xs leading-tight text-[#111]">
                  {slide.headline}
                </p>
                <p className="mt-2 text-[10px] leading-snug text-neutral-700">{slide.sub}</p>
                <p className="mt-2.5 text-[9px] font-bold text-[#b80008]">{slide.note}</p>
              </div>

              <div className="flex items-center justify-between rounded bg-white px-2.5 py-1.5 text-[#111]">
                <div className="flex items-center gap-2">
                  <Heart size={11} className="fill-[#e11d48] text-[#e11d48]" aria-hidden="true" />
                  <MessageCircle size={11} aria-hidden="true" />
                  <Send size={11} aria-hidden="true" />
                </div>
                <Bookmark size={11} aria-hidden="true" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
