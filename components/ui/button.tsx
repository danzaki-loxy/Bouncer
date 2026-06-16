import type { ReactNode } from "react";
import { Pressable, Text, type PressableProps } from "react-native";

import { bounceTheme } from "@/constants/theme";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "outline" | "ghost";

type ButtonProps = PressableProps & {
  label: string;
  variant?: ButtonVariant;
  leftIcon?: ReactNode;
  className?: string;
  textClassName?: string;
};

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "border-primary bg-primary",
  outline: "border-primary",
  ghost: "border-border bg-transparent",
};

const textVariants: Record<ButtonVariant, string> = {
  primary: "text-primary-foreground",
  outline: "text-stone-100",
  ghost: "text-foreground",
};

export function Button({
  label,
  variant = "primary",
  leftIcon,
  className,
  textClassName,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      className={cn(
        "min-h-11 flex-row items-center justify-center gap-2 border px-4 py-3",
        buttonVariants[variant],
        disabled && "opacity-40",
        className,
      )}
      disabled={disabled}
      style={({ pressed }) => ({
        borderRadius: bounceTheme.radius,
        backgroundColor: variant === "outline" ? bounceTheme.colors.primarySoft : undefined,
        opacity: pressed ? 0.94 : 1,
        transform: [{ scale: pressed ? 0.992 : 1 }],
      })}
      {...props}
    >
      {leftIcon}
      <Text
        className={cn(
          "font-medium text-[14px] tracking-[0.12em] uppercase",
          textVariants[variant],
          textClassName,
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}
