import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/site/Navbar";
import { Footer } from "@/components/site/Sections";
import { ALL_COURSE_MODULES, findCourseBySlug } from "@/components/site/CourseData";
import { getSlugForTrack } from "@/lib/trackSelection";

const SITE_URL = "https://studysenpai.sigmaix.io";

export const Route = createFileRoute("/courses/$slug")({
  head: ({ params }) => {
    const course = findCourseBySlug(params.slug);
    const title = course
      ? `${course.title} (${course.n}) — 4-Week Live Syllabus | StudySenpai`
      : "Course Not Found | StudySenpai";
    const description = course
      ? `${course.scope} 1 Month live coding cohort in Tamil & English — ₹0 upfront, pay ₹499 after 2 free demo classes + QR-verified certificate.`
      : "Explore StudySenpai live coding tracks.";
    const canonical = `${SITE_URL}/courses/${course?.slug ?? params.slug}`;

    const jsonLd = course
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Course",
              name: `${course.title} (${course.n})`,
              description: course.scope,
              url: canonical,
              provider: {
                "@type": "Organization",
                name: "StudySenpai",
                sameAs: SITE_URL,
              },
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
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Courses", item: `${SITE_URL}/courses` },
                { "@type": "ListItem", position: 3, name: course.title, item: canonical },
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
        { property: "og:type", content: "website" },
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
  component: CourseDetailPage,
});

function CourseDetailPage() {
  const { slug } = Route.useParams();
  const course = findCourseBySlug(slug);

  if (!course) {
    return (
      <main className="relative min-h-screen bg-background text-foreground">
        <Navbar />
        <section className="mx-auto max-w-3xl px-4 pt-36 pb-24 text-center">
          <h1 className="font-display text-3xl font-black">Course Track Not Found</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Explore all 7 phases and specialized tracks in our curriculum directory.
          </p>
          <a
            href="/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-xl neon-surface px-6 py-3 text-xs font-black text-primary-foreground"
          >
            Browse All Courses <ArrowRight className="h-4 w-4" />
          </a>
        </section>
        <Footer />
      </main>
    );
  }

  const idx = ALL_COURSE_MODULES.findIndex((c) => c.id === course.id);
  const nextCourse = ALL_COURSE_MODULES[(idx + 1) % ALL_COURSE_MODULES.length];
  const enrollHref = `/?track=${encodeURIComponent(getSlugForTrack(course.trackValue))}#join`;

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <article className="mx-auto max-w-4xl px-4 pt-36 pb-24">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <a href="/" className="hover:text-accent">
            Home
          </a>
          <span>/</span>
          <a href="/courses" className="hover:text-accent">
            Courses
          </a>
          <span>/</span>
          <span className="text-accent">{course.n}</span>
        </nav>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg bg-primary/20 px-3 py-1 font-mono text-xs font-bold text-primary-foreground uppercase">
              {course.n}
            </span>
            <span className="font-mono text-xs font-bold text-accent uppercase">{course.meta}</span>
            <span className="rounded-full border border-border px-3 py-0.5 font-mono text-[11px] text-muted-foreground">
              {course.categoryLabel}
            </span>
          </div>
          <h1 className="font-display mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            {course.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{course.scope}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={enrollHref}
              className="inline-flex items-center gap-2 rounded-xl neon-surface px-6 py-3.5 font-display text-xs font-black tracking-widest text-primary-foreground uppercase shadow-[var(--shadow-neon)] transition-transform hover:scale-[1.02]"
            >
              <Sparkles className="h-4 w-4" /> Reserve Seat (₹0 Today) <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/#roadmap"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-5 py-3.5 font-mono text-xs font-bold text-foreground hover:border-accent hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Roadmap
            </a>
          </div>
        </header>

        {/* Terminal Preview */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-background/90 font-mono text-xs shadow-[var(--shadow-cyan)]">
          <div className="flex items-center justify-between border-b border-border/70 bg-secondary/40 px-4 py-2.5">
            <span className="text-muted-foreground">live-lab-preview</span>
            <Terminal className="h-3.5 w-3.5 text-accent" />
          </div>
          <div className="space-y-1 p-4 leading-relaxed">
            <p>
              <span className="text-accent">{course.terminalPreview.prompt}</span>{" "}
              <span className="text-foreground">{course.terminalPreview.command}</span>
            </p>
            {course.terminalPreview.output.map((line) => (
              <p key={line} className="text-muted-foreground">
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* Key Metadata */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="glass rounded-2xl p-4">
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
              <Clock className="h-3.5 w-3.5" /> Live Schedule
            </span>
            <p className="mt-1 text-sm font-semibold">Mon–Fri • 8:00–10:00 PM IST</p>
          </div>
          <div className="glass rounded-2xl p-4">
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
              <Award className="h-3.5 w-3.5" /> Certification
            </span>
            <p className="mt-1 text-sm font-semibold">QR-Verified Certificate</p>
          </div>
          <div className="glass rounded-2xl p-4">
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
              <Wrench className="h-3.5 w-3.5" /> Prerequisites
            </span>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{course.pre}</p>
          </div>
        </div>

        {/* Capstone */}
        <div className="mt-8 rounded-2xl border border-accent/35 bg-accent/10 p-5">
          <span className="font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
            Capstone Project You Will Ship
          </span>
          <p className="mt-1 font-display text-base font-black text-foreground">{course.capstone}</p>
        </div>

        {/* 4-Week Syllabus */}
        <section className="mt-10">
          <h2 className="font-display text-2xl font-black">4-Week Live Curriculum</h2>
          <div className="mt-5 space-y-4">
            {course.syllabus.map((w) => (
              <div key={w.week} className="glass rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-accent uppercase">{w.week}</span>
                  <span className="rounded-full bg-primary/20 px-3 py-0.5 font-mono text-[11px] font-semibold text-primary-foreground">
                    Lab: {w.lab}
                  </span>
                </div>
                <h3 className="font-display mt-2 text-lg font-black">{w.topic}</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {w.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Next Course & Enroll */}
        <div className="glass mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl p-6 sm:flex-row">
          <div>
            <span className="font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
              2 Free Live Demos • ₹499/mo
            </span>
            <p className="font-display mt-1 text-lg font-black">
              Ready to start {course.title}?
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {nextCourse && (
              <a
                href={`/courses/${nextCourse.slug}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-4 py-3 font-mono text-xs font-bold text-foreground hover:border-accent hover:text-accent"
              >
                Next: {nextCourse.n} →
              </a>
            )}
            <a
              href={enrollHref}
              className="inline-flex items-center gap-2 rounded-xl neon-surface px-5 py-3 font-display text-xs font-black tracking-wider text-primary-foreground uppercase shadow-[var(--shadow-neon)]"
            >
              Enroll Now →
            </a>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
