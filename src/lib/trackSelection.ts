import { useEffect, useState } from "react";

export const ONE_MONTH_TRACKS = [
  "Web Fundamentals ₹499",
  "React + Firebase ₹499",
  "Node + Express + Mongo ₹499",
  "Gen AI & RAG Track ₹499",
  "Advanced Blockchain Track ₹499",
  "Rust Language Mastery ₹499",
  "Networking & Kali Linux Mastery ₹499",
] as const;

export const COHORT_TRACKS = [
  "6-Month Full Stack MERN Clan",
  "6-Month Gen AI Full Stack Clan",
  "6-Month Web3 Full Stack Clan",
] as const;

export const ALL_TRACKS = [...ONE_MONTH_TRACKS, ...COHORT_TRACKS] as const;

export type TrackOption = (typeof ALL_TRACKS)[number];

export const TRACK_SLUG_MAP: Record<string, TrackOption> = {
  "web-fundamentals": "Web Fundamentals ₹499",
  "react-firebase": "React + Firebase ₹499",
  "node-express-mongo": "Node + Express + Mongo ₹499",
  "gen-ai-rag": "Gen AI & RAG Track ₹499",
  "generative-ai-autonomous-systems": "Gen AI & RAG Track ₹499",
  "blockchain-solidity": "Advanced Blockchain Track ₹499",
  "web3-blockchain-engineering": "Advanced Blockchain Track ₹499",
  "rust-language-mastery": "Rust Language Mastery ₹499",
  "networking-kali-linux": "Networking & Kali Linux Mastery ₹499",
  "mern-clan": "6-Month Full Stack MERN Clan",
  "genai-clan": "6-Month Gen AI Full Stack Clan",
  "web3-clan": "6-Month Web3 Full Stack Clan",
};

export function getSlugForTrack(track: string): string {
  const match = Object.entries(TRACK_SLUG_MAP).find(([, val]) => val === track);
  if (match) return match[0];
  return track.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function resolveTrackParam(param: string | null): string {
  if (!param) return "";
  const cleaned = param.trim();
  if (TRACK_SLUG_MAP[cleaned.toLowerCase()]) {
    return TRACK_SLUG_MAP[cleaned.toLowerCase()] ?? "";
  }
  const exact = ALL_TRACKS.find((t) => t.toLowerCase() === cleaned.toLowerCase());
  return exact ?? "";
}

export function buildSquadInviteUrl(track: string, squadName?: string, refCode?: string): string {
  const base = "https://studysenpai.sigmaix.io/";
  const params = new URLSearchParams();
  params.set("track", getSlugForTrack(track));
  if (squadName?.trim()) {
    params.set("squad", squadName.trim().split(/\s+/)[0] ?? squadName.trim());
  }
  if (refCode?.trim()) {
    params.set("ref", refCode.trim().toUpperCase());
  }
  return `${base}?${params.toString()}#join`;
}

const TRACK_EVENT = "studysenpai:select-track";
const SYLLABUS_EVENT = "studysenpai:open-syllabus";
let currentSelectedTrack: string = "";

export function scrollToSection(id: string) {
  if (typeof window === "undefined") return;
  if (window.location.pathname !== "/") {
    window.location.href = `/#${id}`;
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function selectTrackAndEnroll(track: string) {
  currentSelectedTrack = track;
  if (typeof window === "undefined") return;

  if (window.location.pathname !== "/") {
    const slug = getSlugForTrack(track);
    window.location.href = `/?track=${encodeURIComponent(slug)}#join`;
    return;
  }

  window.dispatchEvent(new CustomEvent<string>(TRACK_EVENT, { detail: track }));
  scrollToSection("join");
}

export function openCourseSyllabus(courseId: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<string>(SYLLABUS_EVENT, { detail: courseId }));
  }
}

export function useSyllabusModalId() {
  const [courseId, setCourseId] = useState<string | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail) setCourseId(custom.detail);
    };
    window.addEventListener(SYLLABUS_EVENT, onOpen);
    return () => window.removeEventListener(SYLLABUS_EVENT, onOpen);
  }, []);

  return [courseId, setCourseId] as const;
}

export function useSelectedTrack() {
  const [selectedTrack, setSelectedTrack] = useState<string>(currentSelectedTrack);
  const [squadInviter, setSquadInviter] = useState<string>("");
  const [initialReferralCode, setInitialReferralCode] = useState<string>("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const resolved = resolveTrackParam(params.get("track"));
    const squad = params.get("squad")?.trim() ?? "";
    const ref = (params.get("ref") ?? params.get("referral") ?? "").trim().toUpperCase();

    if (resolved) {
      currentSelectedTrack = resolved;
      setSelectedTrack(resolved);
    }
    if (squad) {
      setSquadInviter(squad);
    }
    if (ref) {
      setInitialReferralCode(ref);
    }
    if ((resolved || squad || ref) && window.location.hash === "#join") {
      setTimeout(() => {
        document.getElementById("join")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }

    const onSelect = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail) {
        setSelectedTrack(custom.detail);
      }
    };
    window.addEventListener(TRACK_EVENT, onSelect);
    return () => window.removeEventListener(TRACK_EVENT, onSelect);
  }, []);

  const updateTrack = (track: string) => {
    currentSelectedTrack = track;
    setSelectedTrack(track);
  };

  return [selectedTrack, updateTrack, squadInviter, initialReferralCode] as const;
}
