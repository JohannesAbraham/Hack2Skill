// In app/index.tsx
import { Text, View, Pressable, useColorScheme } from "react-native";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { PenNib } from "phosphor-react-native";
import { LinearGradient } from "expo-linear-gradient";
import "../global.css";

import resolveConfig from "tailwindcss/resolveConfig";
import tailwindConfig from "../tailwind.config.js"; // Adjust path if needed

const fullConfig = resolveConfig(tailwindConfig);

export default function Index() {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === "dark";

  const gradientColors = isDarkMode
    ? ["#1a1a1a", "#262626"] // darker neutral gradient
    : ["#fff7ed", "#ffedd5"]; // soft orange-cream gradient

  const titleColor = isDarkMode ? "text-orange-100" : "text-neutral-800";
  const subtitleColor = isDarkMode ? "text-neutral-400" : "text-neutral-600";
  const iconColor = isDarkMode
    ? fullConfig.theme.colors.orange[100]
    : fullConfig.theme.colors.neutral[800];

  const buttonBg = isDarkMode ? "bg-orange-400" : "bg-orange-500";
  const buttonTextColor = isDarkMode ? "text-neutral-900" : "text-white";

  return (
    <SafeAreaView className="flex-1">
      {/* Gradient Background */}
      <LinearGradient
        colors={gradientColors}
        style={{ flex: 1 }}
      >
        {/* Center Section */}
        <View className="flex-1 items-center justify-center p-8">
          {/* Static Icon */}
          <PenNib size={72} weight="light" color={iconColor} />

          {/* Header */}
          <Text className={`text-4xl font-extrabold mt-6 text-center tracking-wide ${titleColor}`}>
            Artisan's Quill
          </Text>

          <Text className={`text-lg mt-3 text-center leading-relaxed ${subtitleColor}`}>
            Weave the perfect story for every creation.
          </Text>
        </View>

        {/* Buttons Section */}
        <View className="p-6 w-full gap-4">
          <Link href="/pages/imageGen" asChild>
            <Pressable>
              {({ pressed }) => (
                <View
                  className={`py-4 px-6 rounded-full shadow-md ${buttonBg}`}
                  style={{
                    transform: [{ scale: pressed ? 0.96 : 1 }],
                    opacity: pressed ? 0.9 : 1,
                  }}
                >
                  <Text className={`text-center text-lg font-semibold ${buttonTextColor}`}>
                    🎨 Create Art
                  </Text>
                </View>
              )}
            </Pressable>
          </Link>

          <Link href="/pages/storyGen" asChild>
            <Pressable>
              {({ pressed }) => (
                <View
                  className={`py-4 px-6 rounded-full shadow-md ${buttonBg}`}
                  style={{
                    transform: [{ scale: pressed ? 0.96 : 1 }],
                    opacity: pressed ? 0.9 : 1,
                  }}
                >
                  <Text className={`text-center text-lg font-semibold ${buttonTextColor}`}>
                    ✍️ Create Story
                  </Text>
                </View>
              )}
            </Pressable>
          </Link>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}
