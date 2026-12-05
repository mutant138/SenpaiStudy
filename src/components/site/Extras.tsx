import { useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { Plus, Minus } from "lucide-react";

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

const stats = [
  { value: "₹499", label: "Per 1-month foundation track", tag: "TRANSPARENT" },
  { value: "2", label: "Free live demo classes before you pay", tag: "ZERO RISK" },
  { value: "7", label: "Live monthly tracks: Web to Rust & Kali", tag: "UPDATED" },
  { value: "0", label: "Spam calls or pushy marketers, ever", tag: "PROMISE" },
];

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <section aria-label="StudySenpai at a glance" className="relative px-4 py-12">
      <div ref={ref} className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.45, delay: i * 0.07, ease: "easeOut" }}
            className="glass glow-hover rounded-3xl p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-accent/80">
                0{i + 1} / {s.tag}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
            </div>
            <p className="font-display mt-3 text-3xl font-black neon-text sm:text-4xl">{s.value}</p>
            <p className="mt-1.5 text-xs font-semibold leading-relaxed tracking-wide text-muted-foreground sm:text-sm">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript ES6+",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Firebase",
  "Rust",
  "Tokio & Axum",
  "Kali Linux",
  "Nmap & Wireshark",
  "Nginx & UFW",
  "Solidity",
  "Hardhat",
  "OpenZeppelin",
  "RAG Pipelines",
  "LLM Agents",
  "Git & GitHub",
];

export function SkillMarquee() {
  return (
    <section aria-label="Technologies you will learn" className="relative overflow-hidden py-8">
      <div className="marquee-fade overflow-hidden">
        <div className="marquee-track flex gap-3 hover:[animation-play-state:paused]">
          {[...skills, ...skills].map((s, i) => (
            <span
              key={`${s}-${i}`}
              className="glass rounded-full px-5 py-2 font-mono text-xs font-semibold tracking-wider whitespace-nowrap text-foreground/90 uppercase transition-colors hover:border-accent/60 hover:text-accent"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    num: "01",
    cmd: "reserve --clan",
    t: "Reserve your seat",
    d: "Pick your track in the admission form. A senpai replies on WhatsApp or Telegram — never a cold call.",
  },
  {
    num: "02",
    cmd: "attend --demos=2",
    t: "Attend 2 free live classes",
    d: "Sit inside a real clan session, write code live, and ask questions. Pay ₹0 at this stage.",
  },
  {
    num: "03",
    cmd: "confirm --fee=499",
    t: "Pay only if it clicks",
    d: "Love the teaching? Pay ₹499 for the 1-month track and continue. Not for you? Walk away, zero pressure.",
  },
  {
    num: "04",
    cmd: "ship --verify-qr",
    t: "Ship & get verified",
    d: "Build production capstones, get direct senpai code reviews, and earn a QR-verifiable credential.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-28 px-4 py-24">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-border bg-secondary/60 px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.22em] text-accent uppercase">
            How Enrollment Works
          </span>
          <h2 className="font-display mt-5 text-3xl font-black tracking-tight sm:text-5xl">
            Four steps to join a <span className="neon-text">live coding clan</span>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Transparent, risk-free onboarding designed for students, working professionals, and
            career-switchers in India.
          </p>
        </div>
      </Reveal>
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <motion.article
            key={s.t}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
            className="glass glow-hover flex h-full flex-col justify-between rounded-3xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-2xl font-black neon-text">{s.num}</span>
                <span className="rounded-md border border-border/80 bg-background/70 px-2.5 py-1 font-mono text-[10px] text-accent">
                  $ {s.cmd}
                </span>
              </div>
              <h3 className="font-display mt-5 text-lg font-black">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export const faqs = [
  {
    q: "Do I need coding experience to join StudySenpai?",
    a: "No for Phase 1 (Web Fundamentals) and Phase 7 (Networking & Kali Linux Mastery) — both guide you from scratch. Phase 2–6 (React, Node, Gen AI, Web3, and Rust) expect basic coding comfort first.",
  },
  {
    q: "What are the class timings and days?",
    a: "Classes are held live Monday to Friday between 8:00 PM and 10:00 PM IST. These evening slots are designed specifically for college students and working professionals, and session timings are scheduled flexibly based on student availability.",
  },
  {
    q: "How much do the courses cost?",
    a: "All seven one-month foundation tracks (Web, React, Node, Gen AI, Blockchain, Rust, and Networking & Kali Linux) cost ₹499 each. There is zero upfront payment: attend 2 live demo classes free and pay only if you decide to continue.",
  },
  {
    q: "Are the Kali Linux labs safe and ethical?",
    a: "Yes. Everything in Phase 7 (Nmap, Wireshark, Netcat, mitmproxy, UFW hardening) is practiced strictly inside isolated local VMs and your own test servers, focused on network engineering and defense-first security.",
  },
  {
    q: "What placement and career support is provided?",
    a: "In the final class of every track, we hold an intensive Placement & Career Sprint: ATS-cracking resume building, portfolio project reviews, tech interview preparation, and effective outreach strategies.",
  },
  {
    q: "Do you offer a Job or Placement Guarantee?",
    a: "No. We do NOT provide placement guarantees. We believe fake placement promises are misleading. Instead, we equip you with real engineering skills, verified projects, ATS-optimized resumes, and interview preparation — your job outcome is earned through your own consistency and preparation.",
  },
  {
    q: "Is the community and study material free to join?",
    a: "Yes, 100% free! You can join our official Telegram Squad and WhatsApp Broadcast Channel for free study materials, roadmaps, cheatsheets, and open-source project support.",
  },
  {
    q: "When does the next clan start?",
    a: "A new clan launches on the 5th of every month. The 1st to the 5th is the Clan Formation & Transition window, so reserving your seat early secures a spot in a limited batch.",
  },
  {
    q: "Are classes live or pre-recorded?",
    a: "Every session is live and hands-on with a working engineer. Batch sizes are capped so each student gets direct code reviews instead of a recorded playlist.",
  },
  {
    q: "Will I get a certificate?",
    a: "Yes — for both 1-month ₹499 tracks and 6-month cohorts. After you ship your capstone and pass Senpai code review, you receive a tamper-proof, blockchain-anchored completion certificate that anyone can verify via QR scan.",
  },
  {
    q: "Will I get spam calls after applying?",
    a: "Never. All communication happens on WhatsApp and Telegram only, and you can opt out with one click.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative scroll-mt-28 px-4 py-24">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-border bg-secondary/60 px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.22em] text-accent uppercase">
            Frequently Asked Questions
          </span>
          <h2 className="font-display mt-5 text-3xl font-black tracking-tight sm:text-5xl">
            Everything about <span className="neon-text">joining a clan</span>
          </h2>
        </div>
      </Reveal>
      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.04}>
            <div className="glass overflow-hidden rounded-2xl transition-colors hover:border-primary/40">
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex w-full items-center gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
              >
                <span className="font-mono text-xs font-bold text-accent/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display flex-1 text-sm font-black sm:text-base">{f.q}</span>
                {open === i ? (
                  <Minus className="h-5 w-5 shrink-0 text-accent" />
                ) : (
                  <Plus className="h-5 w-5 shrink-0 text-accent" />
                )}
              </button>
              <motion.div
                initial={false}
                animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 pl-12 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </motion.div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
