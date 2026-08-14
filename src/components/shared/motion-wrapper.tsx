import React from "react";
import { cn } from "@/lib/utils";

interface MotionWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  delay?: number;
  duration?: number;
}

function animationStyle(delay?: number, duration?: number) {
  return {
    animationDelay: delay !== undefined ? `${delay}s` : undefined,
    animationDuration: duration !== undefined ? `${duration}s` : undefined,
  };
}

export function FadeIn({
  children,
  className,
  delay,
  duration,
  ...props
}: MotionWrapperProps) {
  return (
    <div
      className={cn("animate-fade-in", className)}
      style={animationStyle(delay, duration)}
      {...props}
    >
      {children}
    </div>
  );
}

export function SlideUp({
  children,
  className,
  delay,
  duration,
  ...props
}: MotionWrapperProps) {
  return (
    <div
      className={cn("animate-fade-in-up", className)}
      style={animationStyle(delay, duration)}
      {...props}
    >
      {children}
    </div>
  );
}

export function ScaleIn({
  children,
  className,
  delay,
  duration,
  ...props
}: MotionWrapperProps) {
  return (
    <div
      className={cn("animate-fade-in-scale", className)}
      style={animationStyle(delay, duration)}
      {...props}
    >
      {children}
    </div>
  );
}

export function StaggerContainer({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("stagger-children", className)} {...props}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export function HoverGlow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "transition-transform duration-200 hover:-translate-y-0.5",
        className
      )}
    >
      {children}
    </div>
  );
}