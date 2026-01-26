"use client";

import { Case } from "@/lib/types";
import { getAmendmentName } from "@/lib/amendments";

interface AnswerFeedbackProps {
  caseData: Case;
  userChoice: "petitioner" | "respondent";
  onContinue: () => void;
}

export default function AnswerFeedback({
  caseData,
  userChoice,
  onContinue,
}: AnswerFeedbackProps) {
  const agreedWithCourt = userChoice === caseData.actualWinner;
  const winnerName =
    caseData.actualWinner === "petitioner"
      ? caseData.petitioner.name
      : caseData.respondent.name;

  const userSidedWith =
    userChoice === "petitioner"
      ? caseData.petitioner.name
      : caseData.respondent.name;

  const amendmentNames = caseData.amendments
    .map((a) => getAmendmentName(a))
    .join(", ");

  return (
    <div className="w-full max-w-4xl">
      <div className="mb-6 text-center">
        <h2 className="mb-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          {caseData.name}
        </h2>
        <p className="text-lg text-slate-500 dark:text-slate-400">
          {caseData.year}
        </p>
      </div>

      <div
        className={`mb-6 rounded-lg border-2 p-6 text-center ${
          agreedWithCourt
            ? "border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-900/30"
            : "border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-900/30"
        }`}
      >
        <div className="mb-2 text-4xl">{agreedWithCourt ? "✓" : "✗"}</div>
        <h3
          className={`mb-2 text-xl font-bold ${
            agreedWithCourt
              ? "text-emerald-800 dark:text-emerald-200"
              : "text-amber-800 dark:text-amber-200"
          }`}
        >
          {agreedWithCourt
            ? "You agreed with the Court!"
            : "You disagreed with the Court"}
        </h3>
        <p
          className={`${
            agreedWithCourt
              ? "text-emerald-700 dark:text-emerald-300"
              : "text-amber-700 dark:text-amber-300"
          }`}
        >
          You sided with <strong>{userSidedWith}</strong>.
          {!agreedWithCourt && (
            <>
              {" "}
              The Court ruled for <strong>{winnerName}</strong>.
            </>
          )}
        </p>
      </div>

      <div className="mb-6 rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
        <h3 className="mb-3 font-semibold text-slate-700 dark:text-slate-300">
          About this case:
        </h3>
        <p className="mb-4 leading-relaxed text-slate-600 dark:text-slate-400">
          {caseData.summary}
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-300">
            {amendmentNames}
          </span>
          <span
            className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
              caseData.amendmentStance === "expand"
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
                : "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300"
            }`}
          >
            {caseData.amendmentStance === "expand"
              ? "Expanded rights"
              : "Limited rights"}
          </span>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={onContinue}
          className="inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-8 text-lg font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
