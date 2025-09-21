// In app/pages/page1.tsx
import {
  Text,
  View,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { useState, useEffect } from "react";
import axios from "axios";

// Custom hook for typewriter effect (still safe)
const useTypewriter = (text: string, speed = 50) => {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    setDisplayText("");
    if (text) {
      let i = 0;
      const typingInterval = setInterval(() => {
        if (i < text.length) {
          setDisplayText((prev) => prev + text.charAt(i));
          i++;
        } else {
          clearInterval(typingInterval);
        }
      }, speed);
      return () => clearInterval(typingInterval);
    }
  }, [text, speed]);

  return displayText;
};

// Reusable styled input
const StyledInput = ({
  label,
  value,
  onChangeText,
  placeholder,
}: {
  label: string;
  value: string;
  onChangeText: (val: string) => void;
  placeholder: string;
}) => {
  return (
    <View className="mb-6 w-full">
      <Text className="text-neutral-400 text-sm font-semibold mb-2">{label}</Text>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#6b7280"
        className="bg-neutral-800 border border-neutral-700 rounded-lg p-4 text-white text-base"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

export default function Page1() {
  const [form, setForm] = useState({
    product: "",
    name: "",
    materials: "",
    place: "",
    lang: "",
  });
  const [story, setStory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const displayedStory = useTypewriter(story, 20);

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setStory("");
    try {
      // API call (replace with real)
      const response = await axios.post("http://localhost:5000/page1/generate-story", form);
      setStory(response.data.story);

      // Demo fallback
      setTimeout(() => {
        const demoStory = `In the heart of ${form.place}, a skilled artisan crafted the '${form.name}'. Using only the finest ${form.materials}, this ${form.product} tells a tale of tradition and passion, a timeless piece meant to be cherished for generations.`;
        setStory(demoStory);
      }, 2000);
    } catch (error) {
      console.error("Error generating story:", error);
      setError("Sorry, we couldn't craft a story right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-neutral-900"
      keyboardVerticalOffset={80}
    >
      <ScrollView className="flex-1" contentContainerStyle={{ paddingHorizontal: 24, paddingTop:24, paddingBottom: 60 }}>
        <Text className="text-3xl font-bold text-orange-100 mb-2">Tell Us About Your Work</Text>
        <Text className="text-neutral-400 mb-8">
          Fill in the details below to generate a unique story.
        </Text>

        <StyledInput
          label="Product Type"
          placeholder="e.g., Ceramic Vase, Wooden Chair"
          value={form.product}
          onChangeText={(val) => handleChange("product", val)}
        />
        <StyledInput
          label="Product Name"
          placeholder="e.g., The Sunstone Pot"
          value={form.name}
          onChangeText={(val) => handleChange("name", val)}
        />
        <StyledInput
          label="Key Materials"
          placeholder="e.g., Terracotta clay, natural dyes"
          value={form.materials}
          onChangeText={(val) => handleChange("materials", val)}
        />
        <StyledInput
          label="Place of Origin"
          placeholder="e.g., Jaipur, Rajasthan"
          value={form.place}
          onChangeText={(val) => handleChange("place", val)}
        />
        <StyledInput
          label="Language"
          placeholder="e.g., English, Hindi, Malayalam"
          value={form.lang}
          onChangeText={(val) => handleChange("lang", val)}
        />

        {/* Submit Button */}
        <Pressable onPress={handleSubmit} disabled={loading}>
          <View
            className={`py-4 px-6 rounded-xl shadow-lg mt-4 ${
              loading ? "bg-orange-800" : "bg-orange-500"
            }`}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-center text-lg font-bold text-white">Generate Story</Text>
            )}
          </View>
        </Pressable>

        {error ? <Text className="text-red-400 mt-4 text-center">{error}</Text> : null}

        {/* Story */}
        {displayedStory ? (
          <View style={{flexShrink:1}} className="mt-8 p-6 bg-neutral-800 rounded-lg border border-neutral-700">
            <Text style={{flexWrap:"wrap"}} className="text-white text-base leading-relaxed">
              {displayedStory}
              <Text style={{ opacity: Math.round(Date.now() / 500) % 2 }}>▌</Text>
            </Text>
          </View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
