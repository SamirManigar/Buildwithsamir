import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpenText,
  Film,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Play,
  X,
  Youtube,
} from "lucide-react";
import { MARKETING_CONTACT, type RealVideoShowcase } from "@/lib/marketing-data";

export function MotionReveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 180) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 180) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "160px 0px 160px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseClass =
    direction === "left" ? "m-reveal-left" : direction === "right" ? "m-reveal-right" : "m-reveal";

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${baseClass} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function ReelVideoCard({
  video,
  variant = "dark",
}: {
  video: RealVideoShowcase;
  variant?: "dark" | "light";
}) {
  const [embedActive, setEmbedActive] = useState(false);

  return (
    <article
      className={`m-card-lift flex flex-col overflow-hidden rounded-2xl border shadow-xl ${
        variant === "dark"
          ? "border-white/25 bg-[#121316] text-white"
          : "border-black/15 bg-white text-[#111]"
      }`}
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
        {embedActive ? (
          <iframe
            src={`${video.drivePreviewUrl}?autoplay=1`}
            title={video.title}
            allow="autoplay; fullscreen"
            allowFullScreen
            loading="lazy"
            className="h-full w-full border-0"
          />
        ) : (
          <>
            <img
              src={video.posterSrc}
              alt={`${video.title} — ${video.classification} preview frame`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/35" />

            <div className="pointer-events-none absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
              <span className="rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                {video.aspect} · {video.duration}
              </span>
              <span className="rounded-full bg-[#b80008] px-2.5 py-1 text-[10px] font-bold text-white shadow">
                {video.classification}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setEmbedActive(true)}
              aria-label={`Play ${video.title}`}
              className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors hover:bg-black/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="grid h-14 w-14 place-items-center rounded-full bg-[#b80008]/95 text-white shadow-2xl transition-transform hover:scale-110">
                <Play size={22} className="ml-0.5" fill="currentColor" />
              </span>
            </button>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p
              className={`text-[10px] font-bold uppercase tracking-wider ${
                variant === "dark" ? "text-red-300" : "text-[#b80008]"
              }`}
            >
              {video.subtitle}
            </p>
            <div className="flex items-center gap-2">
              {embedActive && (
                <button
                  type="button"
                  onClick={() => setEmbedActive(false)}
                  aria-label={`Close video player for ${video.title}`}
                  className="inline-flex items-center gap-1 rounded-full bg-[#b80008] px-2 py-0.5 text-[10px] font-bold text-white transition-colors hover:bg-[#111]"
                >
                  <X size={10} /> Close
                </button>
              )}
              <a
                href={video.driveViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-0.5 text-[10px] font-bold transition-colors ${
                  variant === "dark"
                    ? "text-neutral-300 hover:text-white"
                    : "text-neutral-600 hover:text-[#b80008]"
                }`}
              >
                Open in Drive <ArrowUpRight size={11} aria-hidden="true" />
              </a>
            </div>
          </div>

          <h4 className="mt-1 text-sm font-extrabold leading-snug">{video.title}</h4>
          <p
            className={`mt-1.5 text-xs leading-relaxed ${
              variant === "dark" ? "text-neutral-200" : "text-neutral-700"
            }`}
          >
            {video.description}
          </p>

          <div
            className={`mt-2.5 space-y-1 rounded-lg p-2.5 text-[11px] leading-snug ${
              variant === "dark"
                ? "bg-white/5 text-neutral-200"
                : "border border-neutral-200 bg-neutral-50 text-neutral-700"
            }`}
          >
            <p>
              <strong className={variant === "dark" ? "text-white" : "text-[#111]"}>
                My contribution:
              </strong>{" "}
              {video.myContribution}
            </p>
            <p>
              <strong className={variant === "dark" ? "text-white" : "text-[#111]"}>Credit:</strong>{" "}
              {video.editorCredit}
            </p>
            {video.unofficialDisclaimer && (
              <p
                className={`pt-1 text-[10px] font-semibold ${
                  variant === "dark" ? "text-amber-300" : "text-[#8a0006]"
                }`}
              >
                {video.unofficialDisclaimer}
              </p>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5 pt-2">
          {video.tools.map((t) => (
            <span
              key={t}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                variant === "dark"
                  ? "bg-white/10 text-neutral-100"
                  : "border border-neutral-200 bg-neutral-50 text-neutral-800"
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function MarketingHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const navItems = [
    { label: "Portfolio", to: "/marketing" as const, exact: true },
    { label: "Video & Product Ads", to: "/marketing/videos" as const, icon: Film },
    { label: "Campaigns & Outreach", to: "/marketing/campaigns" as const },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-md">
      <nav
        aria-label="Marketing navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8 lg:px-12"
      >
        <div className="flex items-center gap-3">
          <Link
            to="/marketing"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-extrabold tracking-tight text-[#111]"
          >
            <span className="grid h-7 w-7 place-items-center rounded bg-[#b80008] text-xs font-black text-white">
              SM
            </span>
            <span>SAMIR MANIGAR</span>
          </Link>
          <span className="hidden whitespace-nowrap text-xs font-semibold text-neutral-500 xl:inline">
            / DIGITAL CONTENT &amp; SOCIAL MEDIA MARKETING
          </span>
        </div>

        <div className="hidden items-center gap-1.5 lg:flex">
          {navItems.map((item) => {
            const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#b80008] text-white"
                    : "text-neutral-800 hover:bg-neutral-100 hover:text-[#111]"
                }`}
              >
                {Icon && <Icon size={13} aria-hidden="true" />}
                {item.label}
              </Link>
            );
          })}
          <a
            href={MARKETING_CONTACT.resume}
            download="Samir_Manigar_Social_Media_Marketing_Resume.pdf"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-neutral-300 px-3.5 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#b80008] hover:text-[#b80008]"
          >
            <BookOpenText size={13} aria-hidden="true" />
            Résumé
          </a>
          <Link
            to="/"
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#111] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#b80008]"
          >
            CS / Dev Portfolio <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="grid h-9 w-9 place-items-center rounded-lg border border-neutral-300 text-neutral-900 lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-neutral-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                    active ? "bg-[#b80008] text-white" : "text-neutral-800 hover:bg-neutral-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={MARKETING_CONTACT.resume}
              download="Samir_Manigar_Social_Media_Marketing_Resume.pdf"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-neutral-200 px-3 py-2 text-sm font-semibold text-neutral-800"
            >
              Download Résumé PDF
            </a>
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-[#111] px-3 py-2 text-sm font-semibold text-white"
            >
              CS / Dev Portfolio ↗
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function PillOutlineBadge({
  children,
  variant = "white",
}: {
  children: React.ReactNode;
  variant?: "white" | "dark";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-[1.5px] px-5 py-2 text-sm font-bold tracking-tight sm:px-6 sm:text-base ${
        variant === "white" ? "border-white text-white" : "border-[#141414] bg-white text-[#141414]"
      }`}
    >
      {children}
    </span>
  );
}

export function CurlyArrow({
  color = "#ffffff",
  direction = "right-down",
  className = "",
}: {
  color?: string;
  direction?: "right-down" | "left-down" | "down-loop";
  className?: string;
}) {
  if (direction === "left-down") {
    return (
      <svg
        viewBox="0 0 120 90"
        fill="none"
        className={`animate-dash-flow pointer-events-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M110 8 C70 12, 55 42, 72 48 C86 52, 88 26, 62 30 C32 34, 24 58, 22 80"
          stroke={color}
          strokeWidth="2.4"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        <path
          d="M14 70 L22 82 L31 71"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (direction === "down-loop") {
    return (
      <svg
        viewBox="0 0 90 110"
        fill="none"
        className={`animate-dash-flow pointer-events-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M25 6 C55 24, 60 54, 36 58 C18 60, 22 36, 44 40 C68 44, 65 78, 44 98"
          stroke={color}
          strokeWidth="2.4"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        <path
          d="M35 88 L43 100 L55 92"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 130 90"
      fill="none"
      className={`animate-dash-flow pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M10 14 C34 10, 56 26, 44 44 C34 58, 18 42, 34 30 C56 14, 96 34, 114 76"
        stroke={color}
        strokeWidth="2.4"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      <path
        d="M104 69 L115 79 L121 65"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThankYouFooter() {
  return (
    <footer id="contact" className="scroll-mt-16 border-t border-black/10 bg-white text-[#141414]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <MotionReveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#b80008]">
              Let&apos;s Connect
            </p>
            <h2 className="font-behance-script mt-3 text-7xl leading-none text-[#111] sm:text-8xl">
              Thank You!
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-medium leading-relaxed text-neutral-700 sm:text-base">
              {MARKETING_CONTACT.availability}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${MARKETING_CONTACT.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#111] px-5 py-3 text-xs font-bold text-white transition-all hover:scale-[1.02] hover:bg-[#b80008] sm:text-sm"
              >
                <Mail size={15} aria-hidden="true" />
                {MARKETING_CONTACT.email}
              </a>
              <a
                href={`tel:${MARKETING_CONTACT.whatsapp}`}
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-3 text-xs font-bold text-neutral-900 transition-colors hover:border-[#b80008] hover:text-[#b80008] sm:text-sm"
              >
                <Phone size={14} aria-hidden="true" />
                {MARKETING_CONTACT.whatsappDisplay}
              </a>
              <a
                href={`https://wa.me/${MARKETING_CONTACT.whatsapp.slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#b80008] px-5 py-3 text-xs font-bold text-white transition-all hover:scale-[1.02] hover:bg-[#111] sm:text-sm"
              >
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={MARKETING_CONTACT.resume}
                download="Samir_Manigar_Social_Media_Marketing_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-3 text-xs font-bold text-neutral-900 transition-colors hover:border-[#b80008] hover:text-[#b80008] sm:text-sm"
              >
                <BookOpenText size={15} aria-hidden="true" />
                Download Résumé
              </a>
            </div>

            {/* Clickable Social Channels & Profiles */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={MARKETING_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-4 py-2 text-xs font-bold text-neutral-800 transition-colors hover:bg-[#b80008] hover:text-white"
              >
                <Instagram size={14} aria-hidden="true" />
                {MARKETING_CONTACT.instagramHandle}
              </a>
              {MARKETING_CONTACT.youtubeChannels.map((ch) => (
                <a
                  key={ch.handle}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-4 py-2 text-xs font-bold text-neutral-800 transition-colors hover:bg-[#b80008] hover:text-white"
                >
                  <Youtube size={14} aria-hidden="true" />
                  {ch.handle}
                </a>
              ))}
              <a
                href={MARKETING_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-4 py-2 text-xs font-bold text-neutral-800 transition-colors hover:bg-[#0A66C2] hover:text-white"
              >
                <Linkedin size={14} aria-hidden="true" />
                LinkedIn
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-neutral-600">
              <Link to="/marketing" className="hover:text-[#b80008]">
                Portfolio Overview
              </Link>
              <span>·</span>
              <Link to="/marketing/videos" className="hover:text-[#b80008]">
                Video &amp; Product Ads
              </Link>
              <span>·</span>
              <Link to="/marketing/campaigns" className="hover:text-[#b80008]">
                Campaigns &amp; Outreach
              </Link>
              <span>·</span>
              <Link to="/" className="hover:text-[#b80008]">
                CS / Dev Portfolio ↗
              </Link>
            </div>
          </div>
        </MotionReveal>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-black/10 pt-6 text-xs text-neutral-600 sm:flex-row">
          <p className="flex items-center gap-1.5">
            <MapPin size={13} className="text-[#b80008]" aria-hidden="true" />
            {MARKETING_CONTACT.location} · Open to Goa &amp; Remote India roles
          </p>
          <p>
            © {new Date().getFullYear()} {MARKETING_CONTACT.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
