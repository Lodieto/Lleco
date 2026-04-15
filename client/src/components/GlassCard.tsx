import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  accentColor?: "turquoise" | "green" | "orange" | "none";
  hover?: boolean;
}

const accentBorderColors = {
  turquoise: "hover:border-lleco-turquoise/30",
  green: "hover:border-lleco-green/30",
  orange: "hover:border-lleco-orange/30",
  none: "hover:border-white/14",
};

const accentGlowColors = {
  turquoise: "hover:shadow-[0_12px_40px_rgba(125,211,192,0.08)]",
  green: "hover:shadow-[0_12px_40px_rgba(168,216,96,0.08)]",
  orange: "hover:shadow-[0_12px_40px_rgba(244,162,97,0.08)]",
  none: "hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]",
};

export default function GlassCard({
  children,
  className,
  accentColor = "none",
  hover = true,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-card p-6 md:p-8",
        hover && [
          accentBorderColors[accentColor],
          accentGlowColors[accentColor],
        ],
        className
      )}
    >
      {children}
    </div>
  );
}
