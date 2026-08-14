import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center p-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mb-6 ring-8 ring-indigo-500/5">
        <FileQuestion className="h-8 w-8" />
      </div>
      <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
        Error 404
      </span>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-muted-foreground max-w-sm">
        Sorry, the page you are looking for doesn’t exist or has been relocated.
      </p>
      <div className="mt-8 flex items-center gap-3">
        <Button asChild variant="gradient" className="gap-2">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
