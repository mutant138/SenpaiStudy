import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Share2, Sparkles } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import { Footer } from "@/components/site/Sections";
import { ACADEMY_TOPICS } from "@/components/academy/academyData";

const SITE_URL = "https://studysenpai.sigmaix.io";

export const Route = createFileRoute("/academy/$slug")({
  head: ({ params }) => {
    const topic = ACADEMY_TOPICS.find((t) => t.id === params.slug);
    const title = topic
      ? `${topic.title} — StudySenpai CS Academy`
      : "Module Not Found — StudySenpai Academy";
    const description = topic
      ? topic.shortSummary
      : "Explore free computer science engineering guides at StudySenpai Academy.";
    const canonical = `${SITE_URL}/academy/${topic?.id ?? params.slug}`;

    const jsonLd = topic
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: topic.title,
              description: topic.shortSummary,
              url: canonical,
              author: { "@type": "Organization", name: "StudySenpai", url: SITE_URL },
              publisher: { "@type": "Organization", name: "StudySenpai", url: SITE_URL },
              inLanguage: "en",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Academy", item: `${SITE_URL}/academy` },
                { "@type": "ListItem", position: 3, name: topic.title, item: canonical },
              ],
            },
          ],
        }
      : null;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonical },
        { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: jsonLd
        ? [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }]
        : [],
    };
  },
  component: AcademyArticlePage,
});

function AcademyArticlePage() {
  const { slug } = Route.useParams();
  const topicIndex = ACADEMY_TOPICS.findIndex((t) => t.id === slug);
  const topic = ACADEMY_TOPICS[topicIndex];

  if (!topic) {
    return (
      <main className="relative min-h-screen bg-background text-foreground">
        <Navbar />
        <section className="mx-auto max-w-3xl px-4 pt-36 pb-24 text-center">
          <h1 className="font-display text-3xl font-black">Guide Not Found</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Browse all free CS fundamentals guides inside the StudySenpai Academy Vault.
          </p>
          <a
            href="/academy"
            className="mt-6 inline-flex items-center gap-2 rounded-xl neon-surface px-6 py-3 text-xs font-black text-primary-foreground"
          >
            Open Academy Vault <ArrowRight className="h-4 w-4" />
          </a>
        </section>
        <Footer />
      </main>
    );
  }

  const nextTopic = ACADEMY_TOPICS[(topicIndex + 1) % ACADEMY_TOPICS.length];
  const shareUrl = `${SITE_URL}/academy/${topic.id}`;

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <article className="mx-auto max-w-4xl px-4 pt-36 pb-24">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <a href="/" className="hover:text-accent">
            Home
          </a>
          <span>/</span>
          <a href="/academy" className="hover:text-accent">
            Academy
          </a>
          <span>/</span>
          <span className="truncate text-accent">{topic.categoryLabel}</span>
        </nav>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs font-bold text-accent uppercase">
              {topic.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" /> {topic.readTime}
            </span>
            <span className="rounded-lg border border-border px-2.5 py-0.5 font-mono text-[11px] font-bold text-foreground">
              {topic.difficulty}
            </span>
          </div>

          <h1 className="font-display mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            {topic.title}
          </h1>
          <p className="mt-2 text-sm font-bold text-accent">⚡ {topic.tagline}</p>

          <div className="mt-6 rounded-2xl border border-primary/25 bg-primary/5 p-5 text-sm leading-relaxed text-foreground sm:text-base">
            {topic.deepDive.overview}
          </div>
        </header>

        <div className="mt-10 space-y-10">
          {topic.deepDive.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="font-display text-xl font-black text-foreground sm:text-2xl">
                {sec.heading}
              </h2>
              {sec.content && (
                <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {sec.content}
                </p>
              )}
              {sec.codeOrDiagram && (
                <div className="overflow-x-auto rounded-2xl border border-border bg-black/75 p-4 font-mono text-xs leading-relaxed text-accent">
                  <pre>{sec.codeOrDiagram}</pre>
                </div>
              )}
              {sec.tableData && (
                <div className="overflow-x-auto rounded-2xl border border-border">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-border bg-secondary/80 font-bold tracking-wider text-accent uppercase">
                      <tr>
                        {sec.tableData.headers.map((h) => (
                          <th key={h} className="p-3.5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {sec.tableData.rows.map((r, ri) => (
                        <tr key={ri} className="transition-colors hover:bg-secondary/30">
                          {r.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`p-3.5 leading-relaxed ${
                                ci === 0 ? "font-bold text-foreground" : "text-muted-foreground"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-accent/30 bg-accent/10 p-6">
          <h2 className="font-display flex items-center gap-2 text-base font-black text-accent">
            <CheckCircle2 className="h-5 w-5" /> Key Architectural Takeaways
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-foreground">
            {topic.deepDive.takeaways.map((t, ti) => (
              <li key={ti} className="flex items-start gap-2">
                <span className="font-bold text-accent">•</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <div className="flex flex-wrap gap-3">
            <a
              href="/academy"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-4 py-2.5 font-mono text-xs font-bold text-foreground hover:border-accent hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Academy Guides
            </a>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(shareUrl);
                toast.success("Guide URL copied!");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-4 py-2.5 font-mono text-xs font-bold text-foreground hover:border-accent hover:text-accent"
            >
              <Share2 className="h-3.5 w-3.5 text-accent" /> Share Guide
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            {nextTopic && (
              <a
                href={`/academy/${nextTopic.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-4 py-2.5 font-mono text-xs font-bold text-foreground hover:border-accent hover:text-accent"
              >
                Next Guide →
              </a>
            )}
            <a
              href="/#join"
              className="inline-flex items-center gap-2 rounded-xl neon-surface px-5 py-2.5 font-display text-xs font-black tracking-wider text-primary-foreground uppercase shadow-[var(--shadow-neon)]"
            >
              <Sparkles className="h-3.5 w-3.5" /> Practice in Live Clan <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
