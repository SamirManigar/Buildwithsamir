import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
import {
  ArrowUpRight,
  BookOpenText,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PROFILE } from "@/lib/portfolio-data";

export function DevReveal({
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
    if (rect.top < window.innerHeight + 160) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 160) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "140px 0px 140px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseClass =
    direction === "left" ? "d-reveal-left" : direction === "right" ? "d-reveal-right" : "d-reveal";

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

export function DevHeader() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-md">
      <nav
        aria-label="Primary portfolio navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8 lg:px-12"
      >
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-extrabold tracking-tight text-[#111827]"
          >
            <span className="grid h-7 w-7 place-items-center rounded bg-[#0f3d91] text-xs font-black text-white">
              SM
            </span>
            <span>SAMIR MANIGAR</span>
          </a>
          <span className="hidden whitespace-nowrap text-xs font-medium text-slate-400 xl:inline">
            / SOFTWARE TRAINEE &amp; CS GRADUATE
          </span>
        </div>

        <div className="hidden items-center gap-1.5 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-[#0f3d91]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.resume}
            download="Samir_Ahmad_Manigar_CV.pdf"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0f3d91] hover:text-[#0f3d91]"
          >
            <BookOpenText size={13} aria-hidden="true" />
            Download CV
          </a>
          <Link
            to="/marketing"
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#0f3d91] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#111827]"
          >
            Marketing Portfolio <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-800 lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-[#0f3d91]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resume}
              download="Samir_Ahmad_Manigar_CV.pdf"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800"
            >
              Download CV (PDF)
            </a>
            <Link
              to="/marketing"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-[#0f3d91] px-3 py-2 text-sm font-semibold text-white"
            >
              Marketing Portfolio ↗
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function DevPillBadge({
  children,
  variant = "white",
}: {
  children: React.ReactNode;
  variant?: "white" | "dark";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-[1.5px] px-6 py-2 text-base font-bold tracking-tight sm:text-lg ${
        variant === "white" ? "border-white text-white" : "border-[#0f3d91] bg-white text-[#0f3d91]"
      }`}
    >
      {children}
    </span>
  );
}

export function DevCurlyArrow({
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
        className={`dev-dash-flow pointer-events-none ${className}`}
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
        className={`dev-dash-flow pointer-events-none ${className}`}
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
      className={`dev-dash-flow pointer-events-none ${className}`}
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

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  message: z.string().trim().min(10, "Tell me a little more (10+ chars)").max(2000),
});

export function DevThankYouFooter() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message ?? "Please check your inputs.");
      return;
    }
    setSending(true);
    try {
      const { error } = await supabase.from("contact_submissions").insert(parsed.data);
      if (error) throw error;
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setErrorMsg("Could not send right now — please email or WhatsApp directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <footer id="contact" className="scroll-mt-16 border-t border-black/10 bg-white text-[#111827]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <DevReveal>
          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.24em] text-[#0f3d91]">
                <Sparkles size={13} aria-hidden="true" /> Open for Entry-Level Roles
              </p>
              <h2 className="font-behance-script mt-3 text-7xl leading-none text-[#111827] sm:text-8xl">
                Thank You!
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Seeking <strong>Software Engineer Trainee</strong>,{" "}
                <strong>Junior Developer</strong>, <strong>QA Trainee</strong>, or{" "}
                <strong>Software Intern</strong> opportunities in Goa or remote.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.02] hover:bg-[#0f3d91] sm:text-sm"
                >
                  <Mail size={15} aria-hidden="true" />
                  {PROFILE.email}
                </a>
                <a
                  href={`https://wa.me/${PROFILE.phone.slice(1)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0f3d91] px-5 py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.02] hover:bg-[#111827] sm:text-sm"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  +91 {PROFILE.phoneDisplay}
                </a>
                <a
                  href={PROFILE.resume}
                  download="Samir_Ahmad_Manigar_CV.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:border-[#0f3d91] hover:text-[#0f3d91] sm:text-sm"
                >
                  <BookOpenText size={15} aria-hidden="true" />
                  Download CV
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-bold text-slate-600">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0f3d91]"
                >
                  <Github size={14} /> github.com/SamirManigar
                </a>
                <span>·</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0f3d91]"
                >
                  <Linkedin size={14} /> linkedin.com/in/samir-manigar
                </a>
                <span>·</span>
                <Link to="/marketing" className="text-[#0f3d91] hover:underline">
                  Marketing Portfolio ↗
                </Link>
              </div>
            </div>

            {/* Compact Contact Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm"
            >
              <h3 className="text-base font-extrabold text-[#111827]">Send a Message</h3>
              <p className="mt-1 text-xs text-slate-500">
                Reach out regarding Software Trainee, Junior Developer, or QA roles.
              </p>

              {sent ? (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <CheckCircle2 size={24} className="mx-auto text-emerald-700" />
                  <p className="mt-2 text-sm font-bold text-emerald-900">Message received</p>
                  <p className="mt-1 text-xs text-emerald-700">
                    Thanks for reaching out — I will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-3 text-xs font-bold text-[#0f3d91] hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#0f3d91]"
                    />
                    <input
                      type="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#0f3d91]"
                    />
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Role, team, or project details..."
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#0f3d91]"
                  />
                  {errorMsg && <p className="text-xs font-semibold text-red-600">{errorMsg}</p>}
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0f3d91] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#111827] disabled:opacity-60"
                  >
                    {sending ? (
                      <>
                        <Loader2 size={14} className="animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        <Send size={14} /> Send message
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </div>
        </DevReveal>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-black/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p className="flex items-center gap-1.5">
            <MapPin size={13} className="text-[#0f3d91]" aria-hidden="true" />
            {PROFILE.location} · Languages: {PROFILE.languages}
          </p>
          <p>
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
