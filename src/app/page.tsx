import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 dark:bg-slate-900">
      <main className="max-w-2xl text-center">
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Supreme Court Quiz
        </h1>

        <p className="mb-4 text-xl text-slate-600 dark:text-slate-300">
          How would <em>you</em> have decided?
        </p>

        <p className="mb-8 text-lg leading-relaxed text-slate-500 dark:text-slate-400">
          You&apos;ll be presented with 20 landmark Supreme Court cases from the
          past 100+ years. Read the arguments from both sides and decide which
          party you think should win &mdash; without knowing how the Court
          actually ruled.
        </p>

        <div className="mb-8 rounded-lg border border-slate-200 bg-white p-6 text-left dark:border-slate-700 dark:bg-slate-800">
          <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">
            How it works:
          </h2>
          <ol className="list-inside list-decimal space-y-2 text-slate-600 dark:text-slate-300">
            <li>Read the case summary and both parties&apos; arguments</li>
            <li>Choose which side you believe should win</li>
            <li>After 20 cases, see your results</li>
            <li>
              Discover which constitutional amendments align with your values
            </li>
          </ol>
        </div>

        <Link
          href="/quiz"
          className="inline-flex h-14 items-center justify-center rounded-full bg-slate-900 px-10 text-lg font-medium text-white transition-colors hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
        >
          Start the Quiz
        </Link>

        <p className="mt-8 text-sm text-slate-400 dark:text-slate-500">
          Cases are randomly selected from a pool of 100+ landmark decisions
        </p>

        <footer className="mt-12 border-t border-slate-200 pt-6 dark:border-slate-700">
          <p className="text-sm text-slate-400 dark:text-slate-500">
            © 2025 Adam Fletcher
          </p>
          <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
            Got feedback?{" "}
            <a
              href="https://twitter.com/WriteAheadLog"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
            >
              @WriteAheadLog
            </a>{" "}
            on Twitter
          </p>
        </footer>
      </main>
    </div>
  );
}
