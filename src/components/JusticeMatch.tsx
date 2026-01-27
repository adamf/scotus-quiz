import { JusticeMatch as JusticeMatchType } from "@/lib/types";
import { getJusticeFullName, justiceInfo } from "@/lib/justices";

interface JusticeMatchProps {
  matches: JusticeMatchType[];
  isFromUrl?: boolean;
}

export default function JusticeMatch({ matches, isFromUrl = false }: JusticeMatchProps) {
  if (matches.length === 0) {
    return null;
  }

  const topMatch = matches[0];
  const topJusticeInfo = justiceInfo[topMatch.name];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="mb-4 text-xl font-semibold text-slate-900 dark:text-white">
        {isFromUrl ? "Their" : "Your"} Closest Justice Match
      </h2>

      {/* Top Match */}
      <div className="mb-6 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 p-4 dark:from-blue-900/20 dark:to-indigo-900/20">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {isFromUrl ? "They vote" : "You vote"} most like
            </p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              {getJusticeFullName(topMatch.name)}
            </h3>
            {topJusticeInfo && (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {topJusticeInfo.years} · Appointed by {topJusticeInfo.appointedBy}
              </p>
            )}
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {Math.round(topMatch.agreementPercent)}%
            </div>
            <div className="text-sm text-slate-500 dark:text-slate-400">
              agreement
            </div>
          </div>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Based on {topMatch.totalCases} overlapping cases in {isFromUrl ? "their" : "your"} quiz
        </p>
      </div>

      {/* Other matches */}
      {matches.length > 1 && (
        <div>
          <h4 className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            Other Similar Justices
          </h4>
          <div className="space-y-2">
            {matches.slice(1, 6).map((match) => (
              <div
                key={match.name}
                className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-700/50"
              >
                <div>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {getJusticeFullName(match.name)}
                  </span>
                  <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">
                    ({match.totalCases} cases)
                  </span>
                </div>
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {Math.round(match.agreementPercent)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
        Justice matching is based on how {isFromUrl ? "they" : "you"} voted compared to actual justice votes
        on cases in the quiz. More data points = more reliable matches.
      </p>
    </div>
  );
}
