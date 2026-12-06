import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, ArrowRight, Sparkles } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import { Footer } from "@/components/site/Sections";
import { ALL_COURSE_MODULES } from "@/components/site/CourseData";
import { getSlugForTrack } from "@/lib/trackSelection";

const SITE_URL = "https://studysenpai.sigmaix.io";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "All Engineering Tracks (₹499/mo) — StudySenpai Curriculum" },
      {
        name: "description",
        content:
          "Browse all 7 StudySenpai 1-month ₹499 coding tracks & specialized cohorts: Web Fundamentals, React + Firebase, Node + MongoDB, Gen AI & RAG, Web3 Solidity, Rust, and Networking with Kali Linux.",
      },
      { property: "og:title", content: "All Engineering Tracks — StudySenpai" },
      { property: "og:url", content: `${SITE_URL}/courses` },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/courses` }],
  }),
  component: CoursesDirectoryPage,
});

function CoursesDirectoryPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 pt-36 pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
            Full Syllabus Directory
          </span>
          <h1 className="font-display mt-5 text-3xl font-black tracking-tight sm:text-5xl">
            Every <span className="neon-text">Live Engineering Track</span>
          </h1>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Attend 2 live demo classes free before paying ₹499. Available in Tamil &amp; English,
            Mon–Fri 8–10 PM IST.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ALL_COURSE_MODULES.map((course) => (
            <article
              key={course.id}
              className="glass glow-hover flex h-full flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-primary/20 px-2.5 py-1 font-mono text-[11px] font-bold text-primary-foreground uppercase">
                    {course.n}
                  </span>
                  <span className="font-mono text-xs font-bold text-accent">{course.meta}</span>
                </div>
                <h2 className="font-display mt-4 text-xl font-black">{course.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {course.scope}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {course.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-border/80 bg-background/60 px-2 py-0.5 font-mono text-[11px] text-foreground/85"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-border/60 pt-4">
                <a
                  href={`/courses/${course.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-accent hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5" /> Full Syllabus
                </a>
                <a
                  href={`/?track=${encodeURIComponent(getSlugForTrack(course.trackValue))}#join`}
                  className="inline-flex items-center gap-1 rounded-xl neon-surface px-3.5 py-2 text-xs font-black text-primary-foreground"
                >
                  <Sparkles className="h-3 w-3" /> Enroll <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
