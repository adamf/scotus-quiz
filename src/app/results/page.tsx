"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Case, Answer, QuizResults } from "@/lib/types";
import { calculateResults } from "@/lib/quiz";
import AmendmentChart from "@/components/AmendmentChart";
import CaseBreakdown from "@/components/CaseBreakdown";

interface StoredResults {
  cases: Case[];
  answers: Answer[];
}

function getStoredResults(): StoredResults | null {
  if (typeof window === "undefined") return null;

  const stored = sessionStorage.getItem("quiz-results");
  if (!stored) return null;

  try {
    return JSON.parse(stored) as StoredResults;
  } catch {
    return null;
  }
}

export default function ResultsPage() {
  const router = useRouter();
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [storedData] = useState<StoredResults | null>(getStoredResults);

  useEffect(() => {
    if (!storedData) {
      router.push("/");
    }
  }, [storedData, router]);

  const results: QuizResults | null = useMemo(() => {
    if (!storedData) return null;
    return calculateResults(storedData.cases, storedData.answers);
  }, [storedData]);

  if (!results) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="text-lg text-slate-600 dark:text-slate-400">
          Calculating results...
        </div>
      </div>
    );
  }

  const totalExpand = results.amendments.reduce(
    (sum, a) => sum + a.expandCount,
    0
  );
  const totalLimit = results.amendments.reduce(
    (sum, a) => sum + a.limitCount,
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 dark:bg-slate-900">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Your Results
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Here&apos;s how your judicial philosophy compares to the Supreme
            Court
          </p>
        </div>

        {/* Overall Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-1 text-3xl font-bold text-blue-600 dark:text-blue-400">
              {Math.round(results.overallAgreement)}%
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              Agreement with Court
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-1 text-3xl font-bold text-emerald-600 dark:text-emerald-400">
              {totalExpand}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              Times for Expanding Rights
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-1 text-3xl font-bold text-amber-600 dark:text-amber-400">
              {totalLimit}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              Times for Limiting Rights
            </div>
          </div>
        </div>

        {/* Amendment Breakdown */}
        <div className="mb-8">
          <h2 className="mb-4 text-xl font-semibold text-slate-900 dark:text-white">
            Amendment Breakdown
          </h2>
          <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
            For each constitutional amendment, see how often you sided with
            expanding or limiting rights, and how often you agreed with the
            actual Court decisions.
          </p>
          <AmendmentChart amendments={results.amendments} />
        </div>

        {/* Case-by-Case Breakdown */}
        <div className="mb-8">
          <button
            onClick={() => setShowBreakdown(!showBreakdown)}
            className="mb-4 flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-left font-medium text-slate-900 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
          >
            <span>Case-by-Case Breakdown</span>
            <span className="text-slate-500">{showBreakdown ? "−" : "+"}</span>
          </button>

          {showBreakdown && <CaseBreakdown cases={results.caseBreakdown} />}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/quiz"
            className="rounded-lg bg-blue-600 px-8 py-3 text-center font-medium text-white transition-colors hover:bg-blue-700"
          >
            Take Quiz Again
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-slate-300 px-8 py-3 text-center font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Back to Home
          </Link>
        </div>

        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          Note: Constitutional law is complex. These cases have been simplified
          for educational purposes. The Court&apos;s actual reasoning often
          involved nuances not captured here.
        </p>
      </div>
    </div>
  );
}
