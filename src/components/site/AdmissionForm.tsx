import { useEffect, useId, useRef, useState, type FocusEvent, type SyntheticEvent } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  Sparkles,
  Loader2,
  CheckCircle2,
  ShieldCheck,
  CalendarClock,
  Award,
  Users,
  Copy,
  MessageCircle,
} from "lucide-react";
import {
  ALL_TRACKS,
  COHORT_TRACKS,
  ONE_MONTH_TRACKS,
  buildSquadInviteUrl,
  useSelectedTrack,
} from "@/lib/trackSelection";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwpDMF1JN5z5fpdlMZUVN5Ix5gk1U2a_c3QNRUZngSngETcyet3vZHZhFLLNg9JPNwD/exec";

const years = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Graduated / Working"];
const languages = ["Tamil", "English"];

const fieldBase =
  "dojo-field w-full rounded-xl border border-border bg-input/40 px-4 py-3 text-base sm:text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/40";

type FieldKey = "name" | "college" | "department" | "year" | "phone" | "email" | "language" | "track";

function validateField(key: FieldKey, value: string): string {
  const v = value.trim();
  switch (key) {
    case "name":
      return v.length < 2 ? "Enter your full name (at least 2 characters)." : "";
    case "college":
      return !v ? "College / University or company name is required." : "";
    case "department":
      return !v ? "Department / Branch or current role is required." : "";
    case "year":
      return !v ? "Select your year of study or status." : "";
    case "phone":
      return !/^[0-9]{10}$/.test(v.replace(/\D/g, "").slice(-10))
        ? "Enter a valid 10-digit WhatsApp number."
        : "";
    case "email":
      return v && !/^\S+@\S+\.\S+$/.test(v) ? "Enter a valid email address (e.g. you@mail.com)." : "";
    case "language":
      return !v ? "Select your preferred teaching language." : "";
    case "track":
      return !v ? "Pick a 1-month track or 6-month cohort." : "";
  }
}

export default function AdmissionForm() {
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedTrack, setSelectedTrack, squadInviter, initialReferralCode] = useSelectedTrack();
  const [referralCode, setReferralCode] = useState("");
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [sent, setSent] = useState<{
    name: string;
    track: string;
    language: string;
    referralCode: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialReferralCode) {
      setReferralCode(initialReferralCode);
    }
  }, [initialReferralCode]);

  const isCohort = COHORT_TRACKS.includes(selectedTrack as (typeof COHORT_TRACKS)[number]);

  const handleFieldBlur = (key: FieldKey) => (e: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const msg = validateField(key, e.currentTarget.value);
    setErrors((prev) => ({ ...prev, [key]: msg || undefined }));
  };

  const handleFieldChange = (key: FieldKey, value: string) => {
    if (errors[key] || touched[key]) {
      const msg = validateField(key, value);
      setErrors((prev) => ({ ...prev, [key]: msg || undefined }));
    }
  };

  async function onSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const keys: FieldKey[] = ["name", "college", "department", "year", "phone", "email", "language", "track"];
    const next: Partial<Record<FieldKey, string>> = {};
    for (const key of keys) {
      const msg = validateField(key, get(key));
      if (msg) next[key] = msg;
    }

    setErrors(next);
    const firstInvalidKey = keys.find((k) => Boolean(next[k]));
    if (firstInvalidKey) {
      toast.error("Your clan scroll is incomplete", { description: "Fix the highlighted fields." });
      const el = form.elements.namedItem(firstInvalidKey);
      if (el instanceof HTMLElement) el.focus();
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", get("name"));
      formData.append("college", get("college"));
      formData.append("department", get("department"));
      formData.append("year", get("year"));
      formData.append("phone", get("phone"));
      formData.append("email", get("email"));
      formData.append("language", get("language"));
      formData.append("track", get("track"));
      formData.append("goals", get("goals"));
      formData.append("referralCode", get("referralCode").toUpperCase());

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData,
      });

      const summary = {
        name: get("name"),
        track: get("track"),
        language: get("language"),
        referralCode: get("referralCode").toUpperCase(),
      };
      setSent(summary);
      toast.success("⚡ Seat reserved, future Senpai!", {
        description: "Watch WhatsApp for your clan links. We never call — promise.",
      });
      form.reset();
      setReferralCode("");
      setErrors({});
      setTouched({});
    } catch {
      toast.error("Failed to submit admission form", {
        description: "Please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const fieldProps = (key: FieldKey) => ({
    id: `${formId}-${key}`,
    name: key,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${formId}-${key}-err` : undefined,
    onBlur: handleFieldBlur(key),
  });

  const Err = ({ k }: { k: FieldKey }) =>
    errors[k] ? (
      <p id={`${formId}-${k}-err`} className="mt-1.5 text-xs font-semibold text-destructive">
        ⚠ {errors[k]}
      </p>
    ) : null;

  return (
    <section id="join" className="relative mx-auto max-w-4xl scroll-mt-28 px-4 py-24">
      <div className="dot-overlay pointer-events-none absolute inset-0 opacity-35" />
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="glass relative rounded-3xl p-6 shadow-[var(--shadow-neon)] sm:p-10"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-accent uppercase">
              00 / CLAN ADMISSION
            </span>
            <h2 className="font-display mt-2 text-2xl font-black tracking-tight sm:text-4xl">
              Enroll in the <span className="neon-text">Upcoming Clan</span>
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Starts 5th of this month • ₹0 today • Pay only after 2 live demo classes.
            </p>
          </div>
          <div className="rounded-2xl border border-accent/30 bg-accent/10 px-4 py-2.5 text-right">
            <span className="block font-mono text-[10px] font-bold tracking-wider text-accent uppercase">
              Due Today
            </span>
            <span className="font-display text-xl font-black text-foreground">₹0</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 font-semibold text-foreground">
            <CalendarClock className="h-3.5 w-3.5 text-accent" /> Mon–Fri • 8 PM – 10 PM IST
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 font-semibold text-accent">
            <ShieldCheck className="h-3.5 w-3.5" /> Final Class: ATS Resume &amp; Interview Prep
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 font-semibold text-foreground">
            <Award className="h-3.5 w-3.5 text-accent" /> QR-Verified Completion Certificate
          </span>
        </div>

        {/* Invited by Squad Banner */}
        {squadInviter && (
          <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3 text-xs">
            <Users className="h-4 w-4 shrink-0 text-accent" />
            <span className="text-foreground">
              Joining via <span className="font-bold text-accent">{squadInviter}&apos;s squad invite</span>{" "}
              — your track is pre-selected below.
            </span>
          </div>
        )}

        {/* Selected Track Live Banner */}
        {selectedTrack && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3">
            <div>
              <span className="font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
                Selected Path
              </span>
              <p className="font-display text-sm font-black text-foreground">{selectedTrack}</p>
            </div>
            <span className="rounded-lg bg-background/70 px-3 py-1 font-mono text-xs font-bold text-accent">
              {isCohort ? "6-Month Flagship Clan" : "1 Month • ₹499 after 2 demos"}
            </span>
          </div>
        )}

        <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-7 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-1">
            <label
              htmlFor={`${formId}-name`}
              className="mb-2 block text-xs font-bold tracking-widest uppercase"
            >
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              {...fieldProps("name")}
              autoComplete="name"
              enterKeyHint="next"
              required
              onChange={(e) => handleFieldChange("name", e.target.value)}
              className={fieldBase}
              placeholder="Your name"
            />
            <Err k="name" />
          </div>

          <div>
            <label
              htmlFor={`${formId}-college`}
              className="mb-2 block text-xs font-bold tracking-widest uppercase"
            >
              College / University <span aria-hidden="true">*</span>
            </label>
            <input
              {...fieldProps("college")}
              autoComplete="organization"
              enterKeyHint="next"
              required
              onChange={(e) => handleFieldChange("college", e.target.value)}
              className={fieldBase}
              placeholder="Institute or Company"
            />
            <Err k="college" />
          </div>

          <div>
            <label
              htmlFor={`${formId}-department`}
              className="mb-2 block text-xs font-bold tracking-widest uppercase"
            >
              Department / Branch <span aria-hidden="true">*</span>
            </label>
            <input
              {...fieldProps("department")}
              enterKeyHint="next"
              required
              onChange={(e) => handleFieldChange("department", e.target.value)}
              className={fieldBase}
              placeholder="e.g. CSE, IT, ECE, Self-taught"
            />
            <Err k="department" />
          </div>

          <div>
            <label
              htmlFor={`${formId}-year`}
              className="mb-2 block text-xs font-bold tracking-widest uppercase"
            >
              Year of Study <span aria-hidden="true">*</span>
            </label>
            <select
              {...fieldProps("year")}
              defaultValue=""
              required
              onChange={(e) => handleFieldChange("year", e.target.value)}
              className={fieldBase}
            >
              <option value="" disabled>
                Select year
              </option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <Err k="year" />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={`${formId}-phone`}
              className="mb-2 block text-xs font-bold tracking-widest uppercase"
            >
              WhatsApp Mobile Number <span aria-hidden="true">*</span>
            </label>
            <input
              {...fieldProps("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              enterKeyHint="next"
              required
              onChange={(e) => handleFieldChange("phone", e.target.value)}
              className={fieldBase}
              placeholder="10-digit WhatsApp number"
            />
            <p className="mt-2 text-xs leading-relaxed text-accent">
              We NEVER make voice calls. You only receive a WhatsApp message with live demo links
              (opt out anytime with STOP).
            </p>
            <Err k="phone" />
          </div>

          <div>
            <label
              htmlFor={`${formId}-email`}
              className="mb-2 block text-xs font-bold tracking-widest uppercase"
            >
              Email Address (optional)
            </label>
            <input
              {...fieldProps("email")}
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              onChange={(e) => handleFieldChange("email", e.target.value)}
              className={fieldBase}
              placeholder="you@mail.com"
            />
            <Err k="email" />
          </div>

          <div>
            <label
              htmlFor={`${formId}-language`}
              className="mb-2 block text-xs font-bold tracking-widest uppercase"
            >
              Mode of Language <span aria-hidden="true">*</span>
            </label>
            <select
              {...fieldProps("language")}
              defaultValue=""
              required
              onChange={(e) => handleFieldChange("language", e.target.value)}
              className={fieldBase}
            >
              <option value="" disabled>
                Select language
              </option>
              {languages.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            <Err k="language" />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={`${formId}-track`}
              className="mb-2 block text-xs font-bold tracking-widest uppercase"
            >
              Select Cohort Track <span aria-hidden="true">*</span>
            </label>

            {/* Quick-pick chips for the newest / most popular tracks */}
            <div className="mb-2.5 flex flex-wrap gap-1.5" aria-label="Quick select popular tracks">
              {ONE_MONTH_TRACKS.map((t) => {
                const active = selectedTrack === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setSelectedTrack(t);
                      handleFieldChange("track", t);
                    }}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      active
                        ? "border-accent bg-accent/15 text-accent"
                        : "border-border/80 bg-secondary/40 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    }`}
                  >
                    {t.replace(" Mastery", "").replace(" Track", "")}
                  </button>
                );
              })}
            </div>

            <select
              {...fieldProps("track")}
              value={selectedTrack}
              required
              onChange={(e) => {
                setSelectedTrack(e.target.value);
                handleFieldChange("track", e.target.value);
              }}
              className={fieldBase}
            >
              <option value="" disabled>
                Choose your path
              </option>
              <optgroup label="1-Month Foundation & Niche Tracks (₹499)">
                {ONE_MONTH_TRACKS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Flagship 6-Month Live Clans">
                {COHORT_TRACKS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </optgroup>
              {selectedTrack && !ALL_TRACKS.includes(selectedTrack as (typeof ALL_TRACKS)[number]) && (
                <option value={selectedTrack}>{selectedTrack}</option>
              )}
            </select>
            <Err k="track" />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={`${formId}-referralCode`}
              className="mb-2 block text-xs font-bold tracking-widest uppercase"
            >
              Referral / Squad Code (optional)
            </label>
            <input
              id={`${formId}-referralCode`}
              name="referralCode"
              value={referralCode}
              onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
              autoCapitalize="characters"
              spellCheck={false}
              enterKeyHint="next"
              maxLength={32}
              className={`${fieldBase} font-mono tracking-wider uppercase`}
              placeholder="e.g. SENPAI10 or friend's code"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={`${formId}-goals`}
              className="mb-2 block text-xs font-bold tracking-widest uppercase"
            >
              Area of Interest / Future Career Goals
            </label>
            <textarea
              id={`${formId}-goals`}
              name="goals"
              rows={3}
              enterKeyHint="done"
              className={fieldBase}
              placeholder="What do you want to build in the next 30 days?"
            />
          </div>

          <div className="sm:col-span-2 rounded-xl border border-border/80 bg-secondary/40 p-3.5 text-xs text-muted-foreground">
            <span className="font-bold text-foreground">Honest Disclaimer:</span> We do NOT provide
            placement guarantees. We provide real engineer-led training, ATS-optimized resume building,
            and tech interview preparation to prepare you for industry roles.
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl neon-surface px-6 py-4 font-display text-sm font-black tracking-widest text-primary-foreground uppercase shadow-[var(--shadow-neon)] transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Enrolling In Clan...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Reserve My Seat (₹0 Today) →
              </>
            )}
          </button>
        </form>

        {sent && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 rounded-2xl border border-accent/40 bg-accent/10 p-5 text-center"
          >
            <CheckCircle2 className="mx-auto h-7 w-7 text-accent" />
            <p className="font-display mt-2 text-lg font-black tracking-wide text-accent">
              WELCOME TO THE CLAN, {sent.name.toUpperCase()}
            </p>
            <p className="mt-1 text-sm text-foreground">
              Path: <span className="font-bold">{sent.track}</span> ({sent.language})
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Your scroll has been received. Demo class links arrive on WhatsApp before the 5th.
            </p>

            {/* Bring Your Squad Viral Loop */}
            {(() => {
              const inviteUrl = buildSquadInviteUrl(sent.track, sent.name, sent.referralCode);
              const waText = encodeURIComponent(
                `I just reserved my seat for "${sent.track}" on StudySenpai (₹0 upfront, 2 free live demo classes Mon–Fri 8–10 PM). Join my clan batch here: ${inviteUrl}`,
              );
              return (
                <div className="mt-5 rounded-2xl border border-border/80 bg-background/70 p-4 text-left">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-accent" />
                    <span className="font-display text-xs font-black tracking-wide uppercase">
                      Bring Your Classmate / Squad
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Share this pre-filled link so your friend lands directly on your exact track:
                  </p>
                  <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                    <a
                      href={`https://wa.me/?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl neon-surface px-4 py-2.5 text-xs font-black tracking-wide text-primary-foreground shadow-[var(--shadow-neon)] transition-transform hover:scale-[1.01]"
                    >
                      <MessageCircle className="h-4 w-4" /> Invite Friend on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(inviteUrl);
                        toast.success("Squad invite link copied!");
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary/60 px-4 py-2.5 font-mono text-xs font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      <Copy className="h-3.5 w-3.5 text-accent" /> Copy Link
                    </button>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
