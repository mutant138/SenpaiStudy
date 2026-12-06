export interface VerifiedCertificate {
  certId: string;
  studentName: string;
  trackTitle: string;
  cohortType: "1-Month Foundation Track" | "6-Month Flagship Clan";
  issuedDate: string;
  capstoneTitle: string;
  capstoneRepo?: string;
  reviewedBy: string;
  chainNetwork: string;
  txHash: string;
  isSamplePreview?: boolean;
}

/**
 * Git-backed zero-backend certificate registry.
 * Append newly issued graduate records here (or fetch from a public Apps Script JSON endpoint)
 * so every QR code on studysenpai.sigmaix.io/verify/<certId> resolves publicly.
 */
export const VERIFIED_CERTIFICATES: VerifiedCertificate[] = [
  {
    certId: "SS-DEMO-2026-001",
    studentName: "Sample Graduate (Preview)",
    trackTitle: "Phase 6 — Rust Language Mastery",
    cohortType: "1-Month Foundation Track",
    issuedDate: "2026-12-05",
    capstoneTitle: "Concurrent Axum Telemetry Microservice + Native CLI",
    reviewedBy: "Light (Chief Architect • StudySenpai)",
    chainNetwork: "Ethereum Sepolia (Demo Anchor)",
    txHash: "0x71c9a4f8b20e4d9c1f6e33a8b51c9024a1e8f9a4",
    isSamplePreview: true,
  },
];

export function findCertificateById(certId: string): VerifiedCertificate | undefined {
  const normalized = certId.trim().toUpperCase();
  return VERIFIED_CERTIFICATES.find((c) => c.certId.toUpperCase() === normalized);
}
