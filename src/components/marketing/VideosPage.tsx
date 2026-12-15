import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Clapperboard,
  Film,
  Pause,
  Play,
  Sparkles,
  Volume2,
} from "lucide-react";
import {
  MARKETING_CONTACT,
  REAL_CREATOR_EDITS,
  REAL_PRODUCT_ADS,
  VIDEO_AD_PROJECTS,
  type VideoAdProject,
} from "@/lib/marketing-data";
import { MotionReveal, PillOutlineBadge, ReelVideoCard, ThankYouFooter } from "./MarketingChrome";

export function VideosPage() {
  const [filter, setFilter] = useState<"all" | VideoAdProject["category"]>("all");
  const [selectedId, setSelectedId] = useState<string>(VIDEO_AD_PROJECTS[0].id);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const filtered =
    filter === "all" ? VIDEO_AD_PROJECTS : VIDEO_AD_PROJECTS.filter((p) => p.category === filter);

  const activeProject =
    filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? VIDEO_AD_PROJECTS[0];
  const activeScene = activeProject.scenes[sceneIndex % activeProject.scenes.length];

  useEffect(() => {
    setSceneIndex(0);
  }, [activeProject.id]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % activeProject.scenes.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeProject.id, activeProject.scenes.length]);

  return (
    <div className="marketing-shell overflow-x-hidden">
      {/* Crimson Header Banner */}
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
              VIDEO &amp; ADS
            </h1>
            <p className="font-behance-script -mt-2 text-5xl text-white sm:text-6xl">
              Concepts &amp; Creator Collaborations
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              A clear breakdown of my self-initiated AI-assisted commercial concepts, creator reel
              editing collaborations (with transparent credits), and interactive storyboard demos.
              All Drive previews play without requiring login.
            </p>
          </div>
        </div>
      </section>

      {/* PART 1: Independent AI-Assisted Product Ad Concepts */}
      <section className="bg-white py-14 text-[#141414] sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b80008]">
                  01 / Independent Product Ad Concepts (9:16)
                </p>
                <h2 className="font-behance-heavy mt-1 text-3xl text-[#111] sm:text-5xl">
                  AI-Assisted Commercial Concepts
                </h2>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-neutral-700 sm:text-sm">
                  <strong>Disclosure:</strong> These concept films (including Byredo Bal
                  D&apos;Afrique) are unofficial, self-initiated portfolio demonstrations created to
                  practice product storytelling and creative direction. They are not commissioned
                  brand advertisements and imply no endorsement.
                </p>
              </div>
              <span className="rounded-full border border-neutral-300 px-4 py-1.5 text-xs font-bold text-neutral-800">
                3 Unofficial Concepts · Click Play
              </span>
            </div>
          </MotionReveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REAL_PRODUCT_ADS.map((ad, idx) => (
              <MotionReveal key={ad.id} delay={idx * 70}>
                <ReelVideoCard video={ad} variant="light" />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PART 2: Creator Reel Editing & Collaborations (Bold Red Section) */}
      <section className="bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <PillOutlineBadge variant="white">
                  <Film size={16} aria-hidden="true" /> 02 / Creator Reel Editing
                </PillOutlineBadge>
                <h2 className="font-behance-heavy mt-4 text-4xl leading-none sm:text-6xl">
                  Video Production Collaborations
                </h2>
                <span className="font-behance-script mt-1 block text-5xl text-white sm:text-6xl">
                  hooks, pacing &amp; motion cues
                </span>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-white/90">
                Short-form creator editing samples produced in collaboration with external video
                editors. Each card notes my creative-direction contribution alongside editor credit.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REAL_CREATOR_EDITS.map((edit, idx) => (
              <MotionReveal key={edit.id} delay={idx * 70}>
                <ReelVideoCard video={edit} variant="dark" />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PART 3: Interactive Storyboard & Concept Theater (White Section) */}
      <section className="bg-white py-14 text-[#141414] sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b80008]">
                  03 / Storyboard Concepts &amp; Creative Planning
                </p>
                <h2 className="font-behance-heavy mt-1 text-3xl text-[#111] sm:text-4xl">
                  RevQR, Visual Concepts &amp; YouTube Packaging
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { key: "all", label: "All Concepts" },
                  { key: "product-ad", label: "Product Concepts" },
                  { key: "reels", label: "Reels Concepts" },
                  { key: "youtube", label: "YouTube Workflows" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key as typeof filter)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                      filter === tab.key
                        ? "bg-[#b80008] text-white"
                        : "border border-neutral-300 bg-white text-neutral-800 hover:border-[#111]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </MotionReveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            {/* Left: Animated Storyboard Player */}
            <MotionReveal direction="left" className="min-w-0">
              <div className="rounded-3xl bg-[#111215] p-5 text-white shadow-2xl sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#b80008] px-3 py-1 text-[10px] font-bold uppercase">
                      {activeProject.format}
                    </span>
                    <span className="text-xs font-bold text-neutral-200">
                      {activeProject.statusLabel} · {activeProject.brand}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold hover:bg-white/20"
                  >
                    {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                    {isPlaying ? "Pause Preview" : "Play Preview"}
                  </button>
                </div>

                <div className="flex justify-center rounded-2xl bg-black p-3 sm:p-4">
                  <div
                    className={`relative overflow-hidden rounded-2xl border border-white/15 bg-black ${
                      activeProject.format === "9:16"
                        ? "aspect-[9/14] w-full max-w-[300px]"
                        : "aspect-video w-full"
                    }`}
                  >
                    <img
                      key={`${activeProject.id}-${sceneIndex}`}
                      src={activeScene.image}
                      alt={`${activeProject.title} — ${activeScene.beat}: ${activeScene.visual}`}
                      className="animate-ken-burns h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/35" />

                    <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
                      <span className="rounded bg-black/80 px-2 py-0.5 text-[10px] font-bold text-red-300">
                        {activeScene.time} · {activeScene.beat}
                      </span>
                      <Volume2 size={14} className="text-white/80" aria-hidden="true" />
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-center">
                      <p className="inline-block rounded-lg bg-black/85 px-3 py-1.5 text-sm font-extrabold text-white shadow-lg backdrop-blur-sm">
                        {activeScene.overlayText}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  {activeProject.scenes.map((scene, idx) => (
                    <button
                      key={scene.time}
                      type="button"
                      onClick={() => {
                        setSceneIndex(idx);
                        setIsPlaying(false);
                      }}
                      className={`rounded-xl border p-2.5 text-left transition-colors ${
                        sceneIndex === idx
                          ? "border-[#b80008] bg-[#b80008]/20"
                          : "border-white/15 bg-white/5 hover:border-white/30"
                      }`}
                    >
                      <p className="text-[10px] font-bold text-red-300">
                        {scene.time} · {scene.beat}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[11px] text-neutral-200">
                        {scene.visual}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </MotionReveal>

            {/* Right: Project Selector & Creative Brief */}
            <MotionReveal direction="right" delay={80} className="min-w-0">
              <div className="min-w-0 space-y-6">
                <div className="rounded-2xl border border-black/10 bg-neutral-50 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#b80008]">
                    {activeProject.statusLabel}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-[#111]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-800">
                    <strong>Hook Concept:</strong> &ldquo;{activeProject.hook}&rdquo;
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                    {activeProject.objective}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-700">
                    {activeProject.copyCaption}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activeProject.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-[11px] font-bold text-neutral-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                    Storyboard Concepts ({filtered.length})
                  </p>
                  {filtered.map((proj) => {
                    const selected = proj.id === activeProject.id;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => setSelectedId(proj.id)}
                        className={`m-card-lift flex w-full items-center gap-3.5 rounded-2xl border p-3 text-left transition-all ${
                          selected
                            ? "border-[#b80008] bg-red-50/60 shadow-md"
                            : "border-black/10 bg-white hover:border-black/30"
                        }`}
                      >
                        <img
                          src={proj.coverImage}
                          alt={`${proj.title} cover thumbnail`}
                          className="h-16 w-24 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-[#111] px-1.5 py-0.5 text-[9px] font-bold text-white">
                              {proj.format}
                            </span>
                            <span className="truncate text-[11px] font-semibold text-[#b80008]">
                              {proj.statusLabel}
                            </span>
                          </div>
                          <p className="mt-1 truncate text-sm font-extrabold text-[#111]">
                            {proj.title}
                          </p>
                        </div>
                        <Film
                          size={16}
                          className={selected ? "text-[#b80008]" : "text-neutral-400"}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Bold Red Section: Creative Concept Pipeline */}
      <section className="bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <PillOutlineBadge variant="white">
                  <Clapperboard size={16} aria-hidden="true" /> Creative Workflow
                </PillOutlineBadge>
                <h2 className="font-behance-heavy mt-5 text-4xl leading-none sm:text-6xl">
                  Idea to Short-Form Draft
                </h2>
                <span className="font-behance-script mt-1 block text-5xl text-white sm:text-6xl">
                  in four practical steps
                </span>
              </div>

              <Link
                to="/marketing/campaigns"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#b80008] hover:bg-neutral-100 sm:text-sm"
              >
                Explore Campaigns &amp; Outreach <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Audience & Hook Research",
                body: "Review real customer questions from Reddit, comments, and local listings before scripting the opening frame.",
              },
              {
                step: "02",
                title: "AI Visual Prototyping",
                body: "Use Google Flow and Gemini to prototype product scenes, lighting angles, and concept frames quickly.",
              },
              {
                step: "03",
                title: "CapCut & Clipchamp Assembly",
                body: "Assemble pacing, kinetic captions, and music rhythm tailored for mobile vertical viewing.",
              },
              {
                step: "04",
                title: "Packaging & Feedback",
                body: "Refine thumbnails, titles, or outreach previews based on clarity and team feedback.",
              },
            ].map((item, idx) => (
              <MotionReveal key={item.step} delay={idx * 70}>
                <div className="m-card-lift h-full rounded-2xl border border-white/25 bg-black/15 p-6 backdrop-blur-sm">
                  <span className="font-cover-display text-4xl text-white/95">{item.step}</span>
                  <h3 className="mt-3 text-lg font-extrabold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">{item.body}</p>
                </div>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal delay={100}>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/25 bg-white/10 p-6">
              <div className="flex items-center gap-3">
                <Sparkles size={20} className="shrink-0" aria-hidden="true" />
                <p className="text-sm font-semibold text-white">
                  Looking for someone to contribute content concepts, short-form promos, and AI
                  workflows?
                </p>
              </div>
              <a
                href={`mailto:${MARKETING_CONTACT.email}`}
                className="rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#b80008] hover:bg-neutral-100"
              >
                Email Samir →
              </a>
            </div>
          </MotionReveal>
        </div>
      </section>

      <ThankYouFooter />
    </div>
  );
}
