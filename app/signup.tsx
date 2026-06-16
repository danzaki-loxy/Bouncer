import { Link } from "expo-router";
import { ArrowLeft, UserPlus } from "lucide-react-native";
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

export default function SignupScreen() {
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
          <Link href="/login" asChild>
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
            <Text className="font-body text-[11px] uppercase tracking-[0.24em] text-primary">Signup</Text>
            <Text className="max-w-[320px] font-heading text-[34px] leading-[38px] text-foreground">
              Build a profile that belongs in the room.
            </Text>
            <Text className="max-w-[320px] font-body text-[14px] leading-6 text-muted-foreground">
              New users should feel the product taste here. The account entry is part of the brand, not a separate utility page.
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.duration(reduceMotion ? 0 : 220).delay(cardDelay).reduceMotion(ReduceMotion.System)}
            exiting={FadeOutUp.duration(reduceMotion ? 0 : 120).reduceMotion(ReduceMotion.System)}
          >
            <Card className="gap-6">
            <View className="gap-3">
              <Text className="font-brand text-[18px] uppercase tracking-[0.18em] text-foreground">Create account</Text>
              <Text className="font-body text-[14px] leading-6 text-muted-foreground">
                Reserve your identity, follow creators, and prepare to stream premium short-form clips.
              </Text>
            </View>

            <View className="gap-4">
              <Input autoComplete="username-new" label="Username" placeholder="@yourhandle" />
              <Input autoCapitalize="none" autoComplete="email" keyboardType="email-address" label="Email" placeholder="you@bounce.app" />
              <Input autoComplete="new-password" helperText="Use at least 8 characters." label="Password" placeholder="Create a password" secureTextEntry />
            </View>

            <View className="gap-3">
              <Button
                label="Create Account"
                leftIcon={<UserPlus color="#FFF7F0" size={14} strokeWidth={2.3} />}
                onPress={() => Alert.alert("UI Ready", "Signup is styled and routed. Add Supabase auth when you are ready.")}
              />
              <Link href="/login" asChild>
                <Button label="I Already Have An Account" textClassName="text-foreground" variant="outline" />
              </Link>
            </View>

            <View className="gap-3 border-t border-border pt-4">
              <Text className="font-body text-[11px] uppercase tracking-[0.2em] text-muted-foreground">What gets carried forward</Text>
              <View className="flex-row flex-wrap gap-2">
                <View className="border border-border bg-background px-3 py-2" style={{ borderRadius: 1 }}>
                  <Text className="font-body text-[12px] uppercase tracking-[0.16em] text-foreground">Sharp corners</Text>
                </View>
                <View className="border border-border bg-background px-3 py-2" style={{ borderRadius: 1 }}>
                  <Text className="font-body text-[12px] uppercase tracking-[0.16em] text-foreground">Controlled orange</Text>
                </View>
                <View className="border border-border bg-background px-3 py-2" style={{ borderRadius: 1 }}>
                  <Text className="font-body text-[12px] uppercase tracking-[0.16em] text-foreground">Future type</Text>
                </View>
              </View>
            </View>
            </Card>
          </Animated.View>
        </View>
      </ScrollView>
    </ScreenShell>
  );
}
