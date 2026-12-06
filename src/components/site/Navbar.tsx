import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Menu, X, GraduationCap, Wrench } from "lucide-react";
import logoImg from "@/assets/logo.png";
import { scrollToSection } from "@/lib/trackSelection";

const links = [
  { id: "philosophy", label: "Philosophy" },
  { id: "roadmap", label: "Roadmap" },
  { id: "courses", label: "Tracks" },
  { id: "cohorts", label: "Live Cohorts" },
  { id: "senpais", label: "Senpais" },
  { id: "community", label: "Community" },
  { id: "faq", label: "FAQ" },
];

export const scrollTo = scrollToSection;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-progress fallback for browsers without CSS scroll-driven animations
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (CSS.supports?.("animation-timeline", "scroll()")) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const bar = document.getElementById("scroll-progress");
    if (!bar) return;

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  // Active section highlight (handles both short and very tall sections like #roadmap)
  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId = 0;
    const computeActive = () => {
      rafId = 0;
      const triggerY = Math.min(260, window.innerHeight * 0.34);
      let nextActive = "";

      for (const l of links) {
        const el = document.getElementById(l.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > 110) {
          nextActive = l.id;
        }
      }

      setActiveId((prev) => (prev === nextActive ? prev : nextActive));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "py-2" : "py-4"}`}
      >
        <nav
          aria-label="Primary navigation"
          className={`mx-3 flex max-w-7xl items-center gap-3 rounded-2xl px-4 py-2.5 sm:px-6 lg:mx-auto ${
            scrolled ? "glass shadow-[var(--shadow-neon)]" : "border border-transparent"
          }`}
        >
          <a
            href="/"
            className="flex min-w-0 shrink-0 items-center gap-3"
            aria-label="StudySenpai home"
          >
            <img
              src={logoImg}
              alt="StudySenpai Logo"
              className="h-9 w-9 shrink-0 rounded-xl object-cover ring-1 ring-primary/40 shadow-[var(--shadow-neon)]"
            />
            <span className="font-display truncate text-lg font-black tracking-widest">
              STUDY<span className="neon-text">SENPAI</span>
            </span>
          </a>

          <div className="ml-auto hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const active = activeId === l.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => scrollTo(l.id)}
                  className={`relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-secondary/80 text-accent"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  }`}
                >
                  {l.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full bg-accent"
                    />
                  )}
                </button>
              );
            })}

            <a
              href="/tools"
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary/50 px-3 py-2 text-sm font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Wrench className="h-3.5 w-3.5 text-accent" /> Tools
            </a>

            <a
              href="/academy"
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-accent/40 bg-accent/10 px-3 py-2 text-sm font-bold text-accent transition-colors hover:bg-accent/20"
            >
              <GraduationCap className="h-4 w-4" /> Academy
            </a>

            <button
              type="button"
              onClick={() => scrollTo("join")}
              className="ml-2 rounded-xl neon-surface px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-neon)] transition-transform hover:scale-105"
            >
              Join Next Clan
            </button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass mx-3 mt-2 rounded-2xl p-3 lg:hidden"
          >
            {links.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  scrollTo(l.id);
                  setOpen(false);
                }}
                className={`block w-full rounded-lg px-3 py-3 text-left text-sm font-semibold transition-colors ${
                  activeId === l.id
                    ? "bg-secondary text-accent"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {l.label}
              </button>
            ))}
            <a
              href="/tools"
              onClick={() => setOpen(false)}
              className="mb-1 flex items-center gap-2 rounded-lg bg-secondary/60 px-3 py-3 text-sm font-bold text-foreground hover:bg-secondary"
            >
              <Wrench className="h-4 w-4 text-accent" /> Free Dojo Tools (CIDR &amp; Nmap)
            </a>
            <a
              href="/academy"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg bg-accent/10 px-3 py-3 text-sm font-bold text-accent hover:bg-accent/20"
            >
              <GraduationCap className="h-4 w-4" /> Free Academy Vault
            </a>
            <button
              type="button"
              onClick={() => {
                scrollTo("join");
                setOpen(false);
              }}
              className="mt-2 w-full rounded-xl neon-surface px-5 py-3 text-sm font-bold text-primary-foreground"
            >
              Join Next Clan
            </button>
          </motion.div>
        )}
      </motion.header>
    </>
  );
}
