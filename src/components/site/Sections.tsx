import { useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ShieldOff,
  Wallet,
  Users,
  Blocks,
  Bot,
  Send,
  MessageCircle,
  QrCode,
  Check,
  Clock,
  Briefcase,
  AlertCircle,
  BookOpen,
  Terminal,
  Award,
} from "lucide-react";
import { scrollTo } from "./Navbar";
import { ROADMAP_PHASES, SPECIALIZED_TRACKS } from "./CourseData";
import SyllabusDialog from "./SyllabusDialog";
import {
  openCourseSyllabus,
  selectTrackAndEnroll,
  useSyllabusModalId,
} from "@/lib/trackSelection";
import senpai1 from "@/assets/senpai-1.jpg";
import senpai2 from "@/assets/senpai-2.jpg";
import senpai3 from "@/assets/senpai-3.jpg";

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function Heading({ kicker, title, sub }: { kicker: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal>
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full border border-border bg-secondary/60 px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.22em] text-accent uppercase">
          {kicker}
        </span>
        <h2 className="font-display mt-5 text-3xl font-black tracking-tight sm:text-5xl">{title}</h2>
        {sub && <p className="mt-4 text-sm text-muted-foreground sm:text-base">{sub}</p>}
      </div>
    </Reveal>
  );
}

export function Manifesto() {
  const items = [
    {
      code: "01 / ANTI-SPAM",
      icon: ShieldOff,
      title: "Zero Spam Guarantee",
      body: "No annoying cold calls or telemarketers. All communication stays strictly on WhatsApp & Telegram.",
    },
    {
      code: "02 / ZERO-RISK",
      icon: Wallet,
      title: "Zero Upfront Trap",
      body: "Sit through 2 live clan sessions completely free before paying a single rupee. Walk away if it doesn't click.",
    },
    {
      code: "03 / SMALL CLAN",
      icon: Users,
      title: "Capped Clan Capacity",
      body: "Small batches for direct PR & code reviews with working builders — never crowded lecture halls.",
    },
  ];
  return (
    <section id="philosophy" className="relative scroll-mt-28 px-4 py-24">
      <Heading
        kicker="Anti-EdTech Manifesto"
        title={
          <>
            We broke the <span className="neon-text">EdTech playbook</span>
          </>
        }
        sub="Built by working engineers who got tired of watching students get trapped in overpriced hype."
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.08}>
            <article className="glass glow-hover h-full rounded-3xl p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl neon-surface shadow-[var(--shadow-neon)]">
                  <it.icon className="h-6 w-6 text-primary-foreground" />
                </span>
                <span className="font-mono text-[11px] font-bold tracking-widest text-muted-foreground">
                  {it.code}
                </span>
              </div>
              <h3 className="font-display mt-5 text-xl font-black tracking-wide">{it.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const FILTER_TABS = [
  { id: "all", label: "All 7 Phases" },
  { id: "web", label: "Web & Full Stack" },
  { id: "ai-web3", label: "AI & Web3" },
  { id: "systems", label: "Rust, Net & Kali" },
] as const;

type FilterId = (typeof FILTER_TABS)[number]["id"];

export function Roadmap() {
  const ref = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<FilterId>("all");
  const [modalCourseId, setModalCourseId] = useSyllabusModalId();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineScale = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);
  const drift = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const filtered =
    filter === "all" ? ROADMAP_PHASES : ROADMAP_PHASES.filter((p) => p.category === filter);

  const activeCourse =
    [...ROADMAP_PHASES, ...SPECIALIZED_TRACKS].find((c) => c.id === modalCourseId) ?? null;

  return (
    <section id="roadmap" ref={ref} className="relative scroll-mt-28 overflow-hidden px-4 py-24">
      <motion.div style={{ y: drift }} className="grid-overlay pointer-events-none absolute inset-0 opacity-25" />
      <Heading
        kicker="Chakra Level Progression"
        title={
          <>
            The <span className="neon-text">Foundation Roadmap</span>
          </>
        }
        sub="Seven one-month tracks, ₹499 each. Inspect any 4-week syllabus, attend 2 demos free, and earn a QR-verified certificate."
      />

      {/* Interactive Category Filter */}
      <div className="relative z-10 mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2">
        {FILTER_TABS.map((tab) => {
          const isSelected = filter === tab.id;
          const count =
            tab.id === "all"
              ? ROADMAP_PHASES.length
              : ROADMAP_PHASES.filter((p) => p.category === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-bold transition-all ${
                isSelected
                  ? "border-accent bg-accent/15 text-accent shadow-[var(--shadow-cyan)]"
                  : "border-border bg-secondary/40 text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                  isSelected ? "bg-accent/20 text-accent" : "bg-background/60 text-muted-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative mx-auto mt-14 max-w-4xl">
        <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2">
          <motion.div
            style={{ scaleY: lineScale }}
            className="h-full w-px origin-top neon-surface"
          />
        </div>

        <div className="space-y-10">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`relative pl-12 md:w-1/2 md:pl-0 ${
                i % 2 === 0 ? "md:pr-12" : "md:ml-auto md:pl-12"
              }`}
            >
              <span
                className={`absolute left-[9px] top-8 h-3.5 w-3.5 rounded-full neon-surface shadow-[var(--shadow-neon)] md:top-9 ${
                  i % 2 === 0 ? "md:left-auto md:right-[-7px]" : "md:left-[-7px]"
                }`}
              />
              <article className="glass glow-hover group flex flex-col justify-between rounded-3xl p-6 transition-all">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono rounded-lg bg-primary/20 px-3 py-1 text-xs font-bold tracking-wider text-primary-foreground uppercase">
                        {p.n}
                      </span>
                      <span className="font-mono text-xs font-bold tracking-wider text-accent uppercase">
                        {p.meta}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      {p.categoryLabel}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-black transition-colors group-hover:text-primary-foreground sm:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="font-bold text-foreground">Scope: </span>
                    {p.scope}
                  </p>

                  {/* Tool Stack Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-border/80 bg-background/60 px-2 py-0.5 font-mono text-[11px] text-foreground/85"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-xs text-muted-foreground sm:text-sm">
                    <span className="font-bold text-foreground">Prerequisites: </span>
                    {p.pre}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-4">
                  <button
                    type="button"
                    onClick={() => openCourseSyllabus(p.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-3.5 py-2 font-mono text-xs font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-accent" /> 4-Week Syllabus
                  </button>
                  <button
                    type="button"
                    onClick={() => selectTrackAndEnroll(p.trackValue)}
                    className="inline-flex items-center gap-1 rounded-xl bg-primary/15 px-3.5 py-2 text-xs font-bold text-accent transition-colors hover:bg-primary/30 hover:text-primary-foreground"
                  >
                    Enroll in {p.n} <span className="transition-transform group-hover:translate-x-0.5">→</span>
                  </button>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Timings, Certification, Placement Support & Disclaimer Strip */}
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal delay={0.05}>
          <article className="glass glow-hover flex h-full flex-col justify-between rounded-3xl p-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl neon-surface">
                  <Clock className="h-5 w-5 text-primary-foreground" />
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                    Live Class Schedule
                  </span>
                  <h4 className="font-display text-sm font-black">Mon to Fri • 8 PM – 10 PM</h4>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Live interactive classes held strictly on weekdays between 8:00 PM and 10:00 PM IST,
                scheduled flexibly based on student and working professional availability.
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.1}>
          <article className="glass glow-hover flex h-full flex-col justify-between rounded-3xl p-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl neon-surface">
                  <Briefcase className="h-5 w-5 text-primary-foreground" />
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                    Final Class Milestone
                  </span>
                  <h4 className="font-display text-sm font-black">Placement Support & ATS</h4>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                The final class of every track is a dedicated Placement Sprint: ATS-cracking resume
                building, portfolio project polishing, and tech interview preparation.
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.12}>
          <article className="glass glow-hover flex h-full flex-col justify-between rounded-3xl p-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl neon-surface">
                  <Award className="h-5 w-5 text-primary-foreground" />
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                    Verified Credential
                  </span>
                  <h4 className="font-display text-sm font-black">Completion Certificate</h4>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Finish your capstone &amp; code review in any 1-month track or 6-month cohort to earn
                a tamper-proof, QR-verifiable certificate.
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.15}>
          <article className="glass glow-hover flex h-full flex-col justify-between rounded-3xl border border-border/80 p-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-secondary/80 text-muted-foreground">
                  <AlertCircle className="h-5 w-5 text-accent" />
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-muted-foreground uppercase">
                    Honest Disclaimer
                  </span>
                  <h4 className="font-display text-sm font-black">No Placement Guarantee</h4>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Disclaimer:</strong> We do NOT offer placement
                guarantees. We provide real engineering skills, ATS resume building & interview prep
                — placement depends on your dedication.
              </p>
            </div>
          </article>
        </Reveal>
      </div>

      {/* Native <dialog> Syllabus Viewer */}
      <SyllabusDialog course={activeCourse} onClose={() => setModalCourseId(null)} />
    </section>
  );
}

export function Tracks() {
  const trackIcons = [Blocks, Bot] as const;

  return (
    <section id="courses" className="relative scroll-mt-28 px-4 py-24">
      <Heading
        kicker="Clan Courses"
        title={
          <>
            Advanced <span className="neon-text">Specialized Tracks</span>
          </>
        }
        sub="For builders ready to leave tutorial land and ship systems people actually trust."
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-2">
        {SPECIALIZED_TRACKS.map((t, i) => {
          const Icon = trackIcons[i] ?? Terminal;
          return (
            <Reveal key={t.id} delay={i * 0.1}>
              <article className="glass glow-hover flex h-full flex-col rounded-3xl p-7">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-bold tracking-[0.22em] text-accent uppercase">
                      {t.n}
                    </span>
                    <h3 className="font-display mt-2 text-2xl font-black">{t.title}</h3>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl neon-surface">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.scope}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {t.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-border/80 bg-background/60 px-2.5 py-0.5 font-mono text-[11px] text-foreground/85"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <p className="mt-4 rounded-xl border border-accent/30 bg-accent/10 px-4 py-2.5 text-xs font-bold tracking-wide text-accent">
                  Capstone: {t.capstone}
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  <span className="font-bold text-foreground">Prerequisites: </span>
                  {t.pre}
                </p>
                <div className="mt-auto pt-6">
                  <p className="font-display text-sm font-black tracking-wide">{t.meta}</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-[auto_1fr]">
                    <button
                      type="button"
                      onClick={() => openCourseSyllabus(t.id)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-4 py-3 font-mono text-xs font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      <BookOpen className="h-4 w-4 text-accent" /> Syllabus
                    </button>
                    <button
                      type="button"
                      onClick={() => selectTrackAndEnroll(t.trackValue)}
                      className="w-full rounded-xl neon-surface px-5 py-3 text-sm font-black tracking-wide text-primary-foreground shadow-[var(--shadow-neon)] transition-transform hover:scale-[1.02]"
                    >
                      Enroll in {t.n} →
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

const cohorts = [
  {
    title: "6-Month Full Stack MERN Clan",
    note: "Ship production-grade products end to end with real database, auth, caching & CI/CD.",
    stack: ["React", "Node.js", "MongoDB", "Docker"],
  },
  {
    title: "6-Month Gen AI Full Stack Clan",
    note: "Agents, hybrid RAG pipelines, eval harnesses, and AI-native SaaS products.",
    stack: ["LLM APIs", "RAG", "Vector DB", "Agents"],
  },
  {
    title: "6-Month Web3 Full Stack Clan",
    note: "Audited Solidity contracts, dApps, indexers, and on-chain infrastructure.",
    stack: ["Solidity", "Hardhat", "EVM", "Ethers.js"],
  },
];

export function Cohorts() {
  return (
    <section id="cohorts" className="relative scroll-mt-28 px-4 py-24">
      <Heading
        kicker="Live Cohorts"
        title={
          <>
            Flagship <span className="neon-text">6-Month Cohorts</span>
          </>
        }
        sub="Deep, long-form clans for students who want to graduate as engineers, not certificate collectors."
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
        {cohorts.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <article className="glass glow-hover group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 transition-all">
              <div>
                <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-accent uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Live Now
                </span>
                <h3 className="font-display mt-8 text-xl font-black transition-colors group-hover:text-primary-foreground">
                  {c.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.note}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border/80 bg-background/60 px-2 py-0.5 font-mono text-[11px] text-foreground/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {["Live clan sessions", "Real client-grade projects", "Direct senpai code reviews"].map(
                    (f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-accent" /> {f}
                      </li>
                    ),
                  )}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => selectTrackAndEnroll(c.title)}
                className="mt-6 flex w-full items-center justify-between border-t border-border/60 pt-4 text-xs font-bold text-accent transition-colors group-hover:text-primary-foreground"
              >
                <span>Enroll in Cohort</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.15}>
        <div className="glass mx-auto mt-8 flex max-w-6xl flex-col items-start justify-between gap-5 rounded-3xl p-7 shadow-[var(--shadow-cyan)] sm:flex-row sm:items-center">
          <div className="flex items-center gap-5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl neon-surface">
              <QrCode className="h-7 w-7 text-primary-foreground" />
            </span>
            <div className="min-w-0">
              <h4 className="font-display text-lg font-black">
                Tamper-Proof, Blockchain-Verified Certification
              </h4>
              <p className="mt-2 text-sm text-muted-foreground">
                Every 1-month track &amp; 6-month cohort graduate receives a blockchain-anchored
                completion certificate verifiable via direct QR scan.
              </p>
            </div>
          </div>
          <a
            href="/verify"
            className="inline-flex shrink-0 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 px-4 py-2.5 font-mono text-xs font-bold text-accent transition-colors hover:bg-accent/20"
          >
            Verify Certificate →
          </a>
        </div>
      </Reveal>
    </section>
  );
}

const senpais = [
  {
    name: "Light",
    title: "Chief Architect • Full Stack, Rust & Web3",
    image: senpai1,
    handle: "@light_architect",
    creds: ["Ex-Tech Lead", "Built DeFi & Rust backend systems", "5+ yrs mentoring"],
  },
  {
    name: "Thorfinn",
    title: "Gen AI, Security & Network Systems",
    image: senpai2,
    handle: "@thorfinn_sec",
    creds: ["RAG & Agent Specialist", "Kali & Network Hardening", "OpenClaw contributor"],
  },
  {
    name: "Eren",
    title: "Frontend Architect & Design Systems",
    image: senpai3,
    handle: "@eren_ui",
    creds: ["Ex-Product Designer @ Unicorn", "Pixel-perfection obsessed", "10+ shipped SaaS apps"],
  },
];

export function Senpais() {
  return (
    <section id="senpais" className="relative scroll-mt-28 px-4 py-24">
      <Heading
        kicker="Meet the Senseis"
        title={
          <>
            Engineers, <span className="neon-text">Not Marketers</span>
          </>
        }
        sub="Learn directly from builders who write code, debug packets, and ship systems every single day."
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
        {senpais.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.08}>
            <article className="glass glow-hover h-full overflow-hidden rounded-3xl p-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <img
                  src={s.image}
                  alt={`${s.name} - ${s.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-lg border border-white/15 bg-background/80 px-2.5 py-1 font-mono text-[10px] font-bold text-accent backdrop-blur-md">
                  {s.handle}
                </span>
              </div>
              <h3 className="font-display mt-5 text-xl font-black">{s.name}</h3>
              <p className="mt-1 text-xs font-bold text-accent">{s.title}</p>
              <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
                {s.creds.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-accent" /> {c}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Community() {
  const cards = [
    {
      icon: Send,
      title: "Join Official Telegram Squad",
      body: "Free study roadmaps, open-source cheat sheets, open-source project support, developer toolkits, and instant batch updates.",
      cta: "Open in Telegram App",
      href: "tg://join?invite=E0V2bpCg3LUzYjZl",
      secondaryCta: "Open in Browser (t.me)",
      secondaryHref: "https://t.me/+E0V2bpCg3LUzYjZl",
      note: "On Jio or college Wi-Fi? Use Open in Telegram App (or enable 1.1.1.1 DNS) if t.me is blocked.",
    },
    {
      icon: MessageCircle,
      title: "Join WhatsApp Broadcast Channel",
      body: "Instant clan announcements, free study material alerts, open-source project resources, zero spam, and one-click opt-out.",
      cta: "Open WhatsApp Channel",
      href: "https://whatsapp.com/channel/0029VbDhrSV3mFY7c5rblX2V",
    },
  ];
  return (
    <section id="community" className="relative scroll-mt-28 px-4 py-24">
      <Heading
        kicker="Free Community Vault & Open-Source Hub"
        title={
          <>
            Loot the <span className="neon-text">Vault & Join Free</span>
          </>
        }
        sub="Join free for further updates, free study material, curated developer roadmaps, and open-source project support."
      />
      <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.1}>
            <article className="glass glow-hover flex h-full flex-col justify-between rounded-3xl p-7">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-2xl neon-surface">
                  <c.icon className="h-6 w-6 text-primary-foreground" />
                </span>
                <h3 className="font-display mt-5 text-xl font-black">{c.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{c.body}</p>
              </div>
              <div className="mt-6 space-y-2.5">
                <div className={c.secondaryHref ? "grid gap-2 sm:grid-cols-2" : ""}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-secondary/50 px-4 py-3 text-xs font-bold transition-colors hover:border-accent hover:text-accent sm:text-sm"
                  >
                    {c.cta}
                  </a>
                  {c.secondaryHref && c.secondaryCta && (
                    <a
                      href={c.secondaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-foreground sm:text-sm"
                    >
                      {c.secondaryCta}
                    </a>
                  )}
                </div>
                {c.note && (
                  <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">
                    {c.note}
                  </p>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Free Academy Teaser Banner */}
      <Reveal delay={0.15}>
        <div className="glass glow-hover mx-auto mt-8 flex max-w-5xl flex-col items-center justify-between gap-6 rounded-3xl border border-accent/30 p-7 shadow-[var(--shadow-cyan)] sm:flex-row">
          <div className="text-left">
            <span className="font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
              Free Engineering Academy
            </span>
            <h4 className="font-display mt-1 text-xl font-black">
              Explore Computer Science Fundamentals
            </h4>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Deep dive into x86 vs ARM, how CPUs work, internet packet routing, and memory models.
            </p>
          </div>
          <a
            href="/academy"
            className="inline-flex shrink-0 items-center justify-center rounded-xl neon-surface px-5 py-3 text-xs font-black tracking-wider text-primary-foreground shadow-[var(--shadow-neon)] transition-transform hover:scale-105"
          >
            Open Free Academy Vault →
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const links = [
    { id: "philosophy", label: "Philosophy" },
    { id: "roadmap", label: "Roadmap" },
    { id: "courses", label: "Tracks" },
    { id: "cohorts", label: "Live Cohorts" },
    { id: "senpais", label: "Senpais" },
    { id: "community", label: "Community" },
    { id: "faq", label: "FAQ" },
  ];
  return (
    <footer className="border-t border-border px-4 py-12">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="min-w-0">
          <p className="font-display text-lg font-black tracking-widest">
            STUDY<span className="neon-text">SENPAI</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Education by engineers for future builders.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            No spam calls • 2 free demo classes • ₹0 upfront
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => scrollTo(l.id)}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              {l.label}
            </button>
          ))}
          <a href="/courses" className="text-xs font-semibold text-accent hover:underline">
            All Syllabi
          </a>
          <a href="/tools" className="text-xs font-semibold text-accent hover:underline">
            Dojo Tools
          </a>
          <a href="/verify" className="text-xs font-semibold text-accent hover:underline">
            Verify Cert
          </a>
          <a href="/academy" className="text-xs font-semibold text-accent hover:underline">
            Academy
          </a>
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-6 text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} StudySenpai. Built for Tamil &amp; English builders.</span>
        <span>All tracks active • Batches launch on the 5th of every month</span>
      </div>
    </footer>
  );
}
