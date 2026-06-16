import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import { Link } from "expo-router";
import { House, Library, Play, Radio, Sparkles, UserRound, Wallet } from "lucide-react-native";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import Animated, {
  FadeInDown,
  FadeOutUp,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { Card } from "@/components/ui/card";
import { LogoMark } from "@/components/ui/logo-mark";
import { ScreenShell } from "@/components/ui/screen-shell";
import { bounceTheme } from "@/constants/theme";

type HomeFragmentKey = "home" | "library" | "wallet" | "profile";

type FragmentStat = {
  hint: string;
  label: string;
  value: string;
};

type HomeFragment = {
  body: string;
  chips: string[];
  footerBody: string;
  footerLabel: string;
  footerTitle: string;
  key: HomeFragmentKey;
  kicker: string;
  label: string;
  panelBody: string;
  panelLabel: string;
  panelMetricHint: string;
  panelMetricLabel: string;
  panelMetricValue: string;
  panelTitle: string;
  signalLabel: string;
  signalValue: string;
  signalWidth: `${number}%`;
  stats: FragmentStat[];
  title: string;
};

const TAB_ORDER: HomeFragmentKey[] = ["home", "library", "wallet", "profile"];

const HOME_FRAGMENTS: HomeFragment[] = [
  {
    key: "home",
    label: "Home",
    kicker: "Consumer / Social",
    title: "Short clips. Cold surfaces. Faster entry.",
    body:
      "Bounce stays dark, edited, and precise. The landing frame should feel like a premium control surface for live sessions and replays, not a stacked placeholder page.",
    chips: ["Live rooms", "Fast replays", "Tighter polish"],
    panelLabel: "Opening frame",
    panelTitle: "The feed should feel composed before a user taps anything.",
    panelBody:
      "Graphite Flame works best when the hero stays flat, the accent stays disciplined, and movement happens only where it adds intent.",
    panelMetricLabel: "Session",
    panelMetricValue: "09:24",
    panelMetricHint: "avg. live drop-in",
    signalLabel: "Featured clip",
    signalValue: "Creators open faster when the room looks expensive.",
    signalWidth: "58%",
    footerLabel: "First path",
    footerTitle: "Get Started now hovers above the scroll instead of getting buried in it.",
    footerBody:
      "The action stays fixed and elevated while the story moves underneath it. That keeps the CTA visible without pinning an entire CTA block to the screen.",
    stats: [
      { label: "Clip cap", value: "00:20:00", hint: "Every post stays concise by design." },
      { label: "Live now", value: "148 rooms", hint: "Creators can open polished sessions fast." },
      { label: "House style", value: "Graphite Flame", hint: "The orange stays quiet until it matters." },
    ],
  },
  {
    key: "library",
    label: "Library",
    kicker: "Replay Index",
    title: "The archive should feel curated, not dumped.",
    body:
      "Library mode leans into premium browse behavior: stronger hierarchy, calmer metadata, and enough motion to clarify category shifts without feeling loud.",
    chips: ["Saved cuts", "Fast recall", "Quiet motion"],
    panelLabel: "Replay stack",
    panelTitle: "A premium library reads like an edited shelf, not a noisy feed clone.",
    panelBody:
      "Thumbnails stay controlled, metadata compresses cleanly, and category swaps cross-fade so the page feels responsive instead of jumpy.",
    panelMetricLabel: "Saved",
    panelMetricValue: "284",
    panelMetricHint: "clips in rotation",
    signalLabel: "Pinned collection",
    signalValue: "Keep the strongest sessions close, then let the system glide between shelves.",
    signalWidth: "71%",
    footerLabel: "Fragment logic",
    footerTitle: "Library transitions now move with a lighter cross-fade instead of a hard content swap.",
    footerBody:
      "The bottom fragment bar controls the active view, and the active content enters as a measured replacement rather than a full-page redraw.",
    stats: [
      { label: "Recall speed", value: "1.2s", hint: "Recent shelves appear without visual clutter." },
      { label: "Pinned folders", value: "12", hint: "Collections stay visible for repeat watching." },
      { label: "Watch continuity", value: "83%", hint: "Playback picks up cleanly after re-entry." },
    ],
  },
  {
    key: "wallet",
    label: "Wallet",
    kicker: "Creator Payouts",
    title: "Money surfaces should feel technical, stable, and calm.",
    body:
      "Wallet mode tightens the grid, shifts more weight into mono metrics, and keeps emphasis on trust signals instead of decorative cards or loud gradients.",
    chips: ["Clean balances", "Mono metrics", "Trust first"],
    panelLabel: "Value frame",
    panelTitle: "When value moves, the UI should sharpen instead of getting busier.",
    panelBody:
      "Numbers use a calmer rhythm, foreground contrast stays high, and the active tab selector does the expressive work so the rest of the layout can stay disciplined.",
    panelMetricLabel: "Available",
    panelMetricValue: "$12.4k",
    panelMetricHint: "ready to clear",
    signalLabel: "Settlement lane",
    signalValue: "Balances, payouts, and creator status belong on flatter surfaces with stronger metric hierarchy.",
    signalWidth: "64%",
    footerLabel: "Wallet behavior",
    footerTitle: "Metrics now get more room without turning the whole screen into a finance dashboard.",
    footerBody:
      "The screen keeps the social product tone, but the wallet fragment introduces more tabular cadence and a quieter body copy block.",
    stats: [
      { label: "Wallet state", value: "Stable", hint: "The surface favors clarity over decorative energy." },
      { label: "Payout window", value: "24h", hint: "Settlement copy stays concise and direct." },
      { label: "Creator split", value: "82 / 18", hint: "Ratios read cleanly in mono without jitter." },
    ],
  },
  {
    key: "profile",
    label: "Profile",
    kicker: "Identity Layer",
    title: "Profile mode should feel personal without getting soft.",
    body:
      "The profile fragment keeps the same graphite discipline, then adds just enough warmth through copy and pacing so identity feels authored instead of generic.",
    chips: ["Creator card", "Quiet detail", "Sharper identity"],
    panelLabel: "Profile frame",
    panelTitle: "Identity works better when the chrome steps back and the person stays crisp.",
    panelBody:
      "That means tighter labels, fewer competing cards, and a hero block that lets creator context breathe without slipping into a consumer-template look.",
    panelMetricLabel: "Followers",
    panelMetricValue: "18.4k",
    panelMetricHint: "steady across replays",
    signalLabel: "Creator note",
    signalValue: "Profiles should read like a signature panel: sharp avatar block, edited metadata, clear follow-through.",
    signalWidth: "52%",
    footerLabel: "Profile cadence",
    footerTitle: "The profile fragment softens the content pacing, not the structure.",
    footerBody:
      "Corners stay sharp, copy stays spare, and the bottom bar still carries the same retro-glitch selector so the design language remains consistent.",
    stats: [
      { label: "Replay score", value: "High", hint: "Strong creators stay easy to scan at a glance." },
      { label: "Profile depth", value: "6 cards", hint: "Enough detail to feel complete, not crowded." },
      { label: "Return rate", value: "67%", hint: "Followers come back when the identity layer feels edited." },
    ],
  },
];

const TAB_ITEMS = [
  { key: "home" as const, label: "Home", icon: House },
  { key: "library" as const, label: "Library", icon: Library },
  { key: "wallet" as const, label: "Wallet", icon: Wallet },
  { key: "profile" as const, label: "Profile", icon: UserRound },
];

const TRANSITION = {
  barDelay: 100,
  contentEnter: 220,
  contentExit: 150,
  contentSwapDelay: 150,
};

const TIMING = {
  hero: 80,
  panel: 170,
  stats: 260,
  footer: 340,
} as const;

export default function HomeScreen() {
  const reduceMotion = useReducedMotion();
  const [activeKey, setActiveKey] = useState<HomeFragmentKey>("home");
  const [navKey, setNavKey] = useState<HomeFragmentKey>("home");
  const [targetKey, setTargetKey] = useState<HomeFragmentKey>("home");
  const [barWidth, setBarWidth] = useState(0);

  const activeFragment = useMemo(
    () => HOME_FRAGMENTS.find((fragment) => fragment.key === activeKey) ?? HOME_FRAGMENTS[0],
    [activeKey],
  );

  const activeIndex = TAB_ORDER.indexOf(navKey);
  const indicatorIndex = useSharedValue(activeIndex);
  const glitchOffset = useSharedValue(0);
  const segmentWidth = barWidth > 0 ? barWidth / TAB_ITEMS.length : 0;
  const enterDuration = reduceMotion ? 0 : TRANSITION.contentEnter;
  const exitDuration = reduceMotion ? 0 : TRANSITION.contentExit;
  const heroDelay = reduceMotion ? 0 : TIMING.hero;
  const panelDelay = reduceMotion ? 0 : TIMING.panel;
  const statsDelay = reduceMotion ? 0 : TIMING.stats;
  const footerDelay = reduceMotion ? 0 : TIMING.footer;
  const showGetStarted = activeKey !== "profile";

  useEffect(() => {
    if (reduceMotion) {
      setNavKey(targetKey);
      setActiveKey(targetKey);
      return;
    }

    const navTimer = setTimeout(() => {
      setNavKey(targetKey);
    }, TRANSITION.barDelay);
    const contentTimer = setTimeout(() => {
      setActiveKey(targetKey);
    }, TRANSITION.contentSwapDelay);

    return () => {
      clearTimeout(navTimer);
      clearTimeout(contentTimer);
    };
  }, [reduceMotion, targetKey]);

  useEffect(() => {
    indicatorIndex.value = reduceMotion
      ? activeIndex
      : withSpring(activeIndex, {
          damping: 18,
          mass: 0.72,
          stiffness: 220,
          reduceMotion: ReduceMotion.System,
        });

    glitchOffset.value = reduceMotion
      ? 0
      : withSequence(
          withTiming(-1.6, { duration: 45, reduceMotion: ReduceMotion.System }),
          withTiming(1.2, { duration: 55, reduceMotion: ReduceMotion.System }),
          withTiming(0, { duration: 90, reduceMotion: ReduceMotion.System }),
        );
  }, [activeIndex, glitchOffset, indicatorIndex, reduceMotion]);

  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: segmentWidth > 0 ? 1 : 0,
    transform: [{ translateX: indicatorIndex.value * segmentWidth + 3 }],
  }));

  const cyanGlitchStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: glitchOffset.value }, { translateY: -0.6 * glitchOffset.value }],
  }));

  const pinkGlitchStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -glitchOffset.value }, { translateY: 0.5 * glitchOffset.value }],
  }));

  const violetGlitchStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: glitchOffset.value * 0.45 }, { translateY: glitchOffset.value * 0.35 }],
  }));

  function handleTabPress(nextKey: HomeFragmentKey) {
    if (nextKey === targetKey) {
      return;
    }

    Haptics.selectionAsync().catch(() => {});
    setTargetKey(nextKey);
  }

  return (
    <ScreenShell>
      <View className="flex-1">
        {showGetStarted ? (
          <Animated.View
            entering={FadeInDown.duration(enterDuration).delay(heroDelay).reduceMotion(ReduceMotion.System)}
            exiting={FadeOutUp.duration(exitDuration).reduceMotion(ReduceMotion.System)}
            style={{ pointerEvents: "box-none", position: "absolute", right: 12, top: 8, zIndex: 20 }}
          >
            <Link href="/login" asChild>
              <Pressable accessibilityHint="Open the Bounce login page" accessibilityRole="button">
                {({ pressed }) => (
                  <BlurView intensity={32} tint="dark" style={{ borderRadius: bounceTheme.radius, overflow: "hidden" }}>
                    <View
                      className="min-h-11 flex-row items-center border border-primary px-4"
                      style={{
                        backgroundColor: bounceTheme.colors.primarySoft,
                        borderRadius: bounceTheme.radius,
                        boxShadow: `0px 10px 22px ${bounceTheme.colors.primarySoft}`,
                        elevation: 12,
                        minHeight: 44,
                        opacity: pressed ? 0.92 : 1,
                        transform: [{ translateY: pressed ? 1 : 0 }],
                      }}
                    >
                      <Text className="font-medium text-[12px] uppercase tracking-[0.18em] text-foreground">
                        Get Started
                      </Text>
                    </View>
                  </BlurView>
                )}
              </Pressable>
            </Link>
          </Animated.View>
        ) : null}

        <ScrollView
          bounces={false}
          contentContainerStyle={{ paddingBottom: 148, paddingTop: 72 }}
          showsVerticalScrollIndicator={false}
        >
          <LogoMark />

          <Animated.View key={activeFragment.key} exiting={FadeOutUp.duration(exitDuration).reduceMotion(ReduceMotion.System)}>
            <View className="mt-10 gap-8">
              <View className="self-start border border-border bg-card/95 px-3 py-2" style={{ borderRadius: bounceTheme.radius }}>
                <Text className="font-body text-[11px] uppercase tracking-[0.24em] text-primary">{activeFragment.kicker}</Text>
              </View>

              <Animated.View
                entering={FadeInDown.duration(enterDuration).delay(heroDelay).reduceMotion(ReduceMotion.System)}
                className="gap-4"
              >
                <Text className="max-w-[342px] font-heading text-[42px] leading-[46px] text-foreground">
                  {activeFragment.title}
                </Text>
                <Text className="max-w-[338px] font-body text-[16px] leading-7 text-muted-foreground">
                  {activeFragment.body}
                </Text>

                <View className="flex-row flex-wrap gap-3">
                  {activeFragment.chips.map((chip, index) => {
                    const Icon = index === 0 ? Radio : index === 1 ? Play : Sparkles;

                    return (
                      <View
                        className="flex-row items-center gap-2 border border-border bg-card px-3 py-2"
                        key={chip}
                        style={{ borderRadius: bounceTheme.radius }}
                      >
                        <Icon
                          color={bounceTheme.colors.primary}
                          fill={index === 1 ? bounceTheme.colors.primary : "transparent"}
                          size={14}
                          strokeWidth={2.2}
                        />
                        <Text className="font-medium text-[12px] uppercase tracking-[0.18em] text-foreground">{chip}</Text>
                      </View>
                    );
                  })}
                </View>
              </Animated.View>
            </View>

            <Animated.View entering={FadeInDown.duration(enterDuration).delay(panelDelay).reduceMotion(ReduceMotion.System)}>
              <Card className="mt-10 gap-5 overflow-hidden">
                <View className="flex-row items-start justify-between gap-4">
                  <View className="flex-1 gap-3">
                    <Text className="font-body text-[11px] uppercase tracking-[0.24em] text-primary">{activeFragment.panelLabel}</Text>
                    <Text className="font-heading text-[29px] leading-[33px] text-foreground">{activeFragment.panelTitle}</Text>
                    <Text className="font-body text-[14px] leading-6 text-muted-foreground">{activeFragment.panelBody}</Text>
                  </View>

                  <View className="min-w-[120px] items-end">
                    <Text className="font-body text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                      {activeFragment.panelMetricLabel}
                    </Text>
                    <Text className="font-mono text-[28px] text-foreground">{activeFragment.panelMetricValue}</Text>
                    <Text className="mt-1 font-body text-[12px] text-muted-foreground">{activeFragment.panelMetricHint}</Text>
                  </View>
                </View>

                <View className="border border-border bg-background px-4 py-4" style={{ borderRadius: bounceTheme.radius }}>
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-2">
                      <View className="h-2.5 w-2.5 bg-primary" style={{ borderRadius: 999 }} />
                      <Text className="font-body text-[12px] uppercase tracking-[0.18em] text-foreground">
                        {activeFragment.label} fragment
                      </Text>
                    </View>
                    <Text className="font-body text-[12px] text-muted-foreground">smooth transition</Text>
                  </View>

                  <View
                    className="mt-6 h-40 border border-border px-4 py-4"
                    style={{ backgroundColor: bounceTheme.colors.cardStrong, borderRadius: bounceTheme.radius }}
                  >
                    <Text className="font-body text-[11px] uppercase tracking-[0.22em] text-primary">
                      {activeFragment.signalLabel}
                    </Text>
                    <Text className="mt-4 max-w-[236px] font-heading text-[24px] leading-[29px] text-foreground">
                      {activeFragment.signalValue}
                    </Text>

                    <View className="mt-auto gap-2">
                      <View className="h-px bg-border" />
                      <View className="h-1 bg-card">
                        <View className="h-1 bg-primary" style={{ width: activeFragment.signalWidth }} />
                      </View>
                    </View>
                  </View>
                </View>
              </Card>
            </Animated.View>

            <Animated.View
              entering={FadeInDown.duration(enterDuration).delay(statsDelay).reduceMotion(ReduceMotion.System)}
              className="mt-8 gap-3"
            >
              {activeFragment.stats.map((item) => (
                <Card className="gap-2" key={item.label}>
                  <Text className="font-body text-[11px] uppercase tracking-[0.24em] text-muted-foreground">{item.label}</Text>
                  <Text className="font-heading text-[24px] leading-[28px] text-foreground">{item.value}</Text>
                  <Text className="font-body text-[14px] leading-6 text-muted-foreground">{item.hint}</Text>
                </Card>
              ))}
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(enterDuration).delay(footerDelay).reduceMotion(ReduceMotion.System)}>
              <Card className="mt-6 gap-4 border-primary/35">
                <Text className="font-body text-[11px] uppercase tracking-[0.24em] text-primary">{activeFragment.footerLabel}</Text>
                <Text className="font-heading text-[26px] leading-[30px] text-foreground">{activeFragment.footerTitle}</Text>
                <Text className="font-body text-[14px] leading-6 text-muted-foreground">{activeFragment.footerBody}</Text>
              </Card>
            </Animated.View>
          </Animated.View>
        </ScrollView>

        <View style={{ pointerEvents: "box-none", bottom: 2, left: 2, position: "absolute", right: 2, zIndex: 25 }}>
          <BlurView intensity={40} tint="dark" style={{ borderRadius: bounceTheme.radius, overflow: "hidden" }}>
            <View
              className="border border-border bg-card/95 p-1"
              onLayout={(event) => setBarWidth(event.nativeEvent.layout.width - 8)}
              style={{ borderRadius: bounceTheme.radius }}
            >
              {segmentWidth > 0 ? (
                <Animated.View
                  style={[
                    {
                      pointerEvents: "none",
                      height: 46,
                      left: 0,
                      position: "absolute",
                      top: 5,
                      width: segmentWidth - 8,
                    },
                    indicatorStyle,
                  ]}
                >
                  <View
                    style={{
                      backgroundColor: "rgba(255,109,45,0.12)",
                      borderColor: "rgba(255,109,45,0.26)",
                      borderRadius: bounceTheme.radius,
                      borderWidth: 1,
                      boxShadow: `0px 8px 18px rgba(255,109,45,0.16)`,
                      flex: 1,
                    }}
                  />
                  <Animated.View
                    style={[
                      {
                        borderColor: bounceTheme.colors.glitchCyan,
                        borderRadius: bounceTheme.radius,
                        borderWidth: 1,
                        bottom: 0,
                        left: 0,
                        pointerEvents: "none",
                        position: "absolute",
                        right: 0,
                        top: 0,
                      },
                      cyanGlitchStyle,
                    ]}
                  />
                  <Animated.View
                    style={[
                      {
                        borderColor: bounceTheme.colors.glitchPink,
                        borderRadius: bounceTheme.radius,
                        borderWidth: 1,
                        bottom: 0,
                        left: 0,
                        pointerEvents: "none",
                        position: "absolute",
                        right: 0,
                        top: 0,
                      },
                      pinkGlitchStyle,
                    ]}
                  />
                  <Animated.View
                    style={[
                      {
                        borderColor: bounceTheme.colors.glitchViolet,
                        borderRadius: bounceTheme.radius,
                        borderWidth: 1,
                        bottom: 0,
                        left: 0,
                        pointerEvents: "none",
                        position: "absolute",
                        right: 0,
                        top: 0,
                      },
                      violetGlitchStyle,
                    ]}
                  />
                </Animated.View>
              ) : null}

              <View className="flex-row">
                {TAB_ITEMS.map(({ icon: Icon, key, label }) => {
                  const isActive = key === navKey;

                  return (
                    <Pressable
                      accessibilityRole="tab"
                      accessibilityState={{ selected: isActive }}
                      className="min-h-14 flex-1 flex-row items-center justify-center gap-2 px-2"
                      key={key}
                      onPress={() => handleTabPress(key)}
                      style={({ pressed }) => ({
                        opacity: pressed ? 0.9 : 1,
                        transform: [{ scale: pressed ? 0.985 : 1 }],
                      })}
                    >
                      <Icon color={isActive ? bounceTheme.colors.foreground : bounceTheme.colors.mutedForeground} size={17} strokeWidth={2.2} />
                      {isActive ? (
                        <Text className="font-medium text-[11px] uppercase tracking-[0.16em] text-foreground">{label}</Text>
                      ) : null}
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </BlurView>
        </View>
      </View>
    </ScreenShell>
  );
}
