import { Case } from "@/lib/types";
import { useMemo } from "react";

interface CaseCardProps {
  caseData: Case;
  onChoose: (choice: "petitioner" | "respondent") => void;
  showCaseDetails?: boolean;
}

export default function CaseCard({ caseData, onChoose, showCaseDetails = false }: CaseCardProps) {
  // Randomize which side appears on the left vs right to avoid bias
  const showPetitionerFirst = useMemo(
    () => Math.random() > 0.5,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [caseData.id]
  );

  const sideA = showPetitionerFirst ? caseData.petitioner : caseData.respondent;
  const sideB = showPetitionerFirst ? caseData.respondent : caseData.petitioner;
  const choiceA: "petitioner" | "respondent" = showPetitionerFirst
    ? "petitioner"
    : "respondent";
  const choiceB: "petitioner" | "respondent" = showPetitionerFirst
    ? "respondent"
    : "petitioner";

  return (
    <div className="w-full max-w-4xl">
      {showCaseDetails ? (
        <div className="mb-6 text-center">
          <h2 className="mb-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            {caseData.name}
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400">
            {caseData.year}
          </p>
        </div>
      ) : (
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            The Case
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Case name revealed after you decide
          </p>
        </div>
      )}

      <div className="mb-8 rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
        <h3 className="mb-3 font-semibold text-slate-700 dark:text-slate-300">
          The Dispute:
        </h3>
        <p className="leading-relaxed text-slate-600 dark:text-slate-400">
          {caseData.summary}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col rounded-lg border-2 border-slate-200 bg-white p-6 transition-colors hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-600">
          <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
            {sideA.name}
          </h3>
          <p className="mb-6 flex-grow leading-relaxed text-slate-600 dark:text-slate-400">
            {sideA.argument}
          </p>
          <button
            onClick={() => onChoose(choiceA)}
            className="mt-auto w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            Side with {sideA.name.split(" ")[0]}
          </button>
        </div>

        <div className="flex flex-col rounded-lg border-2 border-slate-200 bg-white p-6 transition-colors hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-600">
          <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
            {sideB.name}
          </h3>
          <p className="mb-6 flex-grow leading-relaxed text-slate-600 dark:text-slate-400">
            {sideB.argument}
          </p>
          <button
            onClick={() => onChoose(choiceB)}
            className="mt-auto w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            Side with {sideB.name.split(" ")[0]}
          </button>
        </div>
      </div>
    </div>
  );
}
