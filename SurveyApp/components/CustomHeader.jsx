import React from "react";
import { View, Text, StyleSheet, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CustomHeader({ title = "SmartSurvey", subtitle = "Field & Inspection", onOpenStudentModal }) {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const topPadding = Math.max(insets.top + 10, Platform.OS === "ios" ? 50 : 38);

  const handleOpenDrawer = () => {
    if (navigation && typeof navigation.openDrawer === "function") {
      navigation.openDrawer();
    } else {
      console.log("Drawer navigation not available");
    }
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      {/* Top Row */}
      <View style={styles.topRow}>
        <View style={styles.leftSection}>
          <Pressable
            style={({ pressed }) => [styles.menuButton, pressed && styles.pressed]}
            onPress={handleOpenDrawer}
            accessibilityLabel="Open Drawer Menu"
          >
            <Ionicons name="menu-outline" size={24} color="#F8FAFC" />
          </Pressable>
          <View style={styles.userNameContainer}>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.userName} numberOfLines={1}>Sushant Ravi</Text>
          </View>
        </View>

        <View style={styles.rightSection}>
          <View style={styles.appTitleBox}>
            <Text style={styles.appTitle} numberOfLines={1}>Smart Field Survey</Text>
            <Text style={styles.appSubtitle} numberOfLines={1}>& Inspection App</Text>
          </View>
          <View style={styles.logoBox}>
            <Ionicons name="clipboard-outline" size={22} color="#4CAF50" />
          </View>
        </View>
      </View>

      {/* User Info Chips */}
      <View style={styles.chipRow}>
        <View style={styles.chip}>
          <Ionicons name="person-outline" size={13} color="#4CAF50" />
          <Text style={styles.chipText}>Surveyor</Text>
        </View>
        <View style={styles.chip}>
          <Ionicons name="id-card-outline" size={13} color="#4CAF50" />
          <Text style={styles.chipText}>TN/2024/101</Text>
        </View>
        <View style={styles.chip}>
          <Ionicons name="location-outline" size={13} color="#4CAF50" />
          <Text style={styles.chipText}>Sr. Oilseed Engineer</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1E293B",
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    gap: 8,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    flexShrink: 1,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#334155",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },
  userNameContainer: {
    flex: 1,
    flexShrink: 1,
  },
  welcomeText: {
    fontSize: 12,
    color: "#94A3B8",
    fontWeight: "500",
  },
  userName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#F8FAFC",
    marginTop: 1,
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
  },
  appTitleBox: {
    alignItems: "flex-end",
  },
  appTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#4CAF50",
  },
  appSubtitle: {
    fontSize: 10,
    fontWeight: "600",
    color: "#94A3B8",
  },
  logoBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(46, 125, 50, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(76, 175, 80, 0.3)",
  },
  chipRow: {
    flexDirection: "row",
    gap: 6,
    flexWrap: "wrap",
    alignItems: "center",
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(46, 125, 50, 0.15)",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 5,
    borderWidth: 1,
    borderColor: "rgba(76, 175, 80, 0.3)",
  },
  chipText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#86EFAC",
  },
});
