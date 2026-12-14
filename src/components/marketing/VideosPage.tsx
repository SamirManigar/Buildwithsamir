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
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/80 hover:text-white"
          >
            <ArrowLeft size={14} /> Back to Marketing Portfolio
          </Link>

          <div className="animate-cover-in mt-5 max-w-4xl">
            <h1 className="font-cover-display behance-portfolio-word text-6xl uppercase leading-[0.9] sm:text-8xl">
              PRODUCT ADS
            </h1>
            <p className="font-behance-script -mt-2 text-5xl text-white sm:text-6xl">
              &amp; Video Direction
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Real 9:16 commercial product ads, motion-designed creator Reels, and YouTube packaging
              produced with Google Flow, Gemini, CapCut, Clipchamp, and Canva.
            </p>
          </div>
        </div>
      </section>

      {/* PART 1: Real Product Ad Commercials (White Section — from products ads/) */}
      <section className="bg-white py-14 text-[#141414] sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b80008]">
                  01 / Commercial Product Ads (9:16 Reels)
                </p>
                <h2 className="font-behance-heavy mt-1 text-3xl text-[#111] sm:text-5xl">
                  Product Ad Showcase
                </h2>
              </div>
              <span className="rounded-full border border-neutral-300 px-4 py-1.5 text-xs font-bold text-neutral-700">
                3 Commercial Films · Click Play on Any Reel
              </span>
            </div>
          </MotionReveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REAL_PRODUCT_ADS.map((ad, idx) => (
              <MotionReveal key={ad.id} delay={idx * 90}>
                <ReelVideoCard video={ad} variant="light" />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PART 2: Real Edited Creator Reels (Bold Red Section — from edits/) */}
      <section className="bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <PillOutlineBadge variant="white">
                  <Film size={16} /> 02 / Edited Creator Reels
                </PillOutlineBadge>
                <h2 className="font-behance-heavy mt-4 text-4xl leading-none sm:text-6xl">
                  Motion Design &amp; Cuts
                </h2>
                <span className="font-behance-script mt-1 block text-5xl text-white sm:text-6xl">
                  built for retention
                </span>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-white/85">
                Edited in CapCut &amp; Clipchamp with 3D compositing, live UI screen animations,
                B-roll pacing, and kinetic captions.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REAL_CREATOR_EDITS.map((edit, idx) => (
              <MotionReveal key={edit.id} delay={idx * 90}>
                <ReelVideoCard video={edit} variant="dark" />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PART 3: Interactive Concept Storyboard & Ad Theater (White Section) */}
      <section className="bg-white py-14 text-[#141414] sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b80008]">
                  03 / Interactive Storyboard &amp; Concept Theater
                </p>
                <h2 className="font-behance-heavy mt-1 text-3xl text-[#111] sm:text-4xl">
                  RevQR, Brand Concepts &amp; YouTube Packaging
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { key: "all", label: "All Concepts" },
                  { key: "product-ad", label: "Product Ads" },
                  { key: "reels", label: "Reels & Drops" },
                  { key: "youtube", label: "YouTube 16:9" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key as typeof filter)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                      filter === tab.key
                        ? "bg-[#b80008] text-white"
                        : "border border-neutral-300 bg-white text-neutral-700 hover:border-[#111]"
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
            <MotionReveal direction="left">
              <div className="rounded-3xl bg-[#111215] p-5 text-white shadow-2xl sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#b80008] px-3 py-1 text-[10px] font-bold uppercase">
                      {activeProject.format}
                    </span>
                    <span className="text-xs font-bold text-neutral-300">
                      {activeProject.duration} · {activeProject.brand}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold hover:bg-white/20"
                  >
                    {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                    {isPlaying ? "Pause Reel" : "Play Reel"}
                  </button>
                </div>

                {/* Frame container adapts to 9:16 or 16:9 */}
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
                      alt={activeScene.visual}
                      className="animate-ken-burns h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/35" />

                    {/* Scene Beat Overlay */}
                    <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
                      <span className="rounded bg-black/75 px-2 py-0.5 text-[10px] font-bold text-red-400">
                        {activeScene.time} · {activeScene.beat}
                      </span>
                      <Volume2 size={14} className="text-white/75" aria-hidden="true" />
                    </div>

                    {/* On-Screen Kinetic Subtitle */}
                    <div className="absolute bottom-4 left-4 right-4 text-center">
                      <p className="inline-block rounded-lg bg-black/80 px-3 py-1.5 text-sm font-extrabold text-white shadow-lg backdrop-blur-sm">
                        {activeScene.overlayText}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Interactive Timeline Scrubber */}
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
                          : "border-white/10 bg-white/5 hover:border-white/25"
                      }`}
                    >
                      <p className="text-[10px] font-bold text-red-400">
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
            <MotionReveal direction="right" delay={100}>
              <div className="space-y-6">
                <div className="rounded-2xl border border-black/10 bg-neutral-50 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#b80008]">
                    Creative Direction Breakdown
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-[#111]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                    <strong>Hook:</strong> &ldquo;{activeProject.hook}&rdquo;
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {activeProject.objective}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600">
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
                  <p className="text-xs font-extrabold uppercase tracking-wider text-neutral-500">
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
                          alt={proj.title}
                          className="h-16 w-24 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-[#111] px-1.5 py-0.5 text-[9px] font-bold text-white">
                              {proj.format}
                            </span>
                            <span className="truncate text-[11px] font-semibold text-[#b80008]">
                              {proj.brand}
                            </span>
                          </div>
                          <p className="mt-1 truncate text-sm font-extrabold text-[#111]">
                            {proj.title}
                          </p>
                        </div>
                        <Film
                          size={16}
                          className={selected ? "text-[#b80008]" : "text-neutral-400"}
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

      {/* Bold Red Section: Samir's Product Ad Production Pipeline */}
      <section className="bg-brand-red py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <PillOutlineBadge variant="white">
                  <Clapperboard size={16} /> Ad Production Pipeline
                </PillOutlineBadge>
                <h2 className="font-behance-heavy mt-5 text-4xl leading-none sm:text-6xl">
                  Concept to Scroll-Stopper
                </h2>
                <span className="font-behance-script mt-1 block text-5xl text-white sm:text-6xl">
                  in four fast steps
                </span>
              </div>

              <Link
                to="/marketing/campaigns"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#b80008] hover:bg-neutral-100 sm:text-sm"
              >
                See Outreach &amp; Campaigns <ArrowUpRight size={15} />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Hook & Angle Research",
                body: "Pull real buyer pain points from Reddit, Google reviews, and competitor ad libraries before scripting frame one.",
              },
              {
                step: "02",
                title: "AI Visual Direction",
                body: "Generate studio-grade product shots and camera motion beats using Google Flow and Gemini creative prompts.",
              },
              {
                step: "03",
                title: "CapCut & Clipchamp Cuts",
                body: "Edit sub-2-second pattern interrupts, 3D/UI overlays, kinetic captions, and crisp sound design for mobile feeds.",
              },
              {
                step: "04",
                title: "Ad & Outreach Launch",
                body: "Deploy across Meta Reels, YouTube Shorts, and direct WhatsApp demos for local businesses like RevQR.",
              },
            ].map((item, idx) => (
              <MotionReveal key={item.step} delay={idx * 80}>
                <div className="m-card-lift h-full rounded-2xl border border-white/25 bg-black/15 p-6 backdrop-blur-sm">
                  <span className="font-cover-display text-4xl text-white/90">{item.step}</span>
                  <h3 className="mt-3 text-lg font-extrabold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{item.body}</p>
                </div>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal delay={120}>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/25 bg-white/10 p-6">
              <div className="flex items-center gap-3">
                <Sparkles size={20} className="shrink-0" />
                <p className="text-sm font-semibold text-white">
                  Want custom product ad reels or creator packaging for your brand?
                </p>
              </div>
              <a
                href="https://wa.me/919322974288"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#b80008] hover:bg-neutral-100"
              >
                Message Samir on WhatsApp →
              </a>
            </div>
          </MotionReveal>
        </div>
      </section>

      <ThankYouFooter />
    </div>
  );
}
