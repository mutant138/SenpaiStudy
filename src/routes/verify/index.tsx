import { useState, type SyntheticEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { QrCode, Search, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import { Footer } from "@/components/site/Sections";
import { VERIFIED_CERTIFICATES } from "@/data/certificates";

const SITE_URL = "https://studysenpai.sigmaix.io";

export const Route = createFileRoute("/verify/")({
  head: () => ({
    meta: [
      { title: "Verify Certificate — StudySenpai QR Credential Portal" },
      {
        name: "description",
        content:
          "Verify any StudySenpai graduate's blockchain-anchored completion certificate using their Certificate ID or QR code.",
      },
      { property: "og:title", content: "Verify Certificate — StudySenpai" },
      {
        property: "og:description",
        content: "Public, tamper-proof QR verification for StudySenpai engineering cohorts.",
      },
      { property: "og:url", content: `${SITE_URL}/verify` },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/verify` }],
  }),
  component: VerifyIndexPage,
});

function VerifyIndexPage() {
  const [certInput, setCertInput] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = certInput.trim();
    if (!cleaned) return;
    navigate({ to: "/verify/$certId", params: { certId: cleaned } });
  };

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="mx-auto max-w-4xl px-4 pt-36 pb-24">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
            <ShieldCheck className="h-3.5 w-3.5" /> Public Credential Registry
          </span>
          <h1 className="font-display mt-5 text-3xl font-black tracking-tight sm:text-5xl">
            Verify a <span className="neon-text">StudySenpai Certificate</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every graduate who ships their capstone and passes Senpai code review receives a
            QR-verifiable completion credential. Enter a Certificate ID below to inspect its status.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="glass mx-auto mt-10 flex max-w-xl flex-col gap-3 rounded-3xl p-4 shadow-[var(--shadow-neon)] sm:flex-row"
        >
          <label htmlFor="cert-id-input" className="sr-only">
            Certificate ID
          </label>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="cert-id-input"
              value={certInput}
              onChange={(e) => setCertInput(e.target.value)}
              placeholder="e.g. SS-DEMO-2026-001"
              className="w-full rounded-xl border border-border bg-background/70 py-3 pl-10 pr-4 font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/40"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl neon-surface px-6 py-3 font-display text-xs font-black tracking-widest text-primary-foreground uppercase shadow-[var(--shadow-neon)] transition-transform hover:scale-[1.02]"
          >
            Verify ID <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mx-auto mt-10 max-w-xl">
          <div className="glass rounded-3xl p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl neon-surface">
                <QrCode className="h-5 w-5 text-primary-foreground" />
              </span>
              <div>
                <h2 className="font-display text-base font-black">Try a Sample Verification</h2>
                <p className="text-xs text-muted-foreground">
                  Preview how recruiters verify a graduate&apos;s capstone &amp; Senpai review.
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {VERIFIED_CERTIFICATES.map((cert) => (
                <a
                  key={cert.certId}
                  href={`/verify/${cert.certId}`}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border/80 bg-secondary/40 px-4 py-3 transition-colors hover:border-accent"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-accent">{cert.certId}</span>
                    <p className="text-xs font-semibold text-foreground">{cert.trackTitle}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-accent">
                    Open Preview <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6 text-center">
            <a
              href="/#join"
              className="inline-flex items-center gap-2 text-xs font-bold text-accent hover:underline"
            >
              <Sparkles className="h-3.5 w-3.5" /> Join the next batch on the 5th &amp; earn yours →
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
