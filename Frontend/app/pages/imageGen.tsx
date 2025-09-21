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
  Image,
} from "react-native";
import React, { useState } from "react";
import axios from "axios";
import { Picker } from "@react-native-picker/picker"; // for dropdown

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

export default function ImageGen() {
  const [choice, setChoice] = useState<"logo" | "poster">("logo");
  const [imageUri, setImageUri] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    choice:{choice},
    productTypes: "",
    companyName: "",
    themeColour: "",
    place: "",
    lang: "",
  });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setImageUri("");

    try {
      // API call to backend
      const response = await axios.post("http://localhost:5000/imageGen/generate-image", {
        ...form,
        type: choice,
      });

      // backend should return { image: "<url or base64>" }
      setImageUri(response.data.image);

      // demo fallback if backend is not ready
      if (!response.data.image) {
        setTimeout(() => {
          setImageUri(
            "https://via.placeholder.com/400x300.png?text=Demo+" + choice.toUpperCase()
          );
        }, 2000);
      }
    } catch (err) {
      console.error("Error generating image:", err);
      setError("Sorry, we couldn't generate the image right now. Please try again.");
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
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 24, paddingBottom: 60 }}
      >
        <Text className="text-3xl font-bold text-orange-100 mb-2">Tell Us About Your Work</Text>
        <Text className="text-neutral-400 mb-8">
          Fill in the details below to generate a unique logo or poster.
        </Text>

        {/* Dropdown for choice */}
        <View className="mb-6 w-full bg-neutral-800 border border-neutral-700 rounded-lg">
          <Picker
            selectedValue={choice}
            dropdownIconColor="black"
            onValueChange={(val) => setChoice(val)}
            className="rounded-lg p-2"
          >
            <Picker.Item label="Logo" value="logo" />
            <Picker.Item label="Poster" value="poster" />
          </Picker>
        </View>

        <StyledInput
          label="Product Type"
          placeholder="e.g., Stationery, Packaging, Furniture"
          value={form.productTypes}
          onChangeText={(val) => handleChange("productTypes", val)}
        />
        <StyledInput
          label="Company Name"
          placeholder="e.g., Craftsy Co."
          value={form.companyName}
          onChangeText={(val) => handleChange("companyName", val)}
        />
        <StyledInput
          label="Main Theme Colour"
          placeholder="e.g., Green, Yellow, Blue"
          value={form.themeColour}
          onChangeText={(val) => handleChange("themeColour", val)}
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
              <Text className="text-center text-lg font-bold text-white">Generate</Text>
            )}
          </View>
        </Pressable>

        {error ? <Text className="text-red-400 mt-4 text-center">{error}</Text> : null}

        {/* Generated Image */}
        {imageUri ? (
          <View className="mt-8 p-6 bg-neutral-800 rounded-lg border border-neutral-700">
            <Image
              source={{ uri: imageUri }}
              style={{ width: "100%", height: 300, borderRadius: 12 }}
              resizeMode="contain"
            />
          </View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}