import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  ShieldCheck,
  ShieldAlert,
  Award,
  Copy,
  ArrowLeft,
  ExternalLink,
  Calendar,
  UserCheck,
  Code2,
} from "lucide-react";
import Navbar from "@/components/site/Navbar";
import { Footer } from "@/components/site/Sections";
import { findCertificateById } from "@/data/certificates";

const SITE_URL = "https://studysenpai.sigmaix.io";

export const Route = createFileRoute("/verify/$certId")({
  head: ({ params }) => {
    const cert = findCertificateById(params.certId);
    const title = cert
      ? `Verified Credential ${cert.certId} — ${cert.studentName} | StudySenpai`
      : `Certificate Lookup (${params.certId}) | StudySenpai`;
    return {
      meta: [
        { title },
        {
          name: "description",
          content: cert
            ? `${cert.studentName} completed ${cert.trackTitle} at StudySenpai (${cert.issuedDate}).`
            : `Certificate verification status for ${params.certId} on StudySenpai.`,
        },
        { property: "og:title", content: title },
        { property: "og:url", content: `${SITE_URL}/verify/${params.certId}` },
        { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/verify/${params.certId}` }],
    };
  },
  component: VerifyDetailPage,
});

function VerifyDetailPage() {
  const { certId } = Route.useParams();
  const cert = findCertificateById(certId);
  const shareUrl = `${SITE_URL}/verify/${encodeURIComponent(cert?.certId ?? certId)}`;

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="mx-auto max-w-3xl px-4 pt-36 pb-24">
        <a
          href="/verify"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-muted-foreground transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Certificate Search
        </a>

        {cert ? (
          <article className="glass mt-6 overflow-hidden rounded-3xl border border-accent/40 p-6 shadow-[var(--shadow-cyan)] sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/15 px-3.5 py-1 font-mono text-xs font-bold text-emerald-400 uppercase">
                <ShieldCheck className="h-4 w-4" />
                {cert.isSamplePreview ? "Sample Preview Credential" : "Verified Credential"}
              </div>
              <span className="font-mono text-xs font-bold text-accent">{cert.certId}</span>
            </div>

            <div className="mt-6 flex items-start gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl neon-surface shadow-[var(--shadow-neon)]">
                <Award className="h-7 w-7 text-primary-foreground" />
              </span>
              <div>
                <p className="font-mono text-[11px] font-bold tracking-widest text-muted-foreground uppercase">
                  Awarded To
                </p>
                <h1 className="font-display mt-1 text-2xl font-black sm:text-3xl">
                  {cert.studentName}
                </h1>
                <p className="mt-1 text-sm font-bold text-accent">{cert.trackTitle}</p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">{cert.cohortType}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border/80 bg-secondary/30 p-4">
                <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                  <Code2 className="h-3.5 w-3.5" /> Verified Capstone
                </span>
                <p className="mt-1.5 text-sm font-semibold text-foreground">{cert.capstoneTitle}</p>
              </div>
              <div className="rounded-2xl border border-border/80 bg-secondary/30 p-4">
                <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                  <UserCheck className="h-3.5 w-3.5" /> Senpai Reviewer
                </span>
                <p className="mt-1.5 text-sm font-semibold text-foreground">{cert.reviewedBy}</p>
              </div>
              <div className="rounded-2xl border border-border/80 bg-secondary/30 p-4">
                <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                  <Calendar className="h-3.5 w-3.5" /> Issue Date
                </span>
                <p className="mt-1.5 font-mono text-sm font-semibold text-foreground">
                  {cert.issuedDate}
                </p>
              </div>
              <div className="rounded-2xl border border-border/80 bg-secondary/30 p-4">
                <span className="font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                  On-Chain Anchor ({cert.chainNetwork})
                </span>
                <p className="mt-1.5 truncate font-mono text-xs text-muted-foreground">
                  {cert.txHash}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-border/70 pt-6">
              <a
                href={`https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(
                  `StudySenpai — ${cert.trackTitle}`,
                )}&organizationName=StudySenpai&certId=${encodeURIComponent(
                  cert.certId,
                )}&certUrl=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl neon-surface px-5 py-3 text-xs font-black tracking-wider text-primary-foreground uppercase shadow-[var(--shadow-neon)] transition-transform hover:scale-[1.02]"
              >
                Add to LinkedIn <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(shareUrl);
                  toast.success("Verification link copied!");
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-5 py-3 font-mono text-xs font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Copy className="h-3.5 w-3.5 text-accent" /> Copy Verification URL
              </button>
            </div>
          </article>
        ) : (
          <div className="glass mt-6 rounded-3xl border border-destructive/40 p-8 text-center">
            <ShieldAlert className="mx-auto h-10 w-10 text-destructive" />
            <h1 className="font-display mt-4 text-2xl font-black">Certificate Not Found</h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              No credential matching <span className="font-mono text-foreground">{certId}</span> was
              found in the StudySenpai registry. Check the ID spelling or try our sample preview{" "}
              <a href="/verify/SS-DEMO-2026-001" className="font-mono text-accent underline">
                SS-DEMO-2026-001
              </a>
              .
            </p>
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}
