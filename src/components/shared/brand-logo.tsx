import Link from "next/link";
import { BrainCircuit } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BrandLogoProps {
  className?: string;
  showTagline?: boolean;
  href?: string;
  onClick?: () => void;
}

export function BrandLogo({
  className,
  showTagline = false,
  href = "/",
  onClick,
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02]",
        className
      )}
    >
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#7C3AED] via-[#4F46E5] to-[#06B6D4] text-white shadow-md shadow-primary/25 ring-1 ring-white/20">
        <BrainCircuit className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
      </div>
      <div className="flex flex-col text-left">
        <span className="font-bold tracking-tight text-lg text-foreground flex items-center gap-1">
          Insight<span className="text-primary font-extrabold">IQ</span>
        </span>
        {showTagline && (
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
            AI Platform
          </span>
        )}
      </div>
    </Link>
  );
}
