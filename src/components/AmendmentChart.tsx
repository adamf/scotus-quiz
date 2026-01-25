import { AmendmentResult } from "@/lib/types";

interface AmendmentChartProps {
  amendments: AmendmentResult[];
}

export default function AmendmentChart({ amendments }: AmendmentChartProps) {
  if (amendments.length === 0) {
    return (
      <p className="text-slate-500 dark:text-slate-400">
        No amendment data available.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {amendments.map((result) => {
        const total = result.expandCount + result.limitCount;
        const expandPercent = total > 0 ? (result.expandCount / total) * 100 : 0;
        const limitPercent = total > 0 ? (result.limitCount / total) * 100 : 0;
        const agreementPercent =
          result.totalCases > 0
            ? (result.agreedWithCourt / result.totalCases) * 100
            : 0;

        return (
          <div
            key={result.amendment}
            className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="mb-3 flex items-start justify-between">
              <h3 className="font-semibold text-slate-900 dark:text-white">
                {result.amendmentName}
              </h3>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {result.totalCases} case{result.totalCases !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="mb-3">
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-emerald-600 dark:text-emerald-400">
                  Expand Rights ({result.expandCount})
                </span>
                <span className="text-amber-600 dark:text-amber-400">
                  Limit Rights ({result.limitCount})
                </span>
              </div>
              <div className="flex h-4 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                {expandPercent > 0 && (
                  <div
                    className="bg-emerald-500 transition-all duration-300"
                    style={{ width: `${expandPercent}%` }}
                  />
                )}
                {limitPercent > 0 && (
                  <div
                    className="bg-amber-500 transition-all duration-300"
                    style={{ width: `${limitPercent}%` }}
                  />
                )}
              </div>
            </div>

            <div className="text-sm text-slate-600 dark:text-slate-400">
              Agreed with Court: {result.agreedWithCourt}/{result.totalCases} (
              {Math.round(agreementPercent)}%)
            </div>
          </div>
        );
      })}
    </div>
  );
}
