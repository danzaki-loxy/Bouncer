import { Play } from "lucide-react-native";
import { Text, View } from "react-native";

import { bounceTheme } from "@/constants/theme";

type LogoMarkProps = {
  showWordmark?: boolean;
};

export function LogoMark({ showWordmark = true }: LogoMarkProps) {
  return (
    <View className="flex-row items-center gap-3">
      <View
        style={{
          borderRadius: bounceTheme.radius,
          height: 32,
          width: 32,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: bounceTheme.colors.primary,
        }}
      >
        <Play color={bounceTheme.colors.primaryForeground} fill={bounceTheme.colors.primaryForeground} size={14} strokeWidth={2.4} />
      </View>
      {showWordmark ? (
        <View>
          <Text className="font-brand text-[20px] uppercase tracking-[0.18em] text-foreground">Bounce</Text>
          <Text className="mt-1 font-body text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            V1n3tech
          </Text>
        </View>
      ) : null}
    </View>
  );
}
