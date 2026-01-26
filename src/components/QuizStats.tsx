import { Case, Answer } from "@/lib/types";

interface QuizStatsProps {
  cases: Case[];
  answers: Answer[];
}

export default function QuizStats({ cases, answers }: QuizStatsProps) {
  if (answers.length === 0) {
    return null;
  }

  const agreedCount = answers.reduce((count, answer) => {
    const caseData = cases.find((c) => c.id === answer.caseId);
    if (caseData && answer.userChoice === caseData.actualWinner) {
      return count + 1;
    }
    return count;
  }, 0);

  const disagreedCount = answers.length - agreedCount;
  const agreementPercent = Math.round((agreedCount / answers.length) * 100);

  return (
    <div className="flex items-center justify-center gap-6 rounded-lg border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
      <div className="text-center">
        <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
          {agreedCount}
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Agreed
        </div>
      </div>
      <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
      <div className="text-center">
        <div className="text-lg font-bold text-amber-600 dark:text-amber-400">
          {disagreedCount}
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Disagreed
        </div>
      </div>
      <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
      <div className="text-center">
        <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
          {agreementPercent}%
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Agreement
        </div>
      </div>
    </div>
  );
}
