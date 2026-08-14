import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center space-y-4 p-8">
      <div className="flex items-center space-x-2">
        <div className="h-4 w-4 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
        <div className="h-4 w-4 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
        <div className="h-4 w-4 rounded-full bg-primary animate-bounce" />
      </div>
      <div className="w-48 space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3 mx-auto" />
      </div>
    </div>
  );
}
