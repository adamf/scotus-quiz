import { Case, Answer, AmendmentResult, QuizResults, CaseResult, JusticeMatch } from "./types";
import { getAmendmentName } from "./amendments";

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function selectRandomCases(cases: Case[], count: number): Case[] {
  const shuffled = shuffleArray(cases);
  return shuffled.slice(0, count);
}

export function calculateResults(
  cases: Case[],
  answers: Answer[]
): QuizResults {
  const amendmentMap = new Map<
    string,
    {
      expandCount: number;
      limitCount: number;
      agreedWithCourt: number;
      totalCases: number;
    }
  >();

  const caseBreakdown: CaseResult[] = [];
  let totalAgreed = 0;

  for (const answer of answers) {
    const caseData = cases.find((c) => c.id === answer.caseId);
    if (!caseData) continue;

    const agreedWithCourt = answer.userChoice === caseData.actualWinner;
    if (agreedWithCourt) totalAgreed++;

    caseBreakdown.push({
      caseData,
      userChoice: answer.userChoice,
      agreedWithCourt,
    });

    // For each amendment in this case, calculate whether the user's choice
    // would expand or limit rights
    for (const amendment of caseData.amendments) {
      if (!amendmentMap.has(amendment)) {
        amendmentMap.set(amendment, {
          expandCount: 0,
          limitCount: 0,
          agreedWithCourt: 0,
          totalCases: 0,
        });
      }

      const stats = amendmentMap.get(amendment)!;
      stats.totalCases++;

      if (agreedWithCourt) {
        stats.agreedWithCourt++;
      }

      // Determine if the user's choice aligned with expanding or limiting rights
      // The case's amendmentStance tells us what the winning side represents
      // If the user chose the winner and the case expanded rights, user supported expansion
      // If the user chose the loser and the case expanded rights, user supported limitation
      const userChoseWinner = answer.userChoice === caseData.actualWinner;
      const caseExpandedRights = caseData.amendmentStance === "expand";

      if (
        (userChoseWinner && caseExpandedRights) ||
        (!userChoseWinner && !caseExpandedRights)
      ) {
        stats.expandCount++;
      } else {
        stats.limitCount++;
      }
    }
  }

  const amendments: AmendmentResult[] = Array.from(amendmentMap.entries())
    .map(([amendment, stats]) => ({
      amendment,
      amendmentName: getAmendmentName(amendment),
      ...stats,
    }))
    .sort((a, b) => b.totalCases - a.totalCases);

  // Calculate justice matches
  const justiceAgreements = new Map<string, { agreed: number; total: number }>();

  for (const answer of answers) {
    const caseData = cases.find((c) => c.id === answer.caseId);
    if (!caseData?.justiceVotes) continue;

    for (const [justice, vote] of Object.entries(caseData.justiceVotes)) {
      if (!justiceAgreements.has(justice)) {
        justiceAgreements.set(justice, { agreed: 0, total: 0 });
      }
      const stats = justiceAgreements.get(justice)!;
      stats.total++;
      if (vote === answer.userChoice) {
        stats.agreed++;
      }
    }
  }

  const justiceMatches: JusticeMatch[] = Array.from(justiceAgreements.entries())
    .map(([name, stats]) => ({
      name,
      agreementCount: stats.agreed,
      totalCases: stats.total,
      agreementPercent: stats.total > 0 ? (stats.agreed / stats.total) * 100 : 0,
    }))
    .filter((j) => j.totalCases >= 3) // Only include justices with enough data points
    .sort((a, b) => b.agreementPercent - a.agreementPercent);

  return {
    amendments,
    overallAgreement:
      answers.length > 0 ? (totalAgreed / answers.length) * 100 : 0,
    caseBreakdown,
    justiceMatches,
  };
}

const STORAGE_KEY = "scotus-quiz-state";

export interface StoredQuizState {
  currentQuestion: number;
  answers: Answer[];
  caseIds: string[];
  timestamp: number;
}

export function saveQuizState(
  currentQuestion: number,
  answers: Answer[],
  cases: Case[]
): void {
  if (typeof window === "undefined") return;

  const state: StoredQuizState = {
    currentQuestion,
    answers,
    caseIds: cases.map((c) => c.id),
    timestamp: Date.now(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadQuizState(): StoredQuizState | null {
  if (typeof window === "undefined") return null;

  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;

  try {
    const state = JSON.parse(stored) as StoredQuizState;

    // Expire after 24 hours
    if (Date.now() - state.timestamp > 24 * 60 * 60 * 1000) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return state;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function clearQuizState(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function restoreCasesFromIds(
  caseIds: string[],
  allCases: Case[]
): Case[] | null {
  const caseMap = new Map(allCases.map((c) => [c.id, c]));
  const restored: Case[] = [];

  for (const id of caseIds) {
    const caseData = caseMap.get(id);
    if (!caseData) return null; // If any case is missing, return null
    restored.push(caseData);
  }

  return restored;
}
