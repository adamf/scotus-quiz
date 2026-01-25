export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-6 dark:border-slate-700">
      <div className="mx-auto max-w-4xl px-4 text-center">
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
      </div>
    </footer>
  );
}
