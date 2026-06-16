import { forwardRef } from "react";
import { Text, TextInput, View, type TextInputProps } from "react-native";

import { bounceTheme } from "@/constants/theme";
import { cn } from "@/lib/cn";

type InputProps = TextInputProps & {
  label: string;
  helperText?: string;
  className?: string;
};

export const Input = forwardRef<TextInput, InputProps>(function Input(
  { label, helperText, className, ...props },
  ref,
) {
  return (
    <View className="gap-2">
      <Text className="font-medium text-[12px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </Text>
      <TextInput
        ref={ref}
        className={cn("min-h-12 border border-border bg-input px-4 text-[15px] text-foreground", className)}
        placeholderTextColor={bounceTheme.colors.mutedForeground}
        selectionColor={bounceTheme.colors.primary}
        style={{ borderRadius: bounceTheme.radius }}
        {...props}
      />
      {helperText ? <Text className="text-[12px] text-muted-foreground">{helperText}</Text> : null}
    </View>
  );
});
