import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type KeyboardEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Terminal, BookOpen, ArrowRight } from "lucide-react";
import Navbar, { scrollTo } from "@/components/site/Navbar";
import AdmissionForm from "@/components/site/AdmissionForm";
import {
  Manifesto,
  Roadmap,
  Tracks,
  Cohorts,
  Senpais,
  Community,
  Footer,
} from "@/components/site/Sections";
import { Stats, SkillMarquee, HowItWorks, FAQ, faqs } from "@/components/site/Extras";
import { HERO_LABS } from "@/components/site/CourseData";
import { openCourseSyllabus, selectTrackAndEnroll } from "@/lib/trackSelection";
import heroImg from "@/assets/hero.jpg";

const SITE_URL = "https://studysenpai.sigmaix.io";
const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "StudySenpai",
      url: `${SITE_URL}/`,
      description: "Clan-based live coding cohorts for developers in India (Tamil & English).",
      inLanguage: ["en", "ta"],
    },
    {
      "@type": "EducationalOrganization",
      name: "StudySenpai",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      description:
        "Clan-based live coding cohorts led by working software engineers. Learn Full Stack, Gen AI, Web3, Rust, and Networking with Kali Linux from ₹499 with zero upfront fees.",
      slogan: "Education by engineers for future builders.",
      areaServed: "IN",
      knowsLanguage: ["en", "ta"],
    },
    {
      "@type": "Course",
      name: "Web Fundamentals (Phase 1)",
      description: "HTML5, Modern CSS, JavaScript ES6+, and DOM Manipulation for absolute beginners.",
      provider: { "@type": "Organization", name: "StudySenpai" },
      offers: {
        "@type": "Offer",
        price: "499",
        priceCurrency: "INR",
        category: "Paid",
      },
      inLanguage: ["en", "ta"],
      courseMode: "online",
    },
    {
      "@type": "Course",
      name: "Modern Frontend & BaaS (Phase 2)",
      description: "React.js, Modern State Management, Firebase Auth, and Firestore live coding clan.",
      provider: { "@type": "Organization", name: "StudySenpai" },
      offers: {
        "@type": "Offer",
        price: "499",
        priceCurrency: "INR",
        category: "Paid",
      },
      inLanguage: ["en", "ta"],
      courseMode: "online",
    },
    {
      "@type": "Course",
      name: "Backend & Database Mastery (Phase 3)",
      description: "Node.js, Express.js, MongoDB, REST API architecture, and Authentication.",
      provider: { "@type": "Organization", name: "StudySenpai" },
      offers: {
        "@type": "Offer",
        price: "499",
        priceCurrency: "INR",
        category: "Paid",
      },
      inLanguage: ["en", "ta"],
      courseMode: "online",
    },
    {
      "@type": "Course",
      name: "Web3 & Blockchain Engineering (Track A)",
      description: "Solidity, Smart Contracts, Hardhat, Contract Deployment, Testnets, ERC Tokens, OpenZeppelin.",
      provider: { "@type": "Organization", name: "StudySenpai" },
      offers: {
        "@type": "Offer",
        price: "499",
        priceCurrency: "INR",
        category: "Paid",
      },
      inLanguage: ["en", "ta"],
      courseMode: "online",
    },
    {
      "@type": "Course",
      name: "Generative AI & Autonomous Systems (Track B)",
      description: "RAG Frameworks, LLM Application Building, Local LLMs, Cloud LLMs, Agentic Tools.",
      provider: { "@type": "Organization", name: "StudySenpai" },
      offers: {
        "@type": "Offer",
        price: "499",
        priceCurrency: "INR",
        category: "Paid",
      },
      inLanguage: ["en", "ta"],
      courseMode: "online",
    },
    {
      "@type": "Course",
      name: "Rust Language Mastery (Phase 6)",
      description:
        "Ownership & Borrowing, Lifetimes, Traits & Generics, Fearless Concurrency, Tokio Async, Axum REST APIs & High-Speed CLI Tooling.",
      provider: { "@type": "Organization", name: "StudySenpai" },
      offers: {
        "@type": "Offer",
        price: "499",
        priceCurrency: "INR",
        category: "Paid",
      },
      inLanguage: ["en", "ta"],
      courseMode: "online",
    },
    {
      "@type": "Course",
      name: "Networking & Kali Linux Mastery (Phase 7)",
      description:
        "TCP/IP & Subnetting, Kali Linux Workbench, Nmap & Wireshark Packet Analysis, Netcat Sockets, DNS & TLS 1.3, Nginx Reverse Proxies, Firewalls & Network Hardening.",
      provider: { "@type": "Organization", name: "StudySenpai" },
      offers: {
        "@type": "Offer",
        price: "499",
        priceCurrency: "INR",
        category: "Paid",
      },
      inLanguage: ["en", "ta"],
      courseMode: "online",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "StudySenpai — Live Coding Clans: Full Stack, Gen AI, Web3, Rust & Kali Networking",
      },
      {
        name: "description",
        content:
          "Live, hands-on coding cohorts in Tamil & English led by working engineers. Pay ₹499 only after 2 free demo classes — Full Stack MERN, Gen AI & RAG, Web3, Rust, and Networking with Kali Linux + QR-verified certificates.",
      },
      {
        name: "keywords",
        content:
          "live coding classes India, Tamil coding cohort, full stack MERN course ₹499, Rust programming course India, Kali Linux networking course, Generative AI RAG course, Web3 Solidity course, StudySenpai",
      },
      {
        property: "og:title",
        content: "StudySenpai — Live Coding Clans: Full Stack, Gen AI, Web3, Rust & Kali",
      },
      {
        property: "og:description",
        content:
          "Small live clans, senpai code reviews, and QR-verified certificates. 2 free demos before you pay ₹499. Batches launch on the 5th of every month.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:site_name", content: "StudySenpai" },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "StudySenpai live engineering cohorts banner" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "StudySenpai — Live Coding Clans" },
      {
        name: "twitter:description",
        content:
          "Pay ₹499 only after 2 free live demo classes. Full Stack, Gen AI, Web3, Rust & Networking + Kali Linux tracks.",
      },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  component: Index,
});


const dojoSpecs = [
  "Mon–Fri • 8–10 PM IST",
  "Tamil & English",
  "Capped Clan Size",
  "Verified Certificate",
];

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [activeLabIdx, setActiveLabIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const activeLab = HERO_LABS[activeLabIdx] ?? HERO_LABS[0];

  const handleTabKeyDown = (idx: number) => (e: KeyboardEvent<HTMLButtonElement>) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % HERO_LABS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + HERO_LABS.length) % HERO_LABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = HERO_LABS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveLabIdx(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section ref={ref} className="relative overflow-hidden pt-32 pb-20 sm:pt-36 sm:pb-24">
      <motion.div style={{ y: imgY }} className="pointer-events-none absolute inset-0 -top-20">
        <img
          src={heroImg}
          alt="Anime cyberpunk coders in a neon city"
          width={1536}
          height={1024}
          fetchPriority="high"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/88 to-background" />
      </motion.div>
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-20" />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12"
      >
        {/* Left: Editorial Copy & Actions */}
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-accent uppercase sm:text-xs"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            7 Live Tracks • ₹0 Upfront • Pay ₹499 After 2 Demos
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display mt-6 text-4xl leading-[1.06] font-black tracking-tight sm:text-5xl xl:text-6xl"
          >
            Master Real-World Engineering with Your{" "}
            <span className="neon-text">Senpais</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-lg lg:mx-0"
          >
            Built by working software engineers &amp; freelancers. No spam calls, no fake job
            guarantees, no bloated video playlists — just live coding clans from Web &amp; Gen AI to{" "}
            <span className="font-semibold text-foreground">Rust</span> and{" "}
            <span className="font-semibold text-foreground">Networking + Kali Linux</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="glass mt-6 rounded-2xl px-5 py-3.5 text-left text-xs leading-relaxed text-foreground shadow-[var(--shadow-cyan)] sm:text-sm"
          >
            <span className="font-mono font-bold tracking-wider text-accent">CLAN RULE // </span>
            New batches launch on the <span className="font-bold">5th of every month</span>. Sit in 2
            live demo classes free — pay ₹499 only if the teaching clicks.
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-7 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <button
              type="button"
              onClick={() => scrollTo("join")}
              className="w-full rounded-xl neon-surface px-7 py-4 font-display text-sm font-black tracking-widest text-primary-foreground uppercase shadow-[var(--shadow-neon)] transition-transform hover:scale-[1.03] sm:w-auto"
            >
              Join Next Clan
            </button>
            <button
              type="button"
              onClick={() => scrollTo("roadmap")}
              className="w-full rounded-xl border border-border bg-secondary/40 px-7 py-4 font-display text-sm font-black tracking-widest uppercase transition-colors hover:border-accent hover:text-accent sm:w-auto"
            >
              Explore 7-Phase Roadmap
            </button>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {dojoSpecs.map((spec) => (
              <span
                key={spec}
                className="rounded-lg border border-border/80 bg-secondary/40 px-3 py-1.5 font-mono text-[11px] font-semibold text-muted-foreground"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Interactive Senpai Dojo Live Lab Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="glass overflow-hidden rounded-3xl border border-primary/35 shadow-[var(--shadow-neon)]"
        >
          {/* Terminal Window Chrome */}
          <div className="flex items-center justify-between border-b border-border/80 bg-background/70 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 font-mono text-[11px] font-semibold text-muted-foreground">
                senpai-dojo — live-labs
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-md bg-accent/15 px-2 py-0.5 font-mono text-[10px] font-bold text-accent">
              <Terminal className="h-3 w-3" /> INTERACTIVE
            </span>
          </div>

          {/* Interactive Track Tabs */}
          <div
            role="tablist"
            aria-label="Preview live clan labs"
            className="flex gap-1 overflow-x-auto border-b border-border/70 bg-secondary/30 px-3 py-2"
          >
            {HERO_LABS.map((lab, idx) => {
              const selected = idx === activeLabIdx;
              return (
                <button
                  key={lab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`hero-tab-${lab.id}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveLabIdx(idx)}
                  onKeyDown={handleTabKeyDown(idx)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                    selected
                      ? "bg-primary/25 text-accent ring-1 ring-accent/40"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  }`}
                >
                  {lab.label}
                </button>
              );
            })}
          </div>

          {/* Active Lab Panel */}
          <div
            role="tabpanel"
            aria-labelledby={`hero-tab-${activeLab.id}`}
            className="space-y-4 p-5 text-left"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-black text-foreground sm:text-lg">
                {activeLab.title}
              </h2>
              <span className="rounded-md border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-accent">
                {activeLab.badge}
              </span>
            </div>

            <div className="rounded-2xl border border-border/80 bg-background/85 p-4 font-mono text-xs leading-relaxed">
              <p className="break-all">
                <span className="text-accent">{activeLab.prompt}</span>{" "}
                <span className="font-semibold text-foreground">{activeLab.command}</span>
              </p>
              <div className="mt-2.5 space-y-1">
                {activeLab.lines.map((line) => (
                  <p
                    key={line.text}
                    className={
                      line.kind === "accent"
                        ? "font-semibold text-accent"
                        : line.kind === "ok"
                          ? "text-emerald-400"
                          : "text-muted-foreground"
                    }
                  >
                    {line.text}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {activeLab.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-border/70 bg-secondary/50 px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="grid gap-2.5 pt-1 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => openCourseSyllabus(activeLab.moduleId)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-4 py-2.5 font-mono text-xs font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <BookOpen className="h-3.5 w-3.5 text-accent" /> View 4-Week Syllabus
              </button>
              <button
                type="button"
                onClick={() => selectTrackAndEnroll(activeLab.trackValue)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl neon-surface px-4 py-2.5 font-display text-xs font-black tracking-wider text-primary-foreground uppercase shadow-[var(--shadow-neon)] transition-transform hover:scale-[1.02]"
              >
                Enroll ₹499 <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Index() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Stats />
      <SkillMarquee />
      <Manifesto />
      <Roadmap />
      <Tracks />
      <HowItWorks />
      <Cohorts />
      <Senpais />
      <Community />
      <FAQ />
      <AdmissionForm />

      <Footer />
    </main>
  );
}
