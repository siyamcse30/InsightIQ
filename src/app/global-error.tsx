"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-slate-50 p-6">
        <div className="text-center space-y-4 max-w-md">
          <h2 className="text-2xl font-bold">Critical Application Error</h2>
          <p className="text-sm text-slate-400">
            A critical system error occurred. We have logged this incident.
          </p>
          <button
            onClick={() => reset()}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
