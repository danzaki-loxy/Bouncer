import { Link } from "expo-router";
import { ArrowLeft, ChevronRight } from "lucide-react-native";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import Animated, { FadeInDown, FadeOutUp, ReduceMotion, useReducedMotion } from "react-native-reanimated";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LogoMark } from "@/components/ui/logo-mark";
import { ScreenShell } from "@/components/ui/screen-shell";
import { bounceTheme } from "@/constants/theme";

const TIMING = {
  header: 80,
  card: 180,
} as const;

export default function LoginScreen() {
  const reduceMotion = useReducedMotion();
  const headerDelay = reduceMotion ? 0 : TIMING.header;
  const cardDelay = reduceMotion ? 0 : TIMING.card;

  return (
    <ScreenShell>
      <ScrollView
        bounces={false}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between pt-2">
          <Link href="/" asChild>
            <Pressable className="flex-row items-center gap-2 border border-border bg-card px-3 py-2" style={{ borderRadius: 1 }}>
              <ArrowLeft color={bounceTheme.colors.foreground} size={14} strokeWidth={2.3} />
              <Text className="font-body text-[12px] uppercase tracking-[0.18em] text-foreground">Back</Text>
            </Pressable>
          </Link>
          <LogoMark showWordmark={false} />
        </View>

        <View className="flex-1 justify-center py-10 gap-5">
          <Animated.View
            className="gap-3"
            entering={FadeInDown.duration(reduceMotion ? 0 : 220).delay(headerDelay).reduceMotion(ReduceMotion.System)}
            exiting={FadeOutUp.duration(reduceMotion ? 0 : 120).reduceMotion(ReduceMotion.System)}
          >
            <Text className="font-body text-[11px] uppercase tracking-[0.24em] text-primary">Login</Text>
            <Text className="max-w-[320px] font-heading text-[34px] leading-[38px] text-foreground">
              Return to the cleanest room in the app.
            </Text>
            <Text className="max-w-[320px] font-body text-[14px] leading-6 text-muted-foreground">
              This screen should feel quiet, precise, and premium. One path in. No noise. No visual clutter fighting the action.
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.duration(reduceMotion ? 0 : 220).delay(cardDelay).reduceMotion(ReduceMotion.System)}
            exiting={FadeOutUp.duration(reduceMotion ? 0 : 120).reduceMotion(ReduceMotion.System)}
          >
            <Card className="gap-6">
            <View className="gap-3">
              <Text className="font-brand text-[18px] uppercase tracking-[0.18em] text-foreground">Bounce access</Text>
              <Text className="font-body text-[14px] leading-6 text-muted-foreground">
                Sign in to watch live clips, return to replays, and keep your creator feed in motion.
              </Text>
            </View>

            <View className="gap-4">
              <Input
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                label="Email"
                placeholder="you@bounce.app"
              />
              <Input autoComplete="password" label="Password" placeholder="Enter your password" secureTextEntry />
            </View>

            <View className="gap-3">
              <Button
                label="Sign In"
                onPress={() => Alert.alert("UI Ready", "Login is styled and routed. Connect Supabase next.")}
              />
              <Link href="/signup" asChild>
                <Button
                  label="Create Account"
                  leftIcon={<ChevronRight color={bounceTheme.colors.foreground} size={14} strokeWidth={2.3} />}
                  textClassName="text-foreground"
                  variant="ghost"
                />
              </Link>
            </View>

            <View className="gap-3 border-t border-border pt-4">
              <View className="flex-row items-center justify-between">
                <Text className="font-body text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Why it feels better</Text>
                <Text className="font-mono text-[12px] text-primary">GF-05</Text>
              </View>
              <Text className="font-body text-[13px] leading-6 text-muted-foreground">
                Graphite Flame keeps the contrast high, corners sharp, and the orange limited to intent. Sora carries
                the display tension. Space Grotesk keeps the interface cleaner and cooler.
              </Text>
            </View>
            </Card>
          </Animated.View>
        </View>
      </ScrollView>
    </ScreenShell>
  );
}
