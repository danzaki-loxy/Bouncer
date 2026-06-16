import type { ReactNode } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { bounceTheme } from "@/constants/theme";

type ScreenShellProps = {
  children: ReactNode;
};

export function ScreenShell({ children }: ScreenShellProps) {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="absolute right-6 top-12 h-24 w-24 border border-primary/20 bg-primary/5" style={{ borderRadius: bounceTheme.radius }} />
      <View className="absolute left-6 top-40 h-px w-24 bg-white/[0.06]" />
      <View className="absolute right-6 top-44 h-px w-20 bg-primary/30" />
      <View
        className="absolute inset-x-6 top-0 h-px"
        style={{ backgroundColor: bounceTheme.colors.border }}
      />
      <View
        className="absolute inset-x-6 bottom-0 h-px"
        style={{ backgroundColor: bounceTheme.colors.border }}
      />
      <View className="absolute inset-0">
        <View className="flex-1 bg-background/92" />
      </View>
      <View className="flex-1 px-6">{children}</View>
    </SafeAreaView>
  );
}
