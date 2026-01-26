import { CaseResult } from "@/lib/types";
import { getAmendmentName } from "@/lib/amendments";

interface CaseBreakdownProps {
  cases: CaseResult[];
}

export default function CaseBreakdown({ cases }: CaseBreakdownProps) {
  return (
    <div className="space-y-4">
      {cases.map((result, index) => {
        const userSide =
          result.userChoice === "petitioner"
            ? result.caseData.petitioner.name
            : result.caseData.respondent.name;
        const courtSide =
          result.caseData.actualWinner === "petitioner"
            ? result.caseData.petitioner.name
            : result.caseData.respondent.name;

        return (
          <div
            key={result.caseData.id}
            className={`rounded-lg border p-4 ${
              result.agreedWithCourt
                ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950"
                : "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950"
            }`}
          >
            <div className="mb-2 flex items-start justify-between">
              <div>
                <span className="mr-2 text-sm text-slate-500 dark:text-slate-400">
                  #{index + 1}
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {result.caseData.name}
                </span>
                <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">
                  ({result.caseData.year})
                </span>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  result.agreedWithCourt
                    ? "bg-emerald-200 text-emerald-800 dark:bg-emerald-800 dark:text-emerald-200"
                    : "bg-red-200 text-red-800 dark:bg-red-800 dark:text-red-200"
                }`}
              >
                {result.agreedWithCourt ? "Agreed" : "Disagreed"}
              </span>
            </div>

            <p className="mb-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {result.caseData.summary}
            </p>

            <div className="mb-2 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <span className="text-slate-600 dark:text-slate-400">
                  Your choice:{" "}
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {userSide}
                </span>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">
                  Court ruled for:{" "}
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {courtSide}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {result.caseData.amendments.map((amendment) => (
                <span
                  key={amendment}
                  className="rounded-full bg-slate-200 px-2 py-1 text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                >
                  {getAmendmentName(amendment)}
                </span>
              ))}
              {result.caseData.amendments.length > 0 && (
                <span
                  className={`rounded-full px-2 py-1 text-xs ${
                    result.caseData.amendmentStance === "expand"
                      ? "bg-emerald-200 text-emerald-700 dark:bg-emerald-800 dark:text-emerald-300"
                      : "bg-amber-200 text-amber-700 dark:bg-amber-800 dark:text-amber-300"
                  }`}
                >
                  Court{" "}
                  {result.caseData.amendmentStance === "expand"
                    ? "expanded"
                    : "limited"}{" "}
                  rights
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
