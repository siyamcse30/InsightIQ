import { toast } from "sonner";
import { Sparkles } from "lucide-react";

/**
 * Type-safe toast helper for InsightIQ design system.
 */
export const showToast = {
  success: (title: string, description?: string) => {
    toast.success(title, {
      description,
      duration: 4000,
    });
  },
  error: (title: string, description?: string) => {
    toast.error(title, {
      description,
      duration: 5000,
    });
  },
  info: (title: string, description?: string) => {
    toast.info(title, {
      description,
      duration: 4000,
    });
  },
  ai: (title: string, description?: string) => {
    toast(title, {
      description,
      icon: <Sparkles className="h-4 w-4" />,
      duration: 4500,
      className: "border-primary/40 bg-card text-foreground",
    });
  },
};
