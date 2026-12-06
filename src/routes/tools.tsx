import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  Network,
  Terminal,
  Compass,
  Copy,
  Sparkles,
  ArrowRight,
  MessageCircle,
  ShieldAlert,
  RotateCcw,
} from "lucide-react";
import Navbar from "@/components/site/Navbar";
import { Footer } from "@/components/site/Sections";
import { getSlugForTrack, type TrackOption } from "@/lib/trackSelection";

const SITE_URL = "https://studysenpai.sigmaix.io";

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      { title: "Free Developer Tools — IPv4 Subnet Calculator, Kali Nmap Builder & Track Quiz | StudySenpai" },
      {
        name: "description",
        content:
          "Free zero-signup engineering tools: IPv4 CIDR & Subnet Calculator, Safe Kali Linux Nmap & Dig Command Builder, and 60-Second Developer Track Finder.",
      },
      {
        name: "keywords",
        content:
          "subnet calculator cidr, nmap command generator, kali linux commands, coding roadmap quiz, ipv4 mask calculator, study senpai tools",
      },
      { property: "og:title", content: "Free Engineering Tools — StudySenpai" },
      {
        property: "og:description",
        content:
          "Instant CIDR Subnet Calculator, Safe Nmap/Dig Builder & 60-Second Engineering Track Diagnostic.",
      },
      { property: "og:url", content: `${SITE_URL}/tools` },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/tools` }],
  }),
  component: ToolsPage,
});

/* ---------------- 1. IPv4 Subnet Calculator Helpers ---------------- */
function parseIpv4(ip: string): number | null {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return null;
  let num = 0;
  for (const part of parts) {
    if (!/^\d+$/.test(part)) return null;
    const n = Number(part);
    if (n < 0 || n > 255) return null;
    num = (num << 8) | n;
  }
  return num >>> 0;
}

function intToIp(n: number): string {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
}

function intToBinary(n: number): string {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]
    .map((o) => o.toString(2).padStart(8, "0"))
    .join(".");
}

function isRfc1918Private(n: number): boolean {
  const a = (n >>> 24) & 255;
  const b = (n >>> 16) & 255;
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
}

/* ---------------- 2. Nmap & Dig Builder Presets ---------------- */
const NMAP_SCENARIOS = [
  {
    id: "service-audit",
    label: "Service & Version Audit",
    base: "sudo nmap -sS -sV",
    explain: [
      { flag: "-sS", text: "TCP SYN half-open scan (fast, doesn't complete full handshake)" },
      { flag: "-sV", text: "Probes open ports to identify service & software version" },
    ],
  },
  {
    id: "top-ports",
    label: "Top 100 Ports Quick Check",
    base: "nmap -F",
    explain: [
      { flag: "-F", text: "Fast mode — scans the 100 most common ports instead of 1000" },
    ],
  },
  {
    id: "udp-core",
    label: "UDP Core Ports (DNS/DHCP/NTP)",
    base: "sudo nmap -sU -p 53,67,123,161",
    explain: [
      { flag: "-sU", text: "Scans UDP ports (DNS 53, DHCP 67, NTP 123, SNMP 161)" },
      { flag: "-p", text: "Restricts scan to specific ports to avoid slow full-UDP timeouts" },
    ],
  },
  {
    id: "dig-dns",
    label: "DNS Records Audit (dig)",
    base: "dig +noall +answer ANY",
    explain: [
      { flag: "+noall +answer", text: "Shows only clean DNS answer records (A, AAAA, CNAME, TXT, MX)" },
    ],
  },
  {
    id: "tls-check",
    label: "TLS 1.3 Handshake Check",
    base: "openssl s_client -tls1_3 -connect",
    explain: [
      { flag: "-tls1_3", text: "Forces TLS 1.3 negotiation to verify modern encryption & cert chain" },
    ],
  },
] as const;

/* ---------------- 3. 60s Clan Rank Quiz ---------------- */
interface QuizQuestion {
  id: string;
  question: string;
  options: { label: string; score: Record<"web" | "ai" | "web3" | "rust" | "net", number> }[];
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "exp",
    question: "Where are you right now in coding?",
    options: [
      { label: "Total beginner — starting from zero", score: { web: 4, ai: 0, web3: 0, rust: 0, net: 2 } },
      { label: "Know HTML/CSS/JS basics", score: { web: 2, ai: 2, web3: 2, rust: 1, net: 1 } },
      { label: "Already built apps in JS, Python, or C++", score: { web: 1, ai: 2, web3: 2, rust: 3, net: 2 } },
    ],
  },
  {
    id: "excites",
    question: "What sounds coolest to build in the next 30 days?",
    options: [
      { label: "Full-stack web apps, APIs & auth systems", score: { web: 4, ai: 1, web3: 0, rust: 0, net: 0 } },
      { label: "Custom RAG chatbots & autonomous AI agents", score: { web: 0, ai: 5, web3: 0, rust: 0, net: 0 } },
      { label: "Smart contracts, tokens & on-chain dApps", score: { web: 0, ai: 0, web3: 5, rust: 1, net: 0 } },
      { label: "Ultra-fast CLIs, backend engines & zero-GC Rust", score: { web: 0, ai: 0, web3: 1, rust: 5, net: 1 } },
      { label: "Packet sniffing, Kali Nmap scans & server hardening", score: { web: 0, ai: 0, web3: 0, rust: 1, net: 5 } },
    ],
  },
  {
    id: "goal",
    question: "What is your primary goal after this month?",
    options: [
      { label: "Ship freelance projects / land a dev internship", score: { web: 3, ai: 2, web3: 1, rust: 1, net: 1 } },
      { label: "Stand out with a rare systems / security edge", score: { web: 0, ai: 0, web3: 1, rust: 3, net: 3 } },
      { label: "Build AI-native or decentralized startup products", score: { web: 1, ai: 3, web3: 3, rust: 0, net: 0 } },
    ],
  },
  {
    id: "terminal",
    question: "How comfortable are you in a Linux / terminal shell?",
    options: [
      { label: "Never really used it — teach me cleanly", score: { web: 3, ai: 1, web3: 0, rust: 0, net: 2 } },
      { label: "Comfortable running git, npm, or python", score: { web: 2, ai: 3, web3: 3, rust: 2, net: 2 } },
      { label: "Love living in the terminal & debugging low-level", score: { web: 0, ai: 1, web3: 1, rust: 4, net: 4 } },
    ],
  },
];

const TRACK_RESULTS: Record<
  "web" | "ai" | "web3" | "rust" | "net",
  { rank: string; title: string; slug: string; trackValue: TrackOption; why: string }
> = {
  web: {
    rank: "Chunin Web Crafter",
    title: "Phase 1–3 — Full Stack Web Path",
    slug: "web-fundamentals",
    trackValue: "Web Fundamentals ₹499",
    why: "Start cleanly with real DOM, React/Firebase, or Node/MongoDB and ship live apps in 4 weeks.",
  },
  ai: {
    rank: "Jonin AI Architect",
    title: "Phase 4 — Gen AI & RAG Mastery",
    slug: "gen-ai-rag",
    trackValue: "Gen AI & RAG Track ₹499",
    why: "Go beyond prompt wrappers — build vector search, hybrid RAG, and tool-calling agents.",
  },
  web3: {
    rank: "EVM Protocol Striker",
    title: "Phase 5 — Blockchain & Solidity Mastery",
    slug: "blockchain-solidity",
    trackValue: "Advanced Blockchain Track ₹499",
    why: "Write, test, and deploy real Solidity smart contracts & ERC tokens with Hardhat.",
  },
  rust: {
    rank: "ANBU Systems Engineer",
    title: "Phase 6 — Rust Language Mastery",
    slug: "rust-language-mastery",
    trackValue: "Rust Language Mastery ₹499",
    why: "Master ownership, lifetimes, Tokio async, and Axum microservices without GC overhead.",
  },
  net: {
    rank: "Kage NetSec Operator",
    title: "Phase 7 — Networking & Kali Linux Mastery",
    slug: "networking-kali-linux",
    trackValue: "Networking & Kali Linux Mastery ₹499",
    why: "Inspect packets in Wireshark, run Nmap recon in Kali VMs, and harden servers with Nginx + UFW.",
  },
};

const TABS = [
  { id: "subnet", label: "CIDR Subnet Calc", icon: Network },
  { id: "nmap", label: "Kali Nmap Builder", icon: Terminal },
  { id: "quiz", label: "60s Track Finder", icon: Compass },
] as const;

type ToolTabId = (typeof TABS)[number]["id"];

function ToolsPage() {
  const [activeTab, setActiveTab] = useState<ToolTabId>("subnet");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Subnet Calc State
  const [ipInput, setIpInput] = useState("192.168.56.10");
  const [cidr, setCidr] = useState(24);

  // Nmap Builder State
  const [scenarioId, setScenarioId] = useState<(typeof NMAP_SCENARIOS)[number]["id"]>("service-audit");
  const [target, setTarget] = useState("192.168.56.10");
  const [noPing, setNoPing] = useState(true);
  const [fastTiming, setFastTiming] = useState(true);
  const [verbose, setVerbose] = useState(false);

  // Quiz State
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const handleTabKeyDown = (idx: number) => (e: KeyboardEvent<HTMLButtonElement>) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + TABS.length) % TABS.length;
    if (next !== null) {
      e.preventDefault();
      const targetTab = TABS[next];
      if (targetTab) {
        setActiveTab(targetTab.id);
        tabRefs.current[next]?.focus();
      }
    }
  };

  const subnetInfo = useMemo(() => {
    const ipInt = parseIpv4(ipInput);
    if (ipInt === null) return null;
    const mask = cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;
    const wildcard = ~mask >>> 0;
    const network = (ipInt & mask) >>> 0;
    const broadcast = (network | wildcard) >>> 0;
    const totalHosts = 2 ** (32 - cidr);
    const usableHosts = cidr >= 31 ? totalHosts : Math.max(0, totalHosts - 2);
    const firstUsable = cidr >= 31 ? network : (network + 1) >>> 0;
    const lastUsable = cidr >= 31 ? broadcast : (broadcast - 1) >>> 0;

    return {
      network: intToIp(network),
      broadcast: intToIp(broadcast),
      mask: intToIp(mask),
      wildcard: intToIp(wildcard),
      binaryMask: intToBinary(mask),
      firstUsable: intToIp(firstUsable),
      lastUsable: intToIp(lastUsable),
      totalHosts,
      usableHosts,
      scope: isRfc1918Private(ipInt) ? "RFC 1918 Private Lab Range" : "Public IPv4 Range",
    };
  }, [ipInput, cidr]);

  const nmapCommand = useMemo(() => {
    const scenario = NMAP_SCENARIOS.find((s) => s.id === scenarioId) ?? NMAP_SCENARIOS[0];
    const cleanTarget = target.trim() || "192.168.56.10";

    if (scenario.id === "dig-dns") {
      return {
        cmd: `${scenario.base} ${cleanTarget}`,
        scenario,
        extraFlags: [] as { flag: string; text: string }[],
      };
    }
    if (scenario.id === "tls-check") {
      const host = cleanTarget.includes(":") ? cleanTarget : `${cleanTarget}:443`;
      return {
        cmd: `${scenario.base} ${host}`,
        scenario,
        extraFlags: [] as { flag: string; text: string }[],
      };
    }

    const flags: string[] = [];
    const extraFlags: { flag: string; text: string }[] = [];
    if (noPing) {
      flags.push("-Pn");
      extraFlags.push({ flag: "-Pn", text: "Skip ping host discovery (useful when ICMP is firewalled)" });
    }
    if (fastTiming) {
      flags.push("-T4");
      extraFlags.push({ flag: "-T4", text: "Aggressive timing template for fast local lab scans" });
    }
    if (verbose) {
      flags.push("-v");
      extraFlags.push({ flag: "-v", text: "Verbose output showing discovered ports live" });
    }

    return {
      cmd: [scenario.base, ...flags, cleanTarget].join(" "),
      scenario,
      extraFlags,
    };
  }, [scenarioId, target, noPing, fastTiming, verbose]);

  const quizDone = Object.keys(answers).length === QUIZ_QUESTIONS.length;
  const quizResult = useMemo(() => {
    if (!quizDone) return null;
    const totals = { web: 0, ai: 0, web3: 0, rust: 0, net: 0 };
    for (const q of QUIZ_QUESTIONS) {
      const choiceIdx = answers[q.id];
      const opt = choiceIdx !== undefined ? q.options[choiceIdx] : undefined;
      if (!opt) continue;
      totals.web += opt.score.web;
      totals.ai += opt.score.ai;
      totals.web3 += opt.score.web3;
      totals.rust += opt.score.rust;
      totals.net += opt.score.net;
    }
    const winner = (Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] ??
      "web") as keyof typeof TRACK_RESULTS;
    return TRACK_RESULTS[winner];
  }, [answers, quizDone]);

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="mx-auto max-w-5xl px-4 pt-36 pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
            Zero-Signup Engineering Workbench
          </span>
          <h1 className="font-display mt-5 text-3xl font-black tracking-tight sm:text-5xl">
            Free <span className="neon-text">Dojo Tools</span>
          </h1>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Built for students &amp; clan builders — bookmark these tools or share them in your college
            group.
          </p>
        </div>

        {/* Tool Selector Tablist */}
        <div
          role="tablist"
          aria-label="Free engineering tools"
          className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2"
        >
          {TABS.map((tab, idx) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`tool-tab-${tab.id}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={handleTabKeyDown(idx)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs font-bold transition-all ${
                  selected
                    ? "border-accent bg-accent/15 text-accent shadow-[var(--shadow-cyan)]"
                    : "border-border bg-secondary/40 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Panel 1: CIDR Subnet Calculator */}
        <div
          role="tabpanel"
          aria-labelledby="tool-tab-subnet"
          hidden={activeTab !== "subnet"}
          className="mt-8"
        >
          <div className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-black sm:text-2xl">
                  IPv4 CIDR &amp; Subnet Calculator
                </h2>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  Used in Phase 7 (Networking &amp; Kali Linux Mastery) to slice VPCs &amp; local lab
                  subnets.
                </p>
              </div>
              <a
                href="/courses/networking-kali-linux"
                className="font-mono text-xs font-bold text-accent hover:underline"
              >
                Learn Subnetting Live →
              </a>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto]">
              <div>
                <label
                  htmlFor="subnet-ip"
                  className="mb-1.5 block font-mono text-xs font-bold text-muted-foreground uppercase"
                >
                  IPv4 Address
                </label>
                <input
                  id="subnet-ip"
                  value={ipInput}
                  onChange={(e) => setIpInput(e.target.value)}
                  placeholder="192.168.56.10"
                  className="w-full rounded-xl border border-border bg-background/70 px-4 py-3 font-mono text-sm text-foreground outline-none focus-visible:border-accent"
                />
              </div>
              <div>
                <label
                  htmlFor="subnet-cidr"
                  className="mb-1.5 block font-mono text-xs font-bold text-muted-foreground uppercase"
                >
                  CIDR Prefix (/{cidr})
                </label>
                <select
                  id="subnet-cidr"
                  value={cidr}
                  onChange={(e) => setCidr(Number(e.target.value))}
                  className="w-full rounded-xl border border-border bg-background/70 px-4 py-3 font-mono text-sm text-foreground outline-none focus-visible:border-accent sm:w-36"
                >
                  {Array.from({ length: 25 }, (_, i) => 32 - i).map((prefix) => (
                    <option key={prefix} value={prefix}>
                      /{prefix}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {[8, 16, 24, 26, 28, 30].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCidr(preset)}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                    cidr === preset
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  /{preset}
                </button>
              ))}
            </div>

            {subnetInfo ? (
              <div className="mt-6 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    ["Network Address", `${subnetInfo.network}/${cidr}`],
                    ["Broadcast Address", subnetInfo.broadcast],
                    ["Usable Host Range", `${subnetInfo.firstUsable} – ${subnetInfo.lastUsable}`],
                    ["Subnet Mask", subnetInfo.mask],
                    ["Wildcard Mask", subnetInfo.wildcard],
                    ["Usable Hosts", subnetInfo.usableHosts.toLocaleString("en-IN")],
                  ].map(([label, val]) => (
                    <div key={label} className="rounded-2xl border border-border/80 bg-secondary/30 p-3.5">
                      <span className="font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                        {label}
                      </span>
                      <p className="mt-1 font-mono text-sm font-bold text-foreground">{val}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border/70 bg-background/70 px-4 py-3 font-mono text-xs">
                  <span className="text-muted-foreground">
                    Binary Mask: <strong className="text-foreground">{subnetInfo.binaryMask}</strong>
                  </span>
                  <span className="rounded-md bg-accent/15 px-2.5 py-0.5 font-bold text-accent">
                    {subnetInfo.scope}
                  </span>
                </div>
              </div>
            ) : (
              <p className="mt-5 font-mono text-xs text-destructive">
                Enter a valid IPv4 address (e.g. 192.168.56.10 or 10.0.1.5).
              </p>
            )}
          </div>
        </div>

        {/* Panel 2: Safe Kali Nmap & Dig Builder */}
        <div
          role="tabpanel"
          aria-labelledby="tool-tab-nmap"
          hidden={activeTab !== "nmap"}
          className="mt-8"
        >
          <div className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-black sm:text-2xl">
                  Safe Kali Nmap &amp; DNS Command Builder
                </h2>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  Learn what every flag actually does before running commands in your local Kali VM.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="nmap-scenario"
                  className="mb-1.5 block font-mono text-xs font-bold text-muted-foreground uppercase"
                >
                  Scan / Inspection Goal
                </label>
                <select
                  id="nmap-scenario"
                  value={scenarioId}
                  onChange={(e) =>
                    setScenarioId(e.target.value as (typeof NMAP_SCENARIOS)[number]["id"])
                  }
                  className="w-full rounded-xl border border-border bg-background/70 px-4 py-3 font-mono text-sm text-foreground outline-none focus-visible:border-accent"
                >
                  {NMAP_SCENARIOS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="nmap-target"
                  className="mb-1.5 block font-mono text-xs font-bold text-muted-foreground uppercase"
                >
                  Your Local Lab IP or Own Domain
                </label>
                <input
                  id="nmap-target"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="192.168.56.10 or studysenpai.sigmaix.io"
                  className="w-full rounded-xl border border-border bg-background/70 px-4 py-3 font-mono text-sm text-foreground outline-none focus-visible:border-accent"
                />
              </div>
            </div>

            {scenarioId !== "dig-dns" && scenarioId !== "tls-check" && (
              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                {[
                  ["Skip ICMP Ping (-Pn)", noPing, setNoPing],
                  ["Fast Lab Timing (-T4)", fastTiming, setFastTiming],
                  ["Verbose Live Output (-v)", verbose, setVerbose],
                ].map(([label, checked, setter]) => (
                  <label
                    key={label as string}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border/80 bg-secondary/40 px-3 py-2 font-mono text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={checked as boolean}
                      onChange={(e) =>
                        (setter as (v: boolean) => void)(e.target.checked)
                      }
                      className="accent-[var(--accent)]"
                    />
                    {label as string}
                  </label>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent/40 bg-background/90 p-4 font-mono text-xs sm:text-sm">
              <code className="break-all text-accent">$ {nmapCommand.cmd}</code>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(nmapCommand.cmd);
                  toast.success("Command copied!");
                }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-secondary/60 px-3 py-1.5 text-xs font-bold text-foreground hover:border-accent hover:text-accent"
              >
                <Copy className="h-3.5 w-3.5 text-accent" /> Copy
              </button>
            </div>

            <div className="mt-4 space-y-2">
              {[...nmapCommand.scenario.explain, ...nmapCommand.extraFlags].map((item) => (
                <div
                  key={item.flag}
                  className="flex flex-wrap items-baseline gap-2 rounded-xl border border-border/60 bg-secondary/25 px-3.5 py-2 text-xs"
                >
                  <code className="font-mono font-bold text-accent">{item.flag}</code>
                  <span className="text-muted-foreground">{item.text}</span>
                </div>
              ))}
            </div>

            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldAlert className="h-4 w-4 shrink-0 text-accent" />
              Only scan local VMs or servers you personally own and control.
            </p>
          </div>
        </div>

        {/* Panel 3: 60s Clan Rank Quiz */}
        <div
          role="tabpanel"
          aria-labelledby="tool-tab-quiz"
          hidden={activeTab !== "quiz"}
          className="mt-8"
        >
          <div className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-black sm:text-2xl">
                  60-Second Engineering Track Finder
                </h2>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  Answer 4 quick questions to unlock your Clan Rank &amp; recommended ₹499 track.
                </p>
              </div>
              {Object.keys(answers).length > 0 && (
                <button
                  type="button"
                  onClick={() => setAnswers({})}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 font-mono text-xs font-bold text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset
                </button>
              )}
            </div>

            <div className="mt-6 space-y-6">
              {QUIZ_QUESTIONS.map((q, qi) => (
                <fieldset key={q.id} className="space-y-2.5">
                  <legend className="font-display text-sm font-black sm:text-base">
                    <span className="mr-2 font-mono text-accent">0{qi + 1}.</span>
                    {q.question}
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, oi) => {
                      const picked = answers[q.id] === oi;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                          aria-pressed={picked}
                          className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-all sm:text-sm ${
                            picked
                              ? "border-accent bg-accent/15 text-accent shadow-[var(--shadow-cyan)]"
                              : "border-border/80 bg-secondary/30 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            {quizResult && (
              <div className="mt-8 rounded-3xl border border-accent/40 bg-accent/10 p-6 shadow-[var(--shadow-cyan)]">
                <span className="font-mono text-[11px] font-bold tracking-widest text-accent uppercase">
                  Your Clan Rank
                </span>
                <h3 className="font-display mt-1 text-2xl font-black text-foreground">
                  {quizResult.rank}
                </h3>
                <p className="mt-1 text-sm font-bold text-accent">
                  Recommended: {quizResult.title}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{quizResult.why}</p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`/?track=${encodeURIComponent(getSlugForTrack(quizResult.trackValue))}#join`}
                    className="inline-flex items-center gap-2 rounded-xl neon-surface px-5 py-3 font-display text-xs font-black tracking-wider text-primary-foreground uppercase shadow-[var(--shadow-neon)]"
                  >
                    <Sparkles className="h-4 w-4" /> Reserve Seat (₹0 Today){" "}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={`/courses/${quizResult.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/60 px-4 py-3 font-mono text-xs font-bold text-foreground hover:border-accent"
                  >
                    Read 4-Week Syllabus
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `I got "${quizResult.rank}" on StudySenpai's Dojo Diagnostic — recommended track: ${quizResult.title}! Check yours here: ${SITE_URL}/tools`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/60 px-4 py-3 font-mono text-xs font-bold text-accent hover:border-accent"
                  >
                    <MessageCircle className="h-4 w-4" /> Share on WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
