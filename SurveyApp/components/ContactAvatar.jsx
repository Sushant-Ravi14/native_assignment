import React from "react";
import { View, Text, StyleSheet } from "react-native";

const COLORS = [
  "#38BDF8", // Sky blue
  "#3B82F6", // Blue
  "#8B5CF6", // Violet
  "#EC4899", // Pink
  "#F59E0B", // Amber
  "#10B981", // Emerald
  "#06B6D4", // Cyan
  "#6366F1", // Indigo
];

export default function ContactAvatar({ name = "?", size = 50 }) {
  // Generate consistent color based on name hash
  const getColor = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % COLORS.length;
    return COLORS[index];
  };

  const initial = name && name.length > 0 ? name.charAt(0).toUpperCase() : "?";
  const bgColor = getColor(name);

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: `${bgColor}25`,
          borderColor: `${bgColor}80`,
        },
      ]}
    >
      <Text style={[styles.initial, { fontSize: size * 0.42, color: bgColor }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
  },
  initial: {
    fontWeight: "800",
  },
});
