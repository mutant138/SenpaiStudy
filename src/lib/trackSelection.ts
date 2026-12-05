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
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<string>(TRACK_EVENT, { detail: track }));
    scrollToSection("join");
  }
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

  useEffect(() => {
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

  return [selectedTrack, updateTrack] as const;
}
