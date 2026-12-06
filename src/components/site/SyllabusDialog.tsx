import { useEffect, useId, useRef } from "react";
import { X, Terminal, CheckCircle2, Clock, Sparkles, ArrowRight, Wrench, Award } from "lucide-react";
import type { CourseModule } from "./CourseData";
import { selectTrackAndEnroll } from "@/lib/trackSelection";

interface SyllabusDialogProps {
  course: CourseModule | null;
  onClose: () => void;
}

export default function SyllabusDialog({ course, onClose }: SyllabusDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (course) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [course]);

  // Fallback for browsers without native <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof window === "undefined") return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.returnValue = "";
      dialog.close();
    }
    onClose();
  };

  const handleEnroll = () => {
    if (!course) return;
    const targetTrack = course.trackValue;
    handleClose();
    requestAnimationFrame(() => {
      selectTrackAndEnroll(targetTrack);
    });
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={onClose}
      className="dojo-dialog"
    >
      {course && (
        <div className="flex max-h-[88dvh] flex-col">
          {/* Sticky Header */}
          <div className="flex items-start justify-between gap-4 border-b border-border/80 bg-card/95 px-6 py-5 backdrop-blur-md">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-primary/20 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-primary-foreground uppercase">
                  {course.n}
                </span>
                <span className="font-mono text-xs font-bold text-accent uppercase">{course.meta}</span>
                <span className="rounded-full border border-border px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                  {course.categoryLabel}
                </span>
              </div>
              <h1 id={titleId} className="font-display mt-2.5 text-xl font-black tracking-tight sm:text-2xl">
                {course.title}
              </h1>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close syllabus dialog"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border bg-secondary/60 text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable Syllabus Body */}
          <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
            {/* Terminal Preview */}
            <div className="overflow-hidden rounded-2xl border border-border bg-background/90 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-border/70 bg-secondary/40 px-3.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-destructive/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                  <span className="ml-2 text-[11px] text-muted-foreground">live-lab-preview</span>
                </div>
                <Terminal className="h-3.5 w-3.5 text-accent" />
              </div>
              <div className="space-y-1 p-3.5 leading-relaxed">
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

            {/* Meta Grid */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-border/80 bg-secondary/30 p-3.5">
                <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                  <Clock className="h-3.5 w-3.5" /> Live Schedule
                </span>
                <p className="mt-1 text-sm font-semibold">Mon–Fri • 8–10 PM IST</p>
              </div>
              <div className="rounded-2xl border border-border/80 bg-secondary/30 p-3.5">
                <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                  <Award className="h-3.5 w-3.5" /> Certification
                </span>
                <p className="mt-1 text-sm font-semibold">QR-Verified Certificate</p>
              </div>
              <div className="rounded-2xl border border-border/80 bg-secondary/30 p-3.5">
                <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                  <Wrench className="h-3.5 w-3.5" /> Prerequisites
                </span>
                <p className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">
                  {course.pre}
                </p>
              </div>
            </div>

            {/* Capstone Highlight */}
            <div className="rounded-2xl border border-accent/30 bg-accent/10 p-4">
              <span className="font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                Final Capstone Ship
              </span>
              <p className="mt-1 text-sm font-bold text-foreground">{course.capstone}</p>
            </div>

            {/* 4-Week Breakdown */}
            <div>
              <h2 className="font-display text-sm font-black tracking-widest text-muted-foreground uppercase">
                4-Week Live Curriculum
              </h2>
              <div className="mt-3 space-y-3">
                {course.syllabus.map((w) => (
                  <div key={w.week} className="rounded-2xl border border-border/80 bg-secondary/20 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-accent uppercase">{w.week}</span>
                      <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-primary-foreground">
                        Lab: {w.lab}
                      </span>
                    </div>
                    <h3 className="font-display mt-1.5 text-base font-black">{w.topic}</h3>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {w.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div>
              <span className="font-mono text-[10px] font-bold tracking-widest text-muted-foreground uppercase">
                Tools & Stack
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {course.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-border bg-secondary/50 px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Footer CTA */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-border/80 bg-card/95 px-6 py-4 backdrop-blur-md sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="font-display text-sm font-black">₹0 Upfront • 2 Free Live Demos</p>
              <p className="text-xs text-muted-foreground">
                Pay ₹499 only if you love the live sessions •{" "}
                <a href={`/courses/${course.slug}`} className="font-mono text-accent underline">
                  Open full page
                </a>
              </p>
            </div>
            <button
              type="button"
              onClick={handleEnroll}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl neon-surface px-5 py-3 font-display text-xs font-black tracking-wider text-primary-foreground uppercase shadow-[var(--shadow-neon)] transition-transform hover:scale-[1.02] sm:w-auto"
            >
              <Sparkles className="h-4 w-4" /> Reserve Seat in {course.n} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
