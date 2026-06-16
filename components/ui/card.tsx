import type { ReactNode } from "react";
import { View } from "react-native";

import { bounceTheme } from "@/constants/theme";
import { cn } from "@/lib/cn";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <View
      className={cn("border border-border bg-card/95 p-5", className)}
      style={{ borderRadius: bounceTheme.radius }}
    >
      {children}
    </View>
  );
}
