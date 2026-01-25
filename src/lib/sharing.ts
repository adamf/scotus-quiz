import { Answer, Case } from "./types";

/**
 * Creates a short hash from a case ID for compact URL encoding.
 * Uses a simple but deterministic hash that produces 4-char codes.
 */
function shortHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash + char) | 0;
  }
  // Convert to base36 and take last 4 chars for compactness
  const base36 = Math.abs(hash).toString(36);
  return base36.slice(-4).padStart(4, "0");
}

/**
 * Encodes quiz answers into a compact URL-safe string.
 * Format: shortHash1:p,shortHash2:r,... (base64 encoded)
 *
 * This approach:
 * - Is stable across case additions/reordering (uses IDs, not indices)
 * - Produces URLs around 150-200 chars for 20 questions
 * - Is deterministic (same answers = same URL)
 */
export function encodeAnswers(answers: Answer[]): string {
  const encoded = answers
    .map((a) => `${shortHash(a.caseId)}:${a.userChoice === "petitioner" ? "p" : "r"}`)
    .join(",");

  // Base64 encode for URL safety
  if (typeof window !== "undefined") {
    return btoa(encoded);
  }
  return Buffer.from(encoded).toString("base64");
}

/**
 * Decodes a URL string back into quiz answers.
 * Returns null if the string is invalid.
 */
export function decodeAnswers(
  encoded: string,
  allCases: Case[]
): Answer[] | null {
  try {
    // Base64 decode
    let decoded: string;
    if (typeof window !== "undefined") {
      decoded = atob(encoded);
    } else {
      decoded = Buffer.from(encoded, "base64").toString("utf-8");
    }

    // Build a map of short hashes to case IDs
    const hashToCaseId = new Map<string, string>();
    for (const c of allCases) {
      hashToCaseId.set(shortHash(c.id), c.id);
    }

    // Parse the encoded string
    const parts = decoded.split(",");
    const answers: Answer[] = [];

    for (const part of parts) {
      const [hash, choice] = part.split(":");
      if (!hash || !choice) return null;

      const caseId = hashToCaseId.get(hash);
      if (!caseId) return null; // Unknown case hash

      answers.push({
        caseId,
        userChoice: choice === "p" ? "petitioner" : "respondent",
      });
    }

    return answers;
  } catch {
    return null;
  }
}

/**
 * Generates a shareable URL for quiz results.
 */
export function generateShareUrl(answers: Answer[]): string {
  const encoded = encodeAnswers(answers);
  if (typeof window !== "undefined") {
    return `${window.location.origin}/results?r=${encoded}`;
  }
  return `/results?r=${encoded}`;
}

/**
 * Generates share text for social media.
 */
export function generateShareText(
  agreementPercent: number,
  expandCount: number,
  limitCount: number
): string {
  const total = expandCount + limitCount;
  const expandPercent = total > 0 ? Math.round((expandCount / total) * 100) : 50;

  return `I agreed with the Supreme Court ${Math.round(agreementPercent)}% of the time! I sided with expanding rights ${expandPercent}% of the time. Take the quiz to see how you compare!`;
}

/**
 * Social media share URLs
 */
export function getTwitterShareUrl(text: string, url: string): string {
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
}

export function getFacebookShareUrl(url: string): string {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
}

export function getLinkedInShareUrl(url: string): string {
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
}

export function getEmailShareUrl(subject: string, body: string, url: string): string {
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body + "\n\n" + url)}`;
}
